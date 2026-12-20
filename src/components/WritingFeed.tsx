import { useEffect, useState } from "react";

type WritingPost = {
  title: string;
  url: string;
  publishedAt: string;
  subtitle: string;
  excerpt: string;
};

type WritingResponse = {
  ok: boolean;
  publication: {
    title: string;
    description: string;
    url: string;
  };
  postCount: number;
  posts: WritingPost[];
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function WritingFeed() {
  const [data, setData] = useState<WritingResponse | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = () => {
      fetch("/api/writing")
        .then(async (response) => {
          const payload = (await response.json()) as WritingResponse;
          if (!response.ok || !payload.ok) throw new Error("Feed unavailable");
          if (!cancelled) {
            setData(payload);
            setFailed(false);
          }
        })
        .catch(() => {
          if (!cancelled) setFailed(true);
        });
    };

    load();
    const timer = window.setInterval(load, 5 * 60 * 1000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  const publicationUrl = data?.publication.url || "https://diarioduet.substack.com";
  const publicationTitle = data?.publication.title || "diario duet";
  const publicationDescription =
    data?.publication.description ||
    "A quiet corner of the internet where two hearts document the days they'll one day miss. One memory at a time.";

  return (
    <div className="writing-feed">
      <div className="writing-intro">
        <p>{publicationDescription}</p>
        <a className="ghost-btn" href={publicationUrl} target="_blank" rel="noreferrer">
          Read {publicationTitle} on Substack
        </a>
        {typeof data?.postCount === "number" && (
          <p className="writing-count">total posts {data.postCount}</p>
        )}
      </div>

      {!data && !failed && <p className="writing-status">Loading the latest posts…</p>}

      {failed && !data && (
        <p className="writing-status">
          The latest posts could not be loaded just now.{" "}
          <a href={publicationUrl} target="_blank" rel="noreferrer">
            Open diario duet on Substack
          </a>
          .
        </p>
      )}

      {data && data.posts.length === 0 && (
        <p className="writing-status">
          No posts are in the feed yet.{" "}
          <a href={publicationUrl} target="_blank" rel="noreferrer">
            Open diario duet on Substack
          </a>
          .
        </p>
      )}

      {data && data.posts.length > 0 && (
        <div className="writing-list">
          {data.posts.map((post) => (
            <article key={post.url} className="writing-card">
              <p className="kicker">{formatDate(post.publishedAt)}</p>
              <h3>
                <a href={post.url} target="_blank" rel="noreferrer">
                  {post.title}
                </a>
              </h3>
              {post.subtitle && <p className="writing-subtitle">{post.subtitle}</p>}
              {post.excerpt && <p>{post.excerpt}</p>}
              <a className="solid-btn" href={post.url} target="_blank" rel="noreferrer">
                Read on Substack
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
