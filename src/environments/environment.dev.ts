/** The /dev/ preview: same site, but cut off from the live API and from the visitor statistics. */
export const environment = {
  production: false,
  preview: true,
  // Reserved name that never resolves: the preview must not touch real alliance data.
  apiUrl: 'https://api.invalid',
  analyticsWebsiteId: '',
};
