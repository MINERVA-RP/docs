---
title: "Android git push and pull"
description: "The libgit2 engine on Android, its NDK build environment, SSH host-key trust, and how to test on a device."
---

:::note[Design note]
Written while this was being built, so parts of it may trail the app.
:::

Android gets the same libgit2-backed network git engine as iOS. It does clone
(HTTPS and SSH) + all fetch/pull/push via `git2` in `src-tauri/src/git2_net.rs`,
driven by the git import (`commands/git_ios.rs`) and the per-universe autocommit
loop in `src-tauri/src/universe/git_autocommit_ios.rs`. Both auth methods work on
Android the same as iOS. They are HTTPS + personal access token, and on-device
ed25519 SSH keys (the `ssh` feature pulls libssh2, and keys live in the Android
keychain).

This page covers the Android-specific wrinkles, SSH host-key trust (iOS too), and
how to test them on a
device or emulator.

## 1. The NDK build env (cargo-mobile2 #144)

`git2` is built with `vendored-libgit2` + `vendored-openssl`. On Android there's
no system OpenSSL, so OpenSSL is compiled from C source. NDK r23+ removed GNU
binutils, but `openssl-src` still invokes the GNU-style `<triple>-ranlib`, which
no longer exists, so a clean Android build fails with:

```
/bin/sh: line 1: x86_64-linux-android-ranlib: command not found
```

Tauri already sets `CC` and the linker for the NDK. The gap is `AR`/`RANLIB`.
The `android:dev` / `android:build` / `release:android` npm scripts route
through `scripts/tauri-android.mjs`, which points `AR_<triple>` /
`RANLIB_<triple>` at the NDK's `llvm-ar` / `llvm-ranlib` for all four Android
ABIs. It locates the NDK in this order:

1. `ANDROID_NDK_HOME` / `NDK_HOME` / `ANDROID_NDK_ROOT` (if any are set)
2. `<ANDROID_HOME>/ndk/<highest-version>` (or `ANDROID_SDK_ROOT`)
3. The default Android Studio SDK path (`~/Library/Android/sdk/ndk/…` on macOS,
   `~/Android/Sdk/ndk/…` on Linux, `%LOCALAPPDATA%\Android\Sdk\ndk\…` on Windows)

So a default Android Studio install just works, with no env vars needed:

```sh
npm run android:dev      # or: npm run android:build
```

Override by exporting `ANDROID_NDK_HOME` if you have multiple NDKs and want a
specific one. The wrapper prints `[tauri-android] pinned AR/RANLIB → …` when
it finds the tools, or a clear warning if nothing is found.

**Android Studio / CI** don't go through the wrapper. Export the same vars in
the launching shell, e.g.:

```sh
NDK="$ANDROID_NDK_HOME/toolchains/llvm/prebuilt/darwin-x86_64/bin"   # linux-x86_64 on Linux
for t in aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android; do
  u=${t//-/_}
  export AR_$t="$NDK/llvm-ar"      AR_$u="$NDK/llvm-ar"
  export RANLIB_$t="$NDK/llvm-ranlib" RANLIB_$u="$NDK/llvm-ranlib"
done
```

First build compiles vendored libgit2 + OpenSSL from source (slow, once per
target). Subsequent builds are incremental.

## 2. The credential keychain

Per-host PATs (and the login-session token) are stored via
`android-native-keyring-store` (SharedPreferences + Android Keystore), wired in
`src-tauri/src/commands/git_credentials.rs` like the Apple/Windows/Linux
stores, and shared with `commands/secret_store.rs` (AI provider keys, the
app-lock passcode). The store reads the Android app context from the
`ndk_context` crate. tao 0.37 (Tauri 2.12) populates that global from its
activity glue, so `ensure_android_ndk_context` in `git_credentials.rs` only
confirms tao's `main_android_context()` exists. It must not initialize the
global itself, because `ndk_context::initialize_android_context` asserts it was
never set, so a second call panics, and the first keychain use (the settings restore
on a fresh install, saving the sign-in session) crashed the app until
2026-11-14. Older tao didn't populate it, which is why the bridge existed.

The store's default SharedPreferences file is `keyring-default.xml`, encrypted
with an Android Keystore key of the same name. Keystore keys are never backed
up or moved to a new phone, so Auto Backup leaves that file out
(`res/xml/data_extraction_rules.xml` and `res/xml/backup_rules.xml`). A restored
copy could never be decrypted, and a restored app starts with an empty keychain
instead.

## 3. HTTPS trust (the "SSL certificate is invalid" error)

On iOS libgit2 verifies TLS through SecureTransport, which owns the system trust
store. On Android it uses the vendored OpenSSL, which knows no CAs, so every
HTTPS clone/fetch/push fails with

```
the SSL certificate is invalid; class=Ssl (16); code=Certificate (-17)
```

before any credential is offered, so adding a PAT or SSH key can't help. Pointing
libgit2 at the device's CA directory (`set_ssl_cert_dir`) doesn't fix it either,
because openssl-src builds Android OpenSSL with `no-stdio`, so it can't read
certificate files at all, and Android names its CA files by OpenSSL's old MD5 subject hash
anyway. `src-tauri/git-trust` (`src-tauri/git-trust/src/tls.rs`) instead reads the device's roots (the Conscrypt
APEX set on Android 14+, else `/system/etc/security/cacerts`) and adds each to
libgit2's store from memory (`GIT_OPT_ADD_SSL_X509_CERT`).
`git2_net::ensure_tls_trust` runs it once before the first network operation.

## 4. SSH host keys (iOS and Android)

An SSH client checks a server's host key before authenticating. libgit2 does
that against `~/.ssh/known_hosts`, which a phone doesn't have, so without a check
of our own every SSH clone/fetch/push fails with

```
invalid or unknown remote ssh hostkey; class=Ssh (23); code=Certificate (-17)
```

before the on-device key is even offered. `git2_net` answers libgit2's
certificate check itself (`src-tauri/git-trust`, `src-tauri/git-trust/src/ssh.rs`):

- **Pinned.** GitHub, GitLab, Bitbucket and Codeberg (and their port-443
  `ssh.`/`altssh.` hosts) are checked against the host keys each provider
  publishes, which are compiled in. Any other key for them is refused. If a
  provider rotates its keys (GitHub last did in March 2023), update `PINNED`
  from the sources linked there and cross-check with `ssh-keyscan <host> |
  ssh-keygen -lf -`.
- **Trust on first use.** Before an SSH clone (`lib/sshHostTrust.ts`, called
  by every clone entry point) the renderer asks `git_ssh_host_key_check`. That
  reads an unknown host's key without authenticating, and the user confirms its
  fingerprint. Trusted keys live in the keychain (one JSON entry, next to the
  SSH keys) and must match on every later connection. A changed key is refused
  with a message naming both fingerprints, and Settings → Git accounts → Trusted
  SSH hosts can forget a host so it asks again.

TLS certificates reach the same callback and are passed through to the TLS
library's own verdict. Desktop uses the system ssh and its own known_hosts.

Android has one more catch. App processes there have no `$HOME`, and libgit2
resolves `~/.ssh/known_hosts` before every SSH connection, so without a home
directory it fails earlier still, with
`error loading known_hosts: ; class=Ssh (23)`, before the host-key check runs.
`lib.rs` setup points libgit2's home at the app's data dir
(`GIT_OPT_SET_HOMEDIR`, via `git2_net::set_home_dir`). The device tests run with
`HOME` unset for the same reason. The adb shell has `HOME=/`, so they would pass
where the app fails.

## Testing on a device

```sh
npm run test:android:git
```

cross-compiles the `git-trust` crate's tests with the NDK, pushes them to the
connected device or emulator over adb, and runs them there
(`scripts/test-android-git.mjs`). Over HTTPS, the tests are a shallow clone from
GitHub (the import path), ref listings from GitLab, Codeberg and the website's
cloud-workspace backend (other CA chains), and a check that an invalid certificate
is still rejected. Over SSH, they are GitHub accepted by its pinned key, and
SourceHut (not pinned) refused until its key is trusted, then refused again if
that key changes. They need network access. The
target follows the device's ABI (`--target <triple>` overrides it), `ANDROID_SERIAL`
picks between several devices, and libtest args go after a second `--`
(`npm run test:android:git -- -- --nocapture`). The first run builds OpenSSL +
libgit2 from source (about 2 minutes). Later runs take seconds.

It needs no app build. The crate pulls only git2, so it doesn't take a full NDK
build of the app the way testing `git2_net` itself would. To boot a disposable
emulator first:

```sh
~/Library/Android/sdk/emulator/emulator -avd <name> -read-only -no-window -no-boot-anim
```

## Storage note

Android universes live in the app-scoped external Documents dir (a real
filesystem path), not a SAF `content://` URI. See
[the folder picker notes](folder-picker.md). `git2` operates on
that real path, so there's no SAF constraint on the git engine itself.
