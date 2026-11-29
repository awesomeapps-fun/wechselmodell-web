import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://nightshare.awesomeapps.fun",
  output: "static",
  trailingSlash: "ignore",
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/impressum") && !page.includes("/datenschutz") && !page.includes("/bestaetigt"),
    }),
  ],
});
