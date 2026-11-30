/** A file in public/, with the site's base path in front (NEXT_PUBLIC_BASE_PATH, empty by default). */
/** Rayyan's own pictures live in public/ — no demo host in front of them. */
export const BASE = "";
export const asset = (path: string) => (BASE && path.startsWith(`${BASE}/`) ? path : `${BASE}${path}`);
