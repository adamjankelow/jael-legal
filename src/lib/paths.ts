/** Path on this site, including the GitHub Pages base (`/jael-legal/` or `/`). */
export function withBase(path = ""): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.replace(/^\//, "").replace(/\/$/, "");
  if (!clean) return base;
  return `${base}${clean}/`;
}

/** File in `public/`, without a trailing slash. */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, "")}`;
}
