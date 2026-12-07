import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://qryptex.in",
  trailingSlash: "never",

  // Static output with Vercel adapter for speed and clean serverless API support
  adapter: vercel({ imageService: true }),

  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes("/errors/") &&
        !page.includes("/api/"),
      serialize(item) {
        // Ensure canonical root '/' and non-trailing-slash subpages matching vercel.json
        if (item.url === "https://qryptex.in") {
          item.url = "https://qryptex.in/";
        } else if (item.url !== "https://qryptex.in/" && item.url.endsWith("/")) {
          item.url = item.url.slice(0, -1);
        }
        return item;
      },
    }),
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
});
