import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

/**
 * Production (custom domain): https://tahanlegal.com/
 *   SITE_URL=https://tahanlegal.com
 *   BASE_PATH=/
 *
 * Legacy GitHub project page:
 *   SITE_URL=https://adamjankelow.github.io
 *   BASE_PATH=/jael-legal
 *
 * `public/CNAME` is included in the build output for GitHub Pages.
 */
const site = process.env.SITE_URL ?? "https://tahanlegal.com";
const rawBase = process.env.BASE_PATH ?? "/";
const base = rawBase === "/" ? "/" : `/${rawBase.replace(/^\/|\/$/g, "")}`;

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    format: "directory",
  },
});
