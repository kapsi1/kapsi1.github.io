// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://kapsi1.github.io",
  trailingSlash: "ignore",
  integrations: [
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", pl: "pl" } },
    }),
  ],
});
