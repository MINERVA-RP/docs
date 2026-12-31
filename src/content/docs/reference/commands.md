---
title: "Tauri commands"
description: "Every command the renderer can call, grouped by Rust module."
editUrl: false
---

Every command the renderer can call, grouped by Rust module. This page is generated from the app's source, so it always matches the code.

There are 472 commands in 102 modules. Summaries come from each command's doc comment, so a blank means it has none. The renderer calls these through typed wrappers in [`bindings.ts`](source:src/lib/bindings.ts). See [the Rust backend](../architecture/backend.md) for how the layers fit together.

## `account_sign_in`

[`src-tauri/src/commands/account_sign_in.rs`](source:src-tauri/src/commands/account_sign_in.rs)

| Command | Summary |
| --- | --- |
| `account_browser_sign_in` | Sign in to the Minerva account in the browser. |
| `account_cancel_browser_sign_in` | Stop waiting for a browser sign-in. |

## `ai_chat`

[`src-tauri/src/commands/ai_chat.rs`](source:src-tauri/src/commands/ai_chat.rs)

| Command | Summary |
| --- | --- |
| `ai_chat_cancel` |  |
| `ai_chat_start` |  |
| `ai_find_agent_cli` | Resolve an agent CLI (a bare command or a path) to the file it would run, using the same search path a chat does. |

## `ai_models`

[`src-tauri/src/commands/ai_models.rs`](source:src-tauri/src/commands/ai_models.rs)

| Command | Summary |
| --- | --- |
| `ai_list_models` |  |
| `ai_on_device_model_status` | Can the on-device model (Apple Foundation Models) run here, now? |

## `ai_paste` (Desktop only)

[`src-tauri/src/commands/ai_paste.rs`](source:src-tauri/src/commands/ai_paste.rs)

| Command | Summary |
| --- | --- |
| `clipboard_read_image_png` | Read an image off the OS clipboard and return it as PNG bytes, or `None` when the clipboard holds no image (it's text, empty, etc.). |
| `clipboard_read_text` (Desktop) | Read plain text off the OS clipboard, or `None` when it holds none. |
| `clipboard_write_file_url` | Write a file URL to the OS clipboard so a subsequent paste lands as a file attachment - equivalent to copying the file in Finder. |
| `clipboard_write_image_png` | Write PNG bytes to the OS clipboard as an image. |
| `clipboard_write_text` | Write plain text to the OS clipboard. |
| `edit_paste` (Desktop) | Edit ▸ Paste from the Windows/Linux burger menu: the native paste Ctrl+V runs, into the window the menu was picked in, so a note gets the clipboard's formatting and images as it would from the keyboard. |
| `webview_paste_to_active` | Trigger paste on the currently-active embedded child webview. |
| `webview_paste_to_label` | Trigger paste on a specific child webview by label. |

## `alphaxiv`

[`src-tauri/src/commands/alphaxiv.rs`](source:src-tauri/src/commands/alphaxiv.rs)

| Command | Summary |
| --- | --- |
| `alphaxiv_account` | The connected account, or None. |
| `alphaxiv_call` | Run one of alphaXiv's tools for the assistant. |
| `alphaxiv_cancel_sign_in` | Stop waiting for a browser sign-in. |
| `alphaxiv_feed` | One of alphaXiv's lists as a discovery feed. |
| `alphaxiv_folders` | Your alphaXiv folders, without their papers. |
| `alphaxiv_paper` | What your alphaXiv account holds for one paper: the folders it's in and your notes on it. |
| `alphaxiv_remove_papers` | Take papers out of one alphaXiv folder (they stay in any others). |
| `alphaxiv_save_papers` | Save papers to one of your alphaXiv folders. |
| `alphaxiv_search` | alphaXiv's paper search for Discover. |
| `alphaxiv_sign_in` | Sign in in the browser. |
| `alphaxiv_sign_out` | Disconnect: revoke a browser sign-in's token (best effort) and forget it. |
| `alphaxiv_tools` | alphaXiv's tools, as the assistant registers them. |
| `alphaxiv_use_api_key` | Connect with an API key, after checking alphaXiv takes it. |

## `analytics`

[`src-tauri/src/commands/analytics.rs`](source:src-tauri/src/commands/analytics.rs)

| Command | Summary |
| --- | --- |
| `analytics_emit` | Enqueue a single event. |
| `analytics_flush_now` | Force a flush. |
| `analytics_purge` | Delete every queued-but-unsent event. |
| `analytics_set_endpoint` | Renderer registers / updates the analytics endpoint. |
| `analytics_verify_key` | One-shot verify against /api/keys/verify. |

## `app_menu` (Desktop only)

[`src-tauri/src/commands/app_menu.rs`](source:src-tauri/src/commands/app_menu.rs)

| Command | Summary |
| --- | --- |
| `menu_set_universe_state` | Renderer-side report of this window's universe status. |
| `menu_set_window_state` | Renderer-side report of what this window's menu items should show (see the header and src/lib/menuSync.ts). |

## `app_settings`

[`src-tauri/src/commands/app_settings.rs`](source:src-tauri/src/commands/app_settings.rs)

| Command | Summary |
| --- | --- |
| `app_clear_last_root` |  |
| `app_get_last_root` |  |
| `app_get_prefs` | Read the durable preferences backup (the renderer's mirrored localStorage settings + AI config), serialized back to a JSON string. |
| `app_get_recent_roots` |  |
| `app_get_root_bookmark` | iOS: read back the stored bookmark for a root path (None if absent). |
| `app_has_workspace_state` |  |
| `app_set_last_root` |  |
| `app_set_prefs` | Persist the durable preferences backup, preserving the rest of settings (recent roots, last root, bookmarks, …). |
| `app_set_root_bookmark` | iOS: persist the security-scoped bookmark for a universe root so the folder reopens across launches. |

## `applock`

[`src-tauri/src/commands/applock.rs`](source:src-tauri/src/commands/applock.rs)

| Command | Summary |
| --- | --- |
| `applock_biometric_authenticate` | Prompt the desktop OS biometric / credential check (Touch ID on macOS, Windows Hello) as a fast-path unlock. |
| `applock_clear_passcode` | Remove the stored passcode (disables passcode unlock). |
| `applock_has_passcode` | Whether an app-lock passcode is currently set. |
| `applock_set_passcode` | Set (or replace) the app-lock passcode. |
| `applock_set_secure_window` | Toggle the native privacy screen (mobile only): FLAG_SECURE on Android, a resign-active blur overlay on iOS, so the app's contents stay out of the OS app-switcher snapshot / screenshots while the lock's privacy screen is on. |
| `applock_verify_passcode` | Verify a passcode against the stored hash. |

## `arxiv`

[`src-tauri/src/commands/arxiv.rs`](source:src-tauri/src/commands/arxiv.rs)

| Command | Summary |
| --- | --- |
| `arxiv_import` |  |

## `attachments`

[`src-tauri/src/commands/attachments.rs`](source:src-tauri/src/commands/attachments.rs)

| Command | Summary |
| --- | --- |
| `attachments_add` |  |
| `attachments_list` |  |
| `attachments_put_back` | Have an attachment as it was before it was removed or its file replaced. |
| `attachments_remove` | Take an attachment off the list. |
| `attachments_rename` |  |
| `attachments_reorder` |  |
| `attachments_replace_file` | Replace the on-disk file backing an existing attachment. |
| `attachments_set_main` |  |

## `authors`

[`src-tauri/src/commands/authors.rs`](source:src-tauri/src/commands/authors.rs)

| Command | Summary |
| --- | --- |
| `author_anomalies` |  |
| `author_delete` |  |
| `author_get` |  |
| `author_merge` |  |
| `author_papers` |  |
| `authors_list` |  |
| `paper_set_authors` |  |

## `battery` (Desktop only)

[`src-tauri/src/commands/battery.rs`](source:src-tauri/src/commands/battery.rs)

| Command | Summary |
| --- | --- |
| `battery_status` | First battery the OS reports, or `None` on machines without one (desktop towers, iMac / Mac mini / Mac Studio) - the renderer stops polling for the session in that case. |

## `browser_extension` (Desktop only)

[`src-tauri/src/commands/browser_extension.rs`](source:src-tauri/src/commands/browser_extension.rs)

| Command | Summary |
| --- | --- |
| `browser_extension_set_up` | Settings: create the folder, or bring it up to date, then report. |
| `browser_extension_status` | Settings: the bundled version, the folder, and the last extension seen. |

## `citations`

[`src-tauri/src/commands/citations.rs`](source:src-tauri/src/commands/citations.rs)

| Command | Summary |
| --- | --- |
| `citation_styles_list` | The bundled citation styles, in the order a picker lists them. |

## `cli_mcp` (Desktop only)

[`src-tauri/src/commands/cli_mcp.rs`](source:src-tauri/src/commands/cli_mcp.rs)

| Command | Summary |
| --- | --- |
| `ai_chat_tool_result` | The chat's answer to an InlineToolCall. |

## `crash_report`

[`src-tauri/src/commands/crash_report.rs`](source:src-tauri/src/commands/crash_report.rs)

| Command | Summary |
| --- | --- |
| `crash_report_take_previous` |  |

## `demo` (`debug_assertions` only)

[`src-tauri/src/commands/demo.rs`](source:src-tauri/src/commands/demo.rs)

| Command | Summary |
| --- | --- |
| `demo_capture_webview` | Snapshot one webview by its label (e.g. |
| `demo_capture_window` | Capture a whole Minerva window to a PNG the way it is on screen: every visible webview in it (the main renderer plus embedded child webviews - PDF viewer, web widgets, the AI panel browser) snapshotted by WebKit at its frame, with the window's own title-bar buttons drawn by AppKit on top. |
| `demo_create_temp_universe` | Create a fresh, unique throwaway directory under the OS temp dir and return its absolute path. |
| `demo_edit_action` | Run an AppKit edit action - "copy", "cut", "paste" or "selectAll" - on the first responder of window `label`, as its Edit menu item would (macOS keeps AppKit's own Cut, Copy and Paste, whose actions go to the first responder; WebKit then runs its copy, firing the page's `copy` event). |
| `demo_focus_webview` | Move native keyboard focus (firstResponder) into the webview with the given label - the programmatic stand-in for "the user clicked into the embedded PDF / browser". |
| `demo_focus_window` | Bring a window to the front as the key window of the active app - the state its title-bar buttons draw in color for a capture. |
| `demo_ignore_mouse` | Keep the real pointer out of captures: every window ignores mouse events (`ignore`), and each webview gets a pointer move to the middle of the window's top edge - the title-bar strip, where nothing reacts to hover - which clears whatever the real pointer was hovering. |
| `demo_key_state` | Introspect AppKit key/focus state: is the app active, which window is key, what class is the first responder, and - when the first responder sits inside a WKWebView - that webview's current URL (distinguishes the main renderer from embedded child webviews). |
| `demo_menu_dump` | Dump the app's menu bar as AppKit has it - every item's title, key equivalent, enabled state and check mark, submenus indented - so the agent bridge can check the native bar, including the Edit items AppKit adds (menu.rs `add_appkit_edit_items`), which `menu_snapshot` can't see. |
| `demo_monitor_state` | Read the close-tab key monitor's diagnostics: total keyDowns observed and what it decided about the most recent Cmd+W. |
| `demo_prepare_capture` | Apply the screenshot-mode webview setup (fixed device scale, no occlusion suspension - see screenshot_mode.rs) to every webview that exists now, including child webviews created after their window. |
| `demo_send_key` | Send a real keyboard event through `NSApplication.sendEvent` on the main thread. |
| `demo_send_magnify` | Inject one trackpad gesture event into window `label`, as if the trackpad sent it: a magnify (`kind` "magnify", the default) or rotate ("rotate") event with `phase` ("began" \| "changed" \| "ended" \| "cancelled" \| "maybegin" \| "none") and per-event `value` (magnification delta, or degrees), at (`x`, `y`) in window points from its top-left corner. |
| `demo_send_mouse` | Send one real left-button mouse event to the webview under (`x`, `y`) in window `label`, in points from the window's top-left corner: `kind` is "down", "drag", "up" or "move". |
| `demo_set_window_size` | Size a window's content area to `width` x `height` logical points and center it, so every capture has the same geometry. |
| `demo_webview_screenshot` | Capture the calling webview's current viewport to a PNG on disk and return the file's absolute path (`path` overrides the default temp-dir location). |
| `demo_window_numbers` | Dump every tauri window's label, ns_window() outcome and NSWindow number, plus the current key window's number - the exact comparison the close-tab monitor performs, but with the intermediate values visible. |

## `device`

[`src-tauri/src/commands/device.rs`](source:src-tauri/src/commands/device.rs)

| Command | Summary |
| --- | --- |
| `device_host_name` | macOS: the Computer Name from Sharing settings, which keeps its spaces and apostrophes (the host name is a mangled `Sams-MacBook-Pro.local`). |

## `dialog`

[`src-tauri/src/commands/dialog.rs`](source:src-tauri/src/commands/dialog.rs)

| Command | Summary |
| --- | --- |
| `dialog_save_file` |  |
| `dialog_select_file` |  |
| `dialog_select_files` |  |
| `dialog_select_folder` (Desktop) |  |
| `dialog_select_images` |  |

## `discover`

[`src-tauri/src/commands/discover.rs`](source:src-tauri/src/commands/discover.rs)

| Command | Summary |
| --- | --- |
| `discover` |  |

## `doi_resolve`

[`src-tauri/src/commands/doi_resolve.rs`](source:src-tauri/src/commands/doi_resolve.rs)

| Command | Summary |
| --- | --- |
| `resolve_dois_for_import` |  |

## `duplicates`

[`src-tauri/src/commands/duplicates.rs`](source:src-tauri/src/commands/duplicates.rs)

| Command | Summary |
| --- | --- |
| `library_find_duplicates` |  |

## `embedded_webview` (Desktop only)

[`src-tauri/src/commands/embedded_webview.rs`](source:src-tauri/src/commands/embedded_webview.rs)

| Command | Summary |
| --- | --- |
| `webview_back` |  |
| `webview_create` |  |
| `webview_destroy` |  |
| `webview_eval_with_result` | Evaluate a JavaScript expression in a child webview and return its value (JSON-serialised by the runtime). |
| `webview_forward` |  |
| `webview_get_url` |  |
| `webview_list_native_labels` | Labels of every child webview currently held by Tauri's webview manager - ground truth, distinct from `webview_snapshot` which reads our `URL_CACHE` bookkeeping. |
| `webview_navigate` |  |
| `webview_reload` |  |
| `webview_set_active` | Renderer-driven "this webview is now in front" signal. |
| `webview_set_bounds` |  |
| `webview_set_visible` |  |
| `webview_zoom_get` | Read the current per-label zoom level (0.0 if never set). |
| `webview_zoom_set` | Set a specific child webview's zoom level. |

## `epo`

[`src-tauri/src/commands/epo.rs`](source:src-tauri/src/commands/epo.rs)

| Command | Summary |
| --- | --- |
| `epo_check_credentials` | Ask OPS for a token with these (possibly unsaved) credentials, so Settings can say whether they work before the first search. |
| `epo_search` | Search EPO's worldwide patent publications. |

## `export` (Desktop only)

[`src-tauri/src/commands/export/mod.rs`](source:src-tauri/src/commands/export/mod.rs)

| Command | Summary |
| --- | --- |
| `export_document` | Run one export, writing `args.output`. |
| `export_stage_dir` | A fresh temporary folder for the renderer to stage Markdown and its images in before calling `export_document` with it as `stageDir`. |
| `export_stage_remove` | Remove a folder from `export_stage_dir` once the renderer has read what an export left in it. |
| `export_tool_download` | Download the pinned release of `tool`, reporting progress on `channel`. |
| `export_tool_download_cancel` |  |
| `export_tool_remove` | Delete the downloaded copy of `tool` (an installed copy is left alone). |
| `export_tools_status` | Whether Pandoc and Typst are available, and what can be downloaded. |

## `extensions` (Desktop only)

[`src-tauri/src/commands/extensions/mod.rs`](source:src-tauri/src/commands/extensions/mod.rs)

| Command | Summary |
| --- | --- |
| `extension_allow_origin` | Let an extension reach one more origin, after the person allowed it, for a self-hosted service. |
| `extension_fetch` | `minerva.net.fetch`, for an enabled extension and the origins it may reach. |
| `extension_forget_origin` |  |
| `extension_inspect` | Read and check a zip or a folder without installing it. |
| `extension_install` | Install a zip, or replace the installed version with it. |
| `extension_load_folder` | Load a folder an author is working in, or load it again after a build. |
| `extension_read_asset` | A file from an installed extension as base64, for `minerva.assets.url`. |
| `extension_read_text` | Read a text file from an installed extension, such as a script the host inlines into a frame. |
| `extension_remove` | Remove an extension with its files, device storage and keychain entries. |
| `extension_secret_delete` |  |
| `extension_secret_get` | An extension's secret, from this device's keychain. |
| `extension_secret_set` |  |
| `extension_set_enabled` |  |
| `extension_storage_delete` |  |
| `extension_storage_get` |  |
| `extension_storage_keys` |  |
| `extension_storage_set` |  |
| `extensions_list` |  |
| `extensions_set_running` | The host says whether any extension frame is running, so a session that ends uncleanly while one does can be put down to extensions. |
| `extensions_take_recovery` | Whether to offer starting with extensions paused, once per launch: Shift was held, or the last session ended uncleanly while extension frames ran. |

## `feedback`

[`src-tauri/src/commands/feedback.rs`](source:src-tauri/src/commands/feedback.rs)

| Command | Summary |
| --- | --- |
| `submit_feedback` |  |

## `feeds`

[`src-tauri/src/commands/feeds.rs`](source:src-tauri/src/commands/feeds.rs)

| Command | Summary |
| --- | --- |
| `feed_arxiv_new` |  |
| `feed_europepmc` |  |
| `feed_hackernews` |  |
| `feed_huggingface` |  |
| `feed_openalex_rising` |  |

## `fs`

[`src-tauri/src/commands/fs.rs`](source:src-tauri/src/commands/fs.rs)

| Command | Summary |
| --- | --- |
| `fs_create_dir` |  |
| `fs_create_file` |  |
| `fs_ensure_dir` |  |
| `fs_exists` |  |
| `fs_list_dir` |  |
| `fs_list_dir_tree` |  |
| `fs_read_binary` |  |
| `fs_read_text` |  |
| `fs_rename` |  |
| `fs_stage_dropped_file` | Copy a file dropped onto the window into a temp file and return its path. |
| `fs_trash` (Desktop) |  |
| `fs_unwatch` (Desktop) |  |
| `fs_watch` (Desktop) |  |
| `fs_write_binary` |  |
| `fs_write_text` |  |

## `git` (Desktop only)

[`src-tauri/src/commands/git.rs`](source:src-tauri/src/commands/git.rs)

| Command | Summary |
| --- | --- |
| `git_clone` | Clone a repo into `dest_dir/folder_name` as a real working clone, keeping `.git` intact so the resulting folder can be opened directly as a universe (autocommit etc. |
| `git_clone_no_history` | Clone a repo into `dest_dir/folder_name` with `--depth 1`, then strip the `.git` directory so the result is a plain snapshot of the tree. |
| `git_commit_all` |  |
| `git_exec` |  |
| `git_init` |  |
| `git_pull` |  |
| `git_push` |  |
| `git_repo_discover` |  |
| `git_show_head` |  |
| `git_status_refresh` |  |
| `git_status_subscribe` |  |
| `git_status_unsubscribe` |  |

## `git_credentials`

[`src-tauri/src/commands/git_credentials.rs`](source:src-tauri/src/commands/git_credentials.rs)

| Command | Summary |
| --- | --- |
| `git_credential_delete` | Remove the stored credential for `host`. |
| `git_credential_has` | Whether a credential is stored for `host` (used by the settings UI to show connected / needs-re-auth without ever returning the secret). |
| `git_credential_set` | Store (or replace) the PAT for `host`. |
| `git_credential_test` | Validate the stored credential for `host` against `repo_url` by hitting the git smart-HTTP discovery endpoint (`<repo>/info/refs?service=git-upload-pack`) with the PAT as HTTP Basic auth. |
| `git_ssh_delete` | Remove the stored SSH key for `host`. |
| `git_ssh_forget_host` | Stop trusting `host`'s SSH host key; its next connection asks again. |
| `git_ssh_generate` | Generate (or replace) an ed25519 SSH keypair for `host`, store the private key in the OS keychain, and return the OpenSSH public key for the user to add to their provider. |
| `git_ssh_has` | Whether an SSH key is stored for `host`. |
| `git_ssh_host_key_check` | Whether the SSH server behind `repo_url` is trusted, for the renderer to ask the user before a clone. |
| `git_ssh_known_hosts` | The SSH host keys the user trusted on this device (pinned providers aren't listed), for Settings → Git accounts. |
| `git_ssh_public` | The stored OpenSSH public key for `host` (for re-display), or None. |
| `git_ssh_trust_host` | Trust `fingerprint` as `host`'s SSH host key, once the user has checked it. |

## `git_ios` (`not(desktop)` only)

[`src-tauri/src/commands/git_ios.rs`](source:src-tauri/src/commands/git_ios.rs)

| Command | Summary |
| --- | --- |
| `git_clone` |  |
| `git_clone_no_history` |  |
| `git_commit_all` |  |
| `git_exec` |  |
| `git_init` |  |
| `git_pull` |  |
| `git_push` |  |
| `git_repo_discover` |  |
| `git_show_head` |  |
| `git_status_refresh` |  |
| `git_status_subscribe` |  |
| `git_status_unsubscribe` |  |

## `graph`

[`src-tauri/src/commands/graph.rs`](source:src-tauri/src/commands/graph.rs)

| Command | Summary |
| --- | --- |
| `build_research_graph` |  |
| `graph_fingerprint` | Cheap "did the graph change?" probe. |
| `notes_links` | The links in every note and canvas, as they're written, for what links to a note or a document (src/lib/backlinks.ts). |

## `http`

[`src-tauri/src/commands/http.rs`](source:src-tauri/src/commands/http.rs)

| Command | Summary |
| --- | --- |
| `http_fetch` |  |

## `import_server` (Desktop only)

[`src-tauri/src/commands/import_server.rs`](source:src-tauri/src/commands/import_server.rs)

| Command | Summary |
| --- | --- |
| `import_bridge_take_pending` | Frontend calls this once on mount, after attaching its `import-bridge:request` listener. |

## `incoming_share`

[`src-tauri/src/commands/incoming_share.rs`](source:src-tauri/src/commands/incoming_share.rs)

| Command | Summary |
| --- | --- |
| `incoming_share_take_pending` | Drain everything shared since the last call, oldest first. |

## `laser`

[`src-tauri/src/commands/laser.rs`](source:src-tauri/src/commands/laser.rs)

| Command | Summary |
| --- | --- |
| `laser_set_active` | Returns whether a NATIVE overlay is handling the laser after this call: `active && cfg!(macos)`. |

## `latex` (Desktop only)

[`src-tauri/src/commands/latex.rs`](source:src-tauri/src/commands/latex.rs)

| Command | Summary |
| --- | --- |
| `latex_collect_references` (Desktop) | Parse the project's bibliography into structured references keyed by cite key. |
| `latex_compile` |  |
| `latex_stop` | Stop a build that is running, with every program it started. |
| `latex_synctex_edit` | SyncTeX inverse search: PDF point -&gt; source file + line. |
| `latex_synctex_view` | SyncTeX forward search: source line -&gt; PDF page + box. |
| `latex_toolchain_status` | Find each TeX program and ask it for its version. |

## `latex_tools` (Desktop only)

[`src-tauri/src/commands/latex_tools.rs`](source:src-tauri/src/commands/latex_tools.rs)

| Command | Summary |
| --- | --- |
| `latex_clean` | Run `latexmk -c`, which deletes what the build generated (.aux, .log, .toc and the rest) and keeps the PDF, its SyncTeX data and the bibliography. |
| `latex_find_package` | Find the TeX Live package that has `file`, such as `tikz-cd` for `tikz-cd.sty`. |
| `latex_format` | The text formatted by latexindent, which reads it on stdin. |
| `latex_install_packages` | Install TeX Live packages with tlmgr. |
| `latex_lint` | ChkTeX's style findings for one file's text (unsaved edits included). |
| `latex_word_count` | TeXcount's totals for the document and every file it includes. |

## `layout`

[`src-tauri/src/commands/layout.rs`](source:src-tauri/src/commands/layout.rs)

| Command | Summary |
| --- | --- |
| `layout_graph` |  |

## `lib`

[`src-tauri/src/lib.rs`](source:src-tauri/src/lib.rs)

| Command | Summary |
| --- | --- |
| `app_open_new_window` (Desktop) |  |
| `app_open_seeded_window` (Desktop) |  |
| `app_quit` (Desktop) |  |
| `window_take_fresh` |  |

## `manual`

[`src-tauri/src/commands/manual.rs`](source:src-tauri/src/commands/manual.rs)

| Command | Summary |
| --- | --- |
| `manual_import` |  |
| `manual_import_local_pdf` | Copy a local PDF into the library. |
| `paper_attach_arxiv` | Fold an arxiv id into an existing paper folder. |

## `mcp_client`

[`src-tauri/src/commands/mcp_client.rs`](source:src-tauri/src/commands/mcp_client.rs)

| Command | Summary |
| --- | --- |
| `mcp_client_call` | Call a tool on a connected server. |
| `mcp_client_connect` | Connect to a server and return its tools. |
| `mcp_client_disconnect` | Drop a connection, which stops a local server's process. |

## `mcp_server` (Desktop only)

[`src-tauri/src/commands/mcp_server.rs`](source:src-tauri/src/commands/mcp_server.rs)

| Command | Summary |
| --- | --- |
| `mcp_deliver_result` | Deliver a tool result back from the renderer, resolving the awaiting `tools/call`. |
| `mcp_get_token` | Return the bearer token, generating + persisting one on first use. |
| `mcp_is_running` | Whether the server is currently bound. |
| `mcp_regenerate_token` | Mint a fresh token, persist it, and refresh the live mirror so the new token takes effect immediately (the old one stops authenticating at once). |
| `mcp_set_catalog` | Replace the cached tool catalog used to answer `tools/list`. |
| `mcp_start` | Start the MCP server. |
| `mcp_stop` | Stop the server and fail any in-flight calls (dropping their senders makes the awaiting `tools/call` return an error to the client). |

## `menu`

[`src-tauri/src/menu.rs`](source:src-tauri/src/menu.rs)

| Command | Summary |
| --- | --- |
| `menu_invoke` | Run a menu action from the renderer. |
| `menu_refresh_recent` | Ask Rust to rebuild Open Recent. |
| `menu_snapshot` | The menu bar as it stands for the focused window: the burger menu's source (see the header), so it can't drift from the native bar. |

## `migrate_index`

[`src-tauri/src/commands/migrate_index.rs`](source:src-tauri/src/commands/migrate_index.rs)

| Command | Summary |
| --- | --- |
| `migrate_sidecars_to_index` |  |
| `reconcile_index` | Cheap incremental index sync, run on filesystem-change events (and after a git pull), and once in the background each time a library opens. |

## `migrate_yaml`

[`src-tauri/src/commands/migrate_yaml.rs`](source:src-tauri/src/commands/migrate_yaml.rs)

| Command | Summary |
| --- | --- |
| `db_migration_status` | Snapshot of the schema migrations table - applied / pending / when. |
| `migrate_comment_to_notes_v1` |  |
| `migrate_metadata_yaml_v1` |  |

## `notes`

[`src-tauri/src/commands/notes.rs`](source:src-tauri/src/commands/notes.rs)

| Command | Summary |
| --- | --- |
| `notes_inline_assets` |  |

## `notes_search`

[`src-tauri/src/commands/notes_search.rs`](source:src-tauri/src/commands/notes_search.rs)

| Command | Summary |
| --- | --- |
| `notes_search` |  |

## `notion_import`

[`src-tauri/src/commands/notion_import.rs`](source:src-tauri/src/commands/notion_import.rs)

| Command | Summary |
| --- | --- |
| `notion_import` |  |

## `obsidian_export`

[`src-tauri/src/commands/obsidian_export.rs`](source:src-tauri/src/commands/obsidian_export.rs)

| Command | Summary |
| --- | --- |
| `obsidian_export_papers` |  |

## `obsidian_import`

[`src-tauri/src/commands/obsidian_import.rs`](source:src-tauri/src/commands/obsidian_import.rs)

| Command | Summary |
| --- | --- |
| `obsidian_import` |  |

## `ocr`

[`src-tauri/src/commands/ocr.rs`](source:src-tauri/src/commands/ocr.rs)

| Command | Summary |
| --- | --- |
| `ocr_backfill` (macOS) |  |
| `ocr_backfill` (`not(target_os = "macos")`) |  |
| `ocr_document` (macOS) |  |
| `ocr_document` (`not(target_os = "macos")`) |  |

## `openreview`

[`src-tauri/src/commands/openreview.rs`](source:src-tauri/src/commands/openreview.rs)

| Command | Summary |
| --- | --- |
| `openreview_cached_digests` | Every forum this device has cached, newest activity first. |
| `openreview_cached_forum` | A forum as this device last saw it. |
| `openreview_import` |  |
| `openreview_list_submissions` | The signed-in person's submissions, each with this device's last look. |
| `openreview_mark_seen` | The person opened the forum: clear its "new" marks. |
| `openreview_post_reply` | Post a reply, or edit one posted earlier (`args.note_id`). |
| `openreview_refresh_forum` | Fetch a forum, cache it, and say what changed since the last fetch. |
| `openreview_reply_options` | What the person may post in a forum right now, with the names they can post under. |
| `paper_attach_openreview` | Fold an OpenReview id into an existing paper folder. |

## `openreview_account`

[`src-tauri/src/commands/openreview_account.rs`](source:src-tauri/src/commands/openreview_account.rs)

| Command | Summary |
| --- | --- |
| `openreview_account` | The signed-in account, restoring and renewing the session as needed. |
| `openreview_mfa_send_code` | Ask OpenReview to email a sign-in code. |
| `openreview_mfa_verify` | Finish a 2FA sign-in with a code. |
| `openreview_sign_in` | Sign in with email and password. |
| `openreview_sign_out` | Sign out: forget the session and password, and delete this device's cached reviews. |

## `org_share`

[`src-tauri/src/commands/org_share.rs`](source:src-tauri/src/commands/org_share.rs)

| Command | Summary |
| --- | --- |
| `org_share_discard_staging` | Remove a staging folder once its contents are installed (or the accept failed). |
| `org_share_download_blob` | Download one blob to `<dest_root>/<path>`, verifying its sha256 before it takes its final name - a truncated or tampered file never lands. |
| `org_share_hash_files` | Hash every file a share will carry. |
| `org_share_install_paper` | Move a staged paper into the library as `<root>/<new uuid>/`, stamping the new id into its metadata.yaml. |
| `org_share_prepare_staging` | A fresh staging folder for one received share: `<root>/.research-platform/incoming/<share uuid>`. |
| `org_share_upload_blob` | POST a file's bytes as one of a share's blobs. |

## `papers`

[`src-tauri/src/commands/papers.rs`](source:src-tauri/src/commands/papers.rs)

| Command | Summary |
| --- | --- |
| `paper_delete` | Trash the paper folder, then drop every derived row that referenced it, then rewrite each inbound paper's `links.yaml` to drop the deleted id. |
| `paper_delete_preview` |  |
| `paper_get` |  |
| `papers_list` |  |
| `papers_search_fts` |  |
| `papers_search_ranked` | The assistant's library search: documents ranked by the query's words, whether or not one has them all. |

## `pdf_text`

[`src-tauri/src/commands/pdf_text.rs`](source:src-tauri/src/commands/pdf_text.rs)

| Command | Summary |
| --- | --- |
| `pdf_engine_status` | Asked once at boot: `Err` with the reason when libpdfium can't be loaded, so the renderer can tell the user instead of every PDF step failing silently. |
| `pdf_extract_text` | Tauri command surface - used by the AI context panel when the user attaches a PDF as text. |

## `pipeline`

[`src-tauri/src/commands/pipeline.rs`](source:src-tauri/src/commands/pipeline.rs)

| Command | Summary |
| --- | --- |
| `paper_citation_contexts` |  |
| `paper_get_connections` |  |
| `pipeline_rebuild_connections` |  |
| `pipeline_reprocess_batch` |  |

## `preview_cache`

[`src-tauri/src/commands/preview_cache.rs`](source:src-tauri/src/commands/preview_cache.rs)

| Command | Summary |
| --- | --- |
| `preview_cache_get` | Look up the cached render of `source_path` drawn as `variant`. |
| `preview_cache_put` | Store the raw request body under the key (from a missed lookup) in the `x-preview-key` header. |

## `pty` (Desktop only)

[`src-tauri/src/commands/pty.rs`](source:src-tauri/src/commands/pty.rs)

| Command | Summary |
| --- | --- |
| `pty_attach` | Snapshot recent output for an existing PTY so a renderer that just (re)mounted can reconstruct the visible state. |
| `pty_create` |  |
| `pty_key_focus` | The renderer reports a terminal gaining or losing keyboard focus. |
| `pty_kill` | End a terminal's shell and everything running in it. |
| `pty_resize` |  |
| `pty_running` | The commands running in these terminals, beside their shells. |
| `pty_write` |  |

## `quick_actions`

[`src-tauri/src/commands/quick_actions.rs`](source:src-tauri/src/commands/quick_actions.rs)

| Command | Summary |
| --- | --- |
| `quick_action_take_pending` | Drain the most recent unconsumed quick-action tap, clearing it. |

## `quick_entry` (Desktop only)

[`src-tauri/src/commands/quick_entry.rs`](source:src-tauri/src/commands/quick_entry.rs)

| Command | Summary |
| --- | --- |
| `quick_entry_hide` | The page finished its exit animation. |
| `quick_entry_open_app` | Bring Minerva itself forward (the bar's logo, or "Open Minerva" when no universe is open). |
| `quick_entry_raise` | Bring the calling window forward. |
| `quick_entry_ready` | The page has mounted its listeners. |
| `quick_entry_run` | Carry out one of the bar's actions: hide the bar and hand the action to the window that will do it (see target_window). |
| `quick_entry_toggle` | Open or dismiss the bar - the tray click's action, for other entry points. |

## `recommendations`

[`src-tauri/src/commands/recommendations.rs`](source:src-tauri/src/commands/recommendations.rs)

| Command | Summary |
| --- | --- |
| `recommend_by_citation_chasing` | Citation chasing ("snowballing", forward direction): recommend the papers that CITE the seeds, aggregated across the seed set. |
| `recommend_by_cocitation` |  |
| `recommend_by_related_works` |  |

## `routines`

[`src-tauri/src/commands/routines.rs`](source:src-tauri/src/commands/routines.rs)

| Command | Summary |
| --- | --- |
| `routines_autostart_enabled` |  |
| `routines_autostart_set` |  |
| `routines_hold_awake` | A run is starting: keep this computer and its web process awake. |
| `routines_release_awake` | Nothing is running any more: back to normal, battery-friendly behaviour. |
| `routines_set_next_wake` | Tell the watcher when the next routine is due. |

## `search`

[`src-tauri/src/commands/search.rs`](source:src-tauri/src/commands/search.rs)

| Command | Summary |
| --- | --- |
| `arxiv_search` |  |
| `crossref_search` |  |
| `openalex_author_works` | One person's works on OpenAlex. |
| `openalex_search` |  |
| `semantic_scholar_search` |  |

## `secret_store`

[`src-tauri/src/commands/secret_store.rs`](source:src-tauri/src/commands/secret_store.rs)

| Command | Summary |
| --- | --- |
| `secret_store_delete` | Delete a renderer secret. |
| `secret_store_get` | Read a renderer secret. |
| `secret_store_set` | Store (or overwrite) a renderer secret under `key`. |

## `session`

[`src-tauri/src/commands/session.rs`](source:src-tauri/src/commands/session.rs)

| Command | Summary |
| --- | --- |
| `set_session_token` | Renderer registers / updates / clears the current session credential. |

## `share`

[`src-tauri/src/commands/share.rs`](source:src-tauri/src/commands/share.rs)

| Command | Summary |
| --- | --- |
| `share_email` | Open a new mail message. |
| `share_native` | Present the OS share sheet. |
| `share_print` | Print a document. |
| `share_reveal` | Show the file in the OS file manager (Finder / Explorer / the desktop's default). |
| `share_save_copy` | Copy a document to a destination the user picked with the native save dialog. |

## `shell_ops`

[`src-tauri/src/commands/shell_ops.rs`](source:src-tauri/src/commands/shell_ops.rs)

| Command | Summary |
| --- | --- |
| `app_capabilities` |  |
| `app_documents_dir` | Path the renderer should treat as the default user-facing folder for a universe / library on this platform. |
| `app_platform` |  |
| `set_native_appearance` | Follow the app's theme in the native chrome instead of the system's: on iOS, set every window's `overrideUserInterfaceStyle`, so the status bar's clock and battery contrast with the page behind them (they follow the window's style, not the page's colours). |
| `shell_open_external` |  |
| `shell_open_html_for_print` |  |
| `shell_open_in_app_browser` | Open `url` in an OS in-app browser that keeps the user inside the app (so the session isn't lost and they can swipe back), used by the mobile web-document fallback card where there's no embedded child webview. |
| `shell_open_in_app_window` |  |
| `shell_open_path` |  |

## `stt` (Desktop only)

[`src-tauri/src/commands/stt.rs`](source:src-tauri/src/commands/stt.rs)

| Command | Summary |
| --- | --- |
| `stt_list_input_devices` | Enumerate the host's audio input devices for the mic pickers (the caret next to the mic and Settings → Voice &amp; audio). |
| `stt_push_audio` | Feed a buffer of renderer-captured audio to the active external dictation session. |
| `stt_set_muted` | Raise/lower the half-duplex gate on the active dictation session. |
| `stt_transcribe_start` | Begin a dictation session: open the mic and stream transcription events onto `channel`. |
| `stt_transcribe_stop` | Stop the dictation session with the given id (cooperative cancel). |
| `stt_warm_model` | Preload + warm the whisper context for `model` ahead of an actual dictation session, so the next `stt_transcribe_start` doesn't pay the weight-load and first-decode backend setup on the critical path - the multi-second cold gap before "listening" during which a user's first words are otherwise lost. |

## `stt_android` (Android only)

[`src-tauri/src/commands/stt_android.rs`](source:src-tauri/src/commands/stt_android.rs)

| Command | Summary |
| --- | --- |
| `stt_list_input_devices` | Android has no microphone picker here - recognition uses the system's input - so there's nothing to enumerate, which keeps the renderer's picker hidden. |
| `stt_push_audio` | No-op on Android: the recognizer captures the mic itself, so the renderer's webview push path (commands/stt.rs `stt_push_audio`) is never used here. |
| `stt_set_muted` | Half-duplex gate for conversation mode: while muted, recognition stops and nothing it heard is reported, so the assistant's own voice isn't transcribed. |
| `stt_transcribe_start` | Begin a dictation session. |
| `stt_transcribe_stop` | Stop the session with the given id. |
| `stt_warm_model` | Nothing to warm: there's no model to load, and the microphone permission is asked for on the first real session (a prompt with no tap behind it would come out of nowhere). |

## `stt_ios` (iOS only)

[`src-tauri/src/commands/stt_ios.rs`](source:src-tauri/src/commands/stt_ios.rs)

| Command | Summary |
| --- | --- |
| `stt_list_input_devices` | iOS has no microphone picker - capture always uses the system default input - so there's nothing to enumerate. |
| `stt_push_audio` | No-op on iOS: dictation captures the mic natively in Swift, so the renderer's webview push path (commands/stt.rs `stt_push_audio`) is never used here. |
| `stt_set_muted` | Half-duplex gate for conversation mode (drop mic input while the assistant speaks). |
| `stt_transcribe_start` | Begin a dictation session. |
| `stt_transcribe_stop` | Stop the session with the given id (cooperative; the Swift side flushes a trailing `Final` then emits the terminal `Done`). |
| `stt_warm_model` | Pre-request Speech + microphone authorization. |

## `stt_models` (Desktop only)

[`src-tauri/src/commands/stt_models.rs`](source:src-tauri/src/commands/stt_models.rs)

| Command | Summary |
| --- | --- |
| `stt_model_delete` |  |
| `stt_model_download` |  |
| `stt_model_download_cancel` |  |
| `stt_models_list_installed` |  |

## `system_profile`

[`src-tauri/src/commands/system_profile.rs`](source:src-tauri/src/commands/system_profile.rs)

| Command | Summary |
| --- | --- |
| `app_memory_usage` | Memory Minerva is using right now, in bytes: this process and the web view's own processes, which hold most of the interface. |
| `system_profile` |  |
| `universe_disk_usage` | How much space the universe takes on disk, from file sizes alone. |

## `tasks`

[`src-tauri/src/commands/tasks.rs`](source:src-tauri/src/commands/tasks.rs)

| Command | Summary |
| --- | --- |
| `task_cancel` | Request cooperative cancellation. |
| `task_list` | Current task snapshots, newest-first. |

## `topics`

[`src-tauri/src/commands/topics.rs`](source:src-tauri/src/commands/topics.rs)

| Command | Summary |
| --- | --- |
| `library_topics` |  |
| `topic_details` |  |
| `topic_search` |  |

## `tray` (Desktop only)

[`src-tauri/src/commands/tray.rs`](source:src-tauri/src/commands/tray.rs)

| Command | Summary |
| --- | --- |
| `tray_set_tabs` |  |

## `tts` (Desktop only)

[`src-tauri/src/commands/tts.rs`](source:src-tauri/src/commands/tts.rs)

| Command | Summary |
| --- | --- |
| `tts_assets_installed` | List what's installed in the kokoro dir so the settings UI can decide whether to offer the model/voice download before the first synth. |
| `tts_download` | Download a Kokoro asset (the ONNX model or a voice `.bin`) from Hugging Face into the kokoro dir, streaming progress over `channel`. |
| `tts_download_cancel` |  |
| `tts_model_delete` | Delete an installed asset (model or voice). |
| `tts_synth` | Synthesize one utterance and return the raw 24 kHz mono f32 PCM as little-endian bytes (via `tauri::ipc::Response`, the fast binary-IPC path - the renderer reads it straight as an ArrayBuffer, no JSON number[] round-trip). |

## `tts_playback` (Desktop only)

[`src-tauri/src/commands/tts_playback.rs`](source:src-tauri/src/commands/tts_playback.rs)

| Command | Summary |
| --- | --- |
| `tts_list_output_devices` | List output devices for the speaker picker in Settings → Voice &amp; audio. |
| `tts_play_end` | No more chunks are coming: the session emits `Drained` (then `Closed`) once everything queued has played. |
| `tts_play_open` | Open the output device for a narration. |
| `tts_play_set_gain` | Set the playback gain (0..=1), smoothed in the callback. |
| `tts_play_stop` | Stop the session now. |
| `tts_play_synth` | Synthesize one chunk with Kokoro and queue it on the session. |

## `tts_system`

[`src-tauri/src/commands/tts_system.rs`](source:src-tauri/src/commands/tts_system.rs)

| Command | Summary |
| --- | --- |
| `tts_system_open` | Start a narration: route utterance events for it to `channel`. |
| `tts_system_speak` | Queue one utterance. |
| `tts_system_stop` | Stop speaking and drop everything queued. |

## `universe_picker`

[`src-tauri/src/commands/universe_picker.rs`](source:src-tauri/src/commands/universe_picker.rs)

| Command | Summary |
| --- | --- |
| `universe_pick_folder` | Present the iOS document picker in folder mode. |
| `universe_resolve_bookmark` | Resolve a previously-stored security-scoped bookmark, re-acquiring and holding the scope for the session. |

## `universe::close`

[`src-tauri/src/universe/close.rs`](source:src-tauri/src/universe/close.rs)

| Command | Summary |
| --- | --- |
| `universe_close` |  |

## `universe::git_autocommit`

[`src-tauri/src/universe/git_autocommit.rs`](source:src-tauri/src/universe/git_autocommit.rs)

| Command | Summary |
| --- | --- |
| `universe_git_autocommit_boot` | Boot the autocommit loop for an arbitrary root path. |
| `universe_git_autocommit_now` | Manually trigger an autocommit pass for the given root, bypassing the interval. |
| `universe_git_checkpoint` | Commit what's pending now, without pulling or pushing: a version to come back to before the renderer rewrites a file (restoring an older version of a note or canvas). |
| `universe_git_detect` |  |
| `universe_git_merge_preview` | The base, local and remote versions of every file merging the upstream into HEAD would conflict on, for the renderer to settle; `None` when the two haven't diverged. |
| `universe_git_merge_resolved` | Commit the merge a preview described, with the renderer's result for each conflicted file, and apply it like a clean pull. |
| `universe_git_reset_preview` |  |
| `universe_git_reset_to_remote` | The user's answer to a SyncConflict prompt: discard local-only history and match the remote. |
| `universe_git_set_remote` | Point remote `name` at `url`, adding it when it doesn't exist yet. |
| `universe_git_sync_status` | Where this universe's repository stands against its remote, and how other devices' heads relate to it. |

## `universe::git_autocommit_ios`

[`src-tauri/src/universe/git_autocommit_ios.rs`](source:src-tauri/src/universe/git_autocommit_ios.rs)

| Command | Summary |
| --- | --- |
| `universe_git_autocommit_boot` |  |
| `universe_git_autocommit_now` |  |
| `universe_git_detect` |  |
| `universe_git_merge_preview` | Same contract as the desktop command (universe::sync_status): the files merging the upstream into HEAD would leave in conflict, with their base, local and remote versions, or None when the two haven't diverged. |
| `universe_git_merge_resolved` | Same contract as the desktop command (universe::sync_status): settle the conflict the preview showed with the renderer's resolutions. |
| `universe_git_reset_to_remote` | The user's answer to a SyncConflict prompt - same contract as the desktop command: commit pending edits (so they stay in the reflog), then hard-reset to the confirmed upstream commit. |
| `universe_git_set_remote` | Point remote `name` at `url` (adding it if missing) via libgit2 - same contract as the desktop command, including dropping a separate push URL. |
| `universe_git_sync_status` | Same contract as the desktop command: where HEAD stands against its upstream, uncommitted changes, the loop's last passes, and how other devices' heads relate to this history. |

## `universe::lock`

[`src-tauri/src/universe/lock.rs`](source:src-tauri/src/universe/lock.rs)

| Command | Summary |
| --- | --- |
| `universe_lock_acquire` |  |
| `universe_lock_release` |  |

## `universe::settings`

[`src-tauri/src/universe/settings.rs`](source:src-tauri/src/universe/settings.rs)

| Command | Summary |
| --- | --- |
| `universe_settings_get` |  |
| `universe_settings_set` |  |

## `universe::stats`

[`src-tauri/src/universe/stats.rs`](source:src-tauri/src/universe/stats.rs)

| Command | Summary |
| --- | --- |
| `universe_stats_get` |  |

## `updater` (Desktop only)

[`src-tauri/src/commands/updater.rs`](source:src-tauri/src/commands/updater.rs)

| Command | Summary |
| --- | --- |
| `update_server_default_url` | Public default URL for this host's per-platform manifest. |
| `updater_check` |  |
| `updater_clear_cache` | Discard the downloaded installer for the pending update - both this session's in-memory verified bytes and the on-disk cache - so the next `updater_download` (or `updater_install`) re-fetches the whole file from the network. |
| `updater_download` | Download (and signature-verify) the pending update's bytes *without* installing or restarting. |
| `updater_install` |  |

## `voice::commands`

[`src-tauri/src/voice/commands.rs`](source:src-tauri/src/voice/commands.rs)

| Command | Summary |
| --- | --- |
| `voice_assets` | What's installed for voice. |
| `voice_cue` | Play an earcon through the session's mixer. |
| `voice_end_speech` | No more segments for this reply: `speechDrained` follows the last one. |
| `voice_list_devices` | Microphones and speakers with how they're connected and, for outputs, whether they're headphones. |
| `voice_prewarm` | Load the conversation's models ahead of a session. |
| `voice_set_listening` | Pause or resume recognition (the microphone stays open). |
| `voice_set_vocabulary` | Words to bias recognition toward (names, titles, jargon). |
| `voice_speak` | Queue segments to speak after anything already queued. |
| `voice_start` | Start a voice session. |
| `voice_stop` | End a session; its last event is `stopped`. |
| `voice_stop_speech` | Interrupt: fade out, flush the queue, abort synthesis in flight. |
| `voice_vad_download` | Download the Silero speech-detection model (~2.3 MB). |
| `voice_vad_download_cancel` |  |

## `voice::commands_mobile`

[`src-tauri/src/voice/commands_mobile.rs`](source:src-tauri/src/voice/commands_mobile.rs)

| Command | Summary |
| --- | --- |
| `voice_assets` |  |
| `voice_cue` |  |
| `voice_end_speech` |  |
| `voice_list_devices` |  |
| `voice_prewarm` |  |
| `voice_set_listening` |  |
| `voice_set_vocabulary` |  |
| `voice_speak` |  |
| `voice_start` |  |
| `voice_stop` |  |
| `voice_stop_speech` |  |
| `voice_vad_download` |  |
| `voice_vad_download_cancel` |  |

## `watcher`

[`src-tauri/src/watcher/mod.rs`](source:src-tauri/src/watcher/mod.rs)

| Command | Summary |
| --- | --- |
| `workspace_unwatch` |  |
| `workspace_watch` |  |

## `watcher::folders`

[`src-tauri/src/watcher/folders.rs`](source:src-tauri/src/watcher/folders.rs)

| Command | Summary |
| --- | --- |
| `folders_unwatch` |  |
| `folders_watch` | Tell a file tree, by its `id`, of changes to the folders open in it: the event `folders:changed`. |

## `web_share`

[`src-tauri/src/commands/web_share.rs`](source:src-tauri/src/commands/web_share.rs)

| Command | Summary |
| --- | --- |
| `web_share_derive_keys` | Derive a new link's keys from its password, with a fresh random salt. |
| `web_share_file_sizes` | Sizes in bytes of files on disk, in order - what a link's files will weigh before encryption adds its fixed overhead. |
| `web_share_upload_file` | Encrypt one of a link's files and upload it. |

## `widgets`

[`src-tauri/src/commands/widgets.rs`](source:src-tauri/src/commands/widgets.rs)

| Command | Summary |
| --- | --- |
| `widget_clear_index` | iOS: delete the library index, which also takes the universe's documents out of Spotlight. |
| `widget_clear_snapshot` | Drop the snapshot so the widgets fall back to their empty state. |
| `widget_publish_index` | iOS: write the library index - every document's id, title and byline - that Siri, Shortcuts and Spotlight search (src-tauri/gen/apple/AppIntents). |
| `widget_publish_snapshot` | Write the renderer-built snapshot where the widgets read it and have them redraw (a WidgetKit reload on Apple platforms, a RemoteViews push on Android). |
| `widget_take_pending_route` | Drain the pending widget tap meant for the calling window, clearing it. |

## `window_chrome`

[`src-tauri/src/commands/window_chrome.rs`](source:src-tauri/src/commands/window_chrome.rs)

| Command | Summary |
| --- | --- |
| `window_mica_state` | Whether Mica is available, chosen, and in effect for this run. |
| `window_scrollbars_always_visible` | Windows' "Always show scrollbars" setting. |
| `window_set_maximize_button_rect` | Keep the native Snap Layouts hit-test window over the renderer's maximize button (`None` hides it, e.g. |
| `window_set_mica` | Choose Mica for windows built from now on (the next launch). |
| `windows_build_number` | The Windows build number (22631, 26100, ...), or `None` off Windows. |

## `word_addin` (Desktop only)

[`src-tauri/src/commands/word_addin/mod.rs`](source:src-tauri/src/commands/word_addin/mod.rs)

| Command | Summary |
| --- | --- |
| `word_addin_add_to_word` | **Add to Word** on the Mac: turn the API on, start the HTTPS listener, put the manifest in Word's add-in folder and trust the certificate. |
| `word_addin_disconnect` | Forget one paired Word. |
| `word_addin_enable` | Turn the API on without installing anything: Windows, Linux, and Word on the web, after the person saved the manifest to upload it. |
| `word_addin_manifest` | The manifest XML, for **Save manifest…**. |
| `word_addin_pair_respond` | The pairing dialog's answer. |
| `word_addin_remove` | **Remove from Word**: take the manifest out of Word (Mac), take back the certificate's trust and delete it, stop the API and forget every paired Word. |
| `word_addin_status` | The add-in's state for the Settings panel: set up or not, the Mac's certificate and manifest, the paired Word installations, and a pairing request waiting for an answer. |

## `workspace`

[`src-tauri/src/commands/workspace.rs`](source:src-tauri/src/commands/workspace.rs)

| Command | Summary |
| --- | --- |
| `window_is_fullscreen` |  |
| `workspace_mutate` |  |
| `workspace_subscribe` |  |
| `workspace_unsubscribe` |  |

## `zoom`

[`src-tauri/src/commands/zoom.rs`](source:src-tauri/src/commands/zoom.rs)

| Command | Summary |
| --- | --- |
| `zoom_set_level` |  |

## `zotero`

[`src-tauri/src/commands/zotero.rs`](source:src-tauri/src/commands/zotero.rs)

| Command | Summary |
| --- | --- |
| `zotero_default_data_dir` (Desktop) | Default Zotero data directory (~/Zotero) for the local-mode UI to pre-fill. |
| `zotero_import` |  |
| `zotero_sync` | One sync pass (see `fetch::zotero::sync`). |
| `zotero_sync_set_collection_folders` | Persist the renderer's collection -&gt; mirror-folder map. |
| `zotero_sync_status` |  |
| `zotero_test_local` (Desktop) |  |
| `zotero_test_web` |  |

## `zotero_export`

[`src-tauri/src/commands/zotero_export.rs`](source:src-tauri/src/commands/zotero_export.rs)

| Command | Summary |
| --- | --- |
| `zotero_local_connector_ping` | Probe `http://127.0.0.1:23119/connector/ping` with a short timeout. |
| `zotero_push_local` |  |
| `zotero_push_web` |  |
