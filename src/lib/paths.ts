/** Path on this site, including the GitHub Pages base (`/jael-legal/` or `/`). */
export function withBase(path = ""): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.replace(/^\//, "").replace(/\/$/, "");
  if (!clean) return base;
  return `${base}${clean}/`;
}
