import { NavHubItem } from './nav-hub.schema';

/** Items whose title or subtitle contains the typed text; all of them when it is empty. */
export function filterNavItems<T extends string>(
  items: NavHubItem<T>[],
  query: string
): NavHubItem<T>[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter((item) =>
    `${item.title} ${item.subtitle ?? ''}`.toLowerCase().includes(q)
  );
}
