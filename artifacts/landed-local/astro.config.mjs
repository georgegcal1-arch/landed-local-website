import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { copyFile } from "node:fs/promises";

const indexablePaths = new Set(["/", "/book", "/calculator", "/privacy", "/terms"]);

// Static output to ./dist. Tailwind v3 runs through postcss.config.cjs.
export default defineConfig({
  site: "https://www.landedlocal.com",
  integrations: [sitemap({
    filter: (page) => {
      const pathname = new URL(page).pathname.replace(/\/$/, "") || "/";
      return indexablePaths.has(pathname) || /^\/results\/[^/]+$/.test(pathname);
    },
    serialize: (item) => ({
      ...item,
      url: new URL(item.url).pathname === "/" ? item.url : item.url.replace(/\/$/, ""),
    }),
  }), {
    name: "sitemap-xml-alias",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        // Keep the requested standalone URL alongside the integration's index.
        await copyFile(new URL("sitemap-0.xml", dir), new URL("sitemap.xml", dir));
      },
    },
  }],
  output: "static",
  redirects: {
    "/websites": "/",
    "/get-a-mockup": "/",
    "/thanks": "/",
    "/after-launch": "/",
    "/about": "/",
  },
  outDir: "./dist",
  server: { host: "0.0.0.0", port: Number(process.env.PORT) || 4321 },
  vite: { server: { allowedHosts: true }, preview: { allowedHosts: true } },
});
