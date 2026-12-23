import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://wechselkonto.de",
  output: "static",
  trailingSlash: "ignore",
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/impressum") && !page.includes("/app-datenschutz") && !page.includes("/support") && !page.includes("/datenschutz") && !page.includes("/bestaetigt"),
    }),
  ],
});
