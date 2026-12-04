// Prefix for sites served from a sub-path (GitHub Pages project sites).
// Empty when the site runs at the domain root, e.g. mountainhub.africa.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const withBase = (path: string) => `${BASE}${path}`;
