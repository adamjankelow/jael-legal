import type { APIRoute } from "astro";

export const GET: APIRoute = () => {
  const origin = String(import.meta.env.SITE ?? "https://adamjankelow.github.io").replace(/\/$/, "");
  const base = import.meta.env.BASE_URL;
  const urls = ["", "privacy/"].map((path) => `  <url><loc>${origin}${base}${path}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
