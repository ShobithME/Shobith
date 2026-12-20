import { getWritingFeed } from "../server/writing-feed.mjs";

export default async function handler(_req, res) {
  const payload = await getWritingFeed();
  res.statusCode = payload.ok ? 200 : 503;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=60");
  res.end(JSON.stringify(payload));
}
