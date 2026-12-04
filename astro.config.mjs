import { defineConfig, passthroughImageService } from "astro/config";
import mdx from "@astrojs/mdx";
import cloudflare from "@astrojs/cloudflare";
import { loadEnv } from "vite";

const env = loadEnv("", process.cwd(), "");

export default defineConfig({
  output: "static",
  integrations: [mdx()],
  site: env.SITE ?? "https://steveroberts.me",
  adapter: cloudflare({
    imageService: "passthrough",
    configPath: "wrangler.dev.toml",
  }),
  image: {
    service: passthroughImageService(),
  },
  server: {
    port: 7772,
  },
  preview: {
    port: 7772,
  },
  vite: {
    server: {
      strictPort: true,
    },
  },
});
