const FEED_URL = "https://diarioduet.substack.com/feed";
const PUBLICATION_URL = "https://diarioduet.substack.com";
const CACHE_MS = 5 * 60 * 1000;
const EXCERPT_LENGTH = 220;
const MAX_POSTS = 2;

let cache = null;

function decode(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function tag(block, name) {
  const match = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  return match ? decode(match[1]) : "";
}

function plainText(html) {
  const withBreaks = html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|div|h[1-6]|li|blockquote|section|article)>/gi, ". ")
    .replace(/<[^>]+>/g, " ");
  return decode(withBreaks)
    .replace(/\s+/g, " ")
    .replace(/\s+\./g, ".")
    .replace(/\.{2,}/g, ".")
    .replace(/^\.\s*/, "")
    .trim();
}

function excerptFrom(item) {
  const subtitle = tag(item, "description");
  const body = plainText(tag(item, "content:encoded"));
  const source = body || subtitle;
  if (!source) return "";
  if (source.length <= EXCERPT_LENGTH) return source;
  const sliced = source.slice(0, EXCERPT_LENGTH);
  const cut = sliced.lastIndexOf(" ");
  return `${(cut > 80 ? sliced.slice(0, cut) : sliced).trim()}…`;
}

function publishedTime(value) {
  const time = Date.parse(value);
  return Number.isNaN(time) ? 0 : time;
}

export function parseFeed(xml) {
  const channel = xml.match(/<channel>([\s\S]*?)<\/channel>/i)?.[1] ?? xml;
  const items = [...channel.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map((match) => match[1]);
  const posts = items
    .map((item) => ({
      title: tag(item, "title"),
      url: tag(item, "link"),
      publishedAt: tag(item, "pubDate"),
      subtitle: tag(item, "description"),
      excerpt: excerptFrom(item),
    }))
    .filter((post) => post.title && post.url)
    .sort((a, b) => publishedTime(b.publishedAt) - publishedTime(a.publishedAt));
  return {
    title: tag(channel, "title"),
    description: tag(channel, "description"),
    postCount: posts.length,
    posts: posts.slice(0, MAX_POSTS),
  };
}

export async function getWritingFeed() {
  const now = Date.now();
  if (cache && now - cache.fetchedAt < CACHE_MS) {
    return { ...cache.payload, cached: true };
  }

  try {
    const response = await fetch(FEED_URL, {
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
        "User-Agent": "ShobithPortfolio/1.0",
      },
    });
    if (!response.ok) {
      throw new Error(`Feed request failed with ${response.status}`);
    }
    const xml = await response.text();
    const parsed = parseFeed(xml);
    const payload = {
      ok: true,
      fetchedAt: new Date(now).toISOString(),
      cacheSeconds: CACHE_MS / 1000,
      publication: {
        title: parsed.title || "diario duet",
        description:
          parsed.description ||
          "A quiet corner of the internet where two hearts document the days they'll one day miss. One memory at a time.",
        url: PUBLICATION_URL,
      },
      postCount: parsed.postCount,
      posts: parsed.posts,
    };
    cache = { fetchedAt: now, payload };
    return { ...payload, cached: false };
  } catch (error) {
    if (cache) {
      return { ...cache.payload, cached: true, stale: true };
    }
    return {
      ok: false,
      fetchedAt: new Date(now).toISOString(),
      cacheSeconds: CACHE_MS / 1000,
      publication: {
        title: "diario duet",
        description:
          "A quiet corner of the internet where two hearts document the days they'll one day miss. One memory at a time.",
        url: PUBLICATION_URL,
      },
      postCount: 0,
      posts: [],
      error: error instanceof Error ? error.message : "Feed unavailable",
    };
  }
}
