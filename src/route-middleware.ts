import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import type { StarlightRouteData } from '@astrojs/starlight/route-data';

type Entry = StarlightRouteData['sidebar'][number];

const holdsCurrent = (entry: Entry): boolean =>
  entry.type === 'link' ? entry.isCurrent : entry.entries.some(holdsCurrent);

// The configured sidebar has one top-level group per section. A page shows
// only the groups of the section it is in, and the header tabs switch section.
export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const section = route.sidebar.find((entry) => entry.type === 'group' && holdsCurrent(entry));
  if (section?.type === 'group') route.sidebar = section.entries;
});
