export interface SiteUpdate {
  /** Changing the id shows the banner again to people who dismissed the previous one. */
  id: string;
  text: string;
  route: string;
  queryParams?: Record<string, string>;
}

export const LATEST_UPDATE: SiteUpdate = {
  id: 'mystery-murder-2026-12',
  text: 'New guide: Mystery Murder',
  route: '/events/mystery-murder',
};
