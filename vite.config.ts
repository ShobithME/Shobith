import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { getWritingFeed } from "./server/writing-feed.mjs";

function writingFeedPlugin() {
  return {
    name: "writing-feed",
    configureServer(server) {
      server.middlewares.use("/api/writing", async (_req, res) => {
        const payload = await getWritingFeed();
        res.statusCode = payload.ok ? 200 : 503;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "public, max-age=60");
        res.end(JSON.stringify(payload));
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use("/api/writing", async (_req, res) => {
        const payload = await getWritingFeed();
        res.statusCode = payload.ok ? 200 : 503;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "public, max-age=60");
        res.end(JSON.stringify(payload));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), writingFeedPlugin()],
  appType: "mpa",
  server: {
    host: "0.0.0.0",
    port: 4173,
  },
  preview: {
    host: "0.0.0.0",
    port: 4173,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
