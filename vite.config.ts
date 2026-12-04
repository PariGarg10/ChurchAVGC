// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// `npm run build:bluehost` sets DEPLOY_TARGET=bluehost: every page is prerendered to plain
// static HTML served from the /faithservices/ sub-folder (Bluehost shared hosting = Apache, no Node).
// The default build (Lovable / Vercel) is unchanged.
const isBluehost = process.env.DEPLOY_TARGET === "bluehost";
const BLUEHOST_BASE = "/faithservices/";

export default defineConfig(
  isBluehost
    ? {
        vite: {
          base: BLUEHOST_BASE,
          // The prerenderer boots a local preview server; IPv4 works everywhere.
          preview: { host: "127.0.0.1" },
        },
        // No server runtime needed: TanStack Start prerenders every page itself.
        nitro: false,
        tanstackStart: {
          server: { entry: "server" },
          router: { basepath: BLUEHOST_BASE },
          prerender: {
            enabled: true,
            crawlLinks: true,
            autoSubfolderIndex: true,
            failOnError: true,
          },
          pages: [{ path: "/sitemap.xml" }],
        },
      }
    : {
        vite: {
          base: "/",
        },
        nitro: {
          preset: "vercel",
        },
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this.
          server: { entry: "server", preset: "vercel" },
        },
      },
);
