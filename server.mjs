import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { getWritingFeed } from "./server/writing-feed.mjs";

const root = fileURLToPath(new URL("./dist", import.meta.url));
const port = Number(process.env.PORT || 4173);
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const resolved = normalize(join(root, decoded));
  if (!resolved.startsWith(root)) return null;
  return resolved;
}

const server = createServer(async (req, res) => {
  const url = req.url || "/";
  if (url.startsWith("/api/writing")) {
    const payload = await getWritingFeed();
    send(res, payload.ok ? 200 : 503, JSON.stringify(payload), {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=60",
    });
    return;
  }

  const pathOnly = url.split("?")[0];
  const requested = safePath(pathOnly === "/" ? "/index.html" : pathOnly);
  if (!requested || !existsSync(requested) || !statSync(requested).isFile()) {
    send(res, 404, "Not found");
    return;
  }
  const filePath = requested;

  res.writeHead(200, { "Content-Type": types[extname(filePath)] || "application/octet-stream" });
  createReadStream(filePath).pipe(res);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Portfolio listening on http://127.0.0.1:${port}`);
});
