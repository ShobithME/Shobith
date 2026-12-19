import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { siteContent } from "../../content";
import { useTheme } from "../hooks/useTheme";
import { getAudioElement, setVolume, startPlayback, stopPlayback } from "../lib/audio";
import type { Photo, SiteContent, Story, Track, VideoProject } from "../types";

const NAV = [
  ["Photography", "photography"],
  ["Music", "music"],
  ["Video", "video"],
  ["Stories", "stories"],
  ["GitHub", "github"],
  ["About", "about"],
  ["Contact", "contact"],
] as const;

export default function PublicSite() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const content = siteContent;
  const { settings } = content;

  return (
    <div className="site">
      <header className="nav">
        <a className="brand" href="#top">
          <span className="brand-mark" />
          {settings.name}
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {NAV.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="ghost-btn" onClick={toggle} type="button">
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <button className="ghost-btn menu-btn" onClick={() => setMenuOpen((v) => !v)} type="button">
            Menu
          </button>
        </div>
      </header>

      <Hero settings={settings} />
      <Photography photos={content.photos} />
      <Music tracks={content.tracks} />
      <Video projects={content.videos} />
      <Stories stories={content.stories} />
      <Github settings={settings} repos={content.repos} />
      <About settings={settings} />
      <Contact settings={settings} />
      <footer className="footer">
        <p>
          {settings.name} · Photography, music, post-production, and stories
        </p>
      </footer>
    </div>
  );
}

function Hero({ settings }: { settings: SiteContent["settings"] }) {
  return (
    <section className="hero" id="top">
      <div className="hero-media" style={{ backgroundImage: "url(/media/hero-night.jpg)" }} />
      <div className="hero-glow" />
      <div className="hero-copy">
        <p className="kicker">{settings.heroKicker}</p>
        <h1>{settings.name}</h1>
        <p className="hero-tagline">{settings.heroTagline}</p>
        <p className="hero-intro">{settings.heroIntro}</p>
        <div className="hero-pills">
          {["Photography", "Music", "Video Post-Production", "Story Writing"].map((item) => (
            <a key={item} href={`#${item === "Video Post-Production" ? "video" : item === "Story Writing" ? "stories" : item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Photography({ photos }: { photos: Photo[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(photos.map((photo) => photo.category)))],
    [photos],
  );
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<Photo | null>(null);
  const visible = filter === "All" ? photos : photos.filter((photo) => photo.category === filter);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="section" id="photography">
      <SectionHead
        kicker="01  Photography"
        title="Frames that keep their weather"
        copy="A curated gallery of landscapes, portraits, streets, and night work. Filter by category, then open any frame."
      />
      <div className="filters">
        {categories.map((category) => (
          <button
            key={category}
            className={filter === category ? "chip active" : "chip"}
            onClick={() => setFilter(category)}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>
      <div className="gallery">
        {visible.map((photo) => (
          <button key={photo.id} className="gallery-card" onClick={() => setActive(photo)} type="button">
            <img src={photo.src} alt={photo.title} loading="lazy" />
            <span>
              <strong>{photo.title}</strong>
              <em>{photo.category}</em>
            </span>
          </button>
        ))}
      </div>
      {active && (
        <div className="lightbox" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <img src={active.src} alt={active.title} />
            <div>
              <p className="kicker">{active.category}</p>
              <h3>{active.title}</h3>
              <p>{active.caption}</p>
              <button className="solid-btn" onClick={() => setActive(null)} type="button">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Music({ tracks }: { tracks: Track[] }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVol] = useState(0.8);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const track = tracks[current];

  useEffect(() => {
    setVolume(volume);
  }, [volume]);

  useEffect(() => {
    let frame = 0;
    const draw = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const { width, height } = canvas;
          ctx.clearRect(0, 0, width, height);
          const bars = 48;
          for (let i = 0; i < bars; i += 1) {
            const t = Date.now() / 280;
            const amp = playing ? 0.25 + Math.abs(Math.sin(t + i * 0.35)) * 0.7 : 0.12;
            const h = amp * height * 0.8;
            ctx.fillStyle = i % 3 === 0 ? "#c4b5fd" : "#8b5cf6";
            ctx.fillRect((i * width) / bars + 2, (height - h) / 2, width / bars - 4, h);
          }
        }
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  useEffect(() => {
    if (!playing || !track) return;
    const started = Date.now();
    const timer = window.setInterval(() => {
      if (track.src) {
        const el = getAudioElement();
        if (el && el.duration) setProgress(el.currentTime / el.duration);
      } else {
        const next = (Date.now() - started) / (track.duration * 1000);
        if (next >= 1) {
          setPlaying(false);
          setProgress(0);
          stopPlayback();
        } else {
          setProgress(next);
        }
      }
    }, 120);
    return () => window.clearInterval(timer);
  }, [playing, track]);

  async function playIndex(index: number) {
    const next = tracks[index];
    if (!next) return;
    setCurrent(index);
    setProgress(0);
    await startPlayback({
      src: next.src || undefined,
      synthKey: next.synthKey,
      onEnded: () => {
        setPlaying(false);
        setProgress(0);
      },
    });
    setPlaying(true);
  }

  async function togglePlay() {
    if (!track) return;
    if (playing) {
      stopPlayback();
      setPlaying(false);
      return;
    }
    await playIndex(current);
  }

  if (!track) {
    return (
      <section className="section" id="music">
        <SectionHead kicker="02  Music" title="Compositions" copy="Tracks will appear here." />
      </section>
    );
  }

  return (
    <section className="section" id="music">
      <SectionHead
        kicker="02  Music"
        title="Scores for rooms that remember"
        copy="Featured pieces with a live player. Preview tones are generated in the browser, and uploaded audio plays when a track file is attached."
      />
      <div className="player">
        <img src={track.cover} alt="" />
        <div className="player-body">
          <p className="kicker">{track.mood}</p>
          <h3>{track.title}</h3>
          <p>{track.notes}</p>
          <canvas ref={canvasRef} width={640} height={88} className="waveform" />
          <div className="player-controls">
            <button className="ghost-btn" onClick={() => playIndex((current - 1 + tracks.length) % tracks.length)} type="button">
              Prev
            </button>
            <button className="solid-btn" onClick={togglePlay} type="button">
              {playing ? "Pause" : "Play"}
            </button>
            <button className="ghost-btn" onClick={() => playIndex((current + 1) % tracks.length)} type="button">
              Next
            </button>
            <label>
              Volume
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(event) => setVol(Number(event.target.value))}
              />
            </label>
          </div>
          <div className="progress">
            <span style={{ width: `${Math.min(progress, 1) * 100}%` }} />
          </div>
        </div>
      </div>
      <div className="track-list">
        {tracks.map((item, index) => (
          <button
            key={item.id}
            className={index === current ? "track active" : "track"}
            onClick={() => playIndex(index)}
            type="button"
          >
            <strong>{item.title}</strong>
            <span>{item.mood}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Video({ projects }: { projects: VideoProject[] }) {
  const featured = projects[0];
  const [split, setSplit] = useState(52);
  const [active, setActive] = useState(featured);
  const compareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActive(projects[0]);
  }, [projects]);

  if (!featured || !active) {
    return (
      <section className="section" id="video">
        <SectionHead kicker="03  Video Post-Production" title="Cuts, grades, and motion" copy="Projects will appear here." />
      </section>
    );
  }

  return (
    <section className="section" id="video">
      <SectionHead
        kicker="03  Video Post-Production"
        title="Editing, colour, and motion"
        copy="A finishing reel, an interactive before-and-after grade, and project cards for the work behind the frame."
      />
      <div className="reel">
        <video controls poster={featured.poster} src={featured.videoUrl || undefined}>
          Your browser does not support embedded video.
        </video>
      </div>
      <div className="compare" ref={compareRef}>
        <div className="compare-stage">
          <img src={active.afterSrc} alt={`${active.title} after grade`} />
          <img
            className="compare-before-full"
            src={active.beforeSrc}
            alt={`${active.title} before grade`}
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          />
          <input
            className="compare-slider"
            type="range"
            min={2}
            max={98}
            value={split}
            onChange={(event) => setSplit(Number(event.target.value))}
            aria-label="Before and after colour grade"
          />
          <span className="compare-label left">Before</span>
          <span className="compare-label right">After</span>
        </div>
      </div>
      <div className="card-grid">
        {projects.map((project) => (
          <article key={project.id} className={project.id === active.id ? "info-card active" : "info-card"}>
            <img src={project.poster || project.afterSrc} alt="" />
            <p className="kicker">{project.role}</p>
            <h3>{project.title}</h3>
            <p>{project.notes}</p>
            <button
              className="ghost-btn"
              onClick={() => {
                setActive(project);
                compareRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              type="button"
            >
              Compare grade
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function Stories({ stories }: { stories: Story[] }) {
  const [open, setOpen] = useState<Story | null>(null);

  return (
    <section className="section" id="stories">
      <SectionHead
        kicker="04  Story Writing"
        title="Pages that stay after the last line"
        copy="Featured stories and essays. Open a piece to read the full sample in a quiet reader."
      />
      <div className="card-grid">
        {stories.map((story) => (
          <article key={story.id} className="info-card story-card">
            <img src={story.cover} alt="" />
            <p className="kicker">{story.kind}</p>
            <h3>{story.title}</h3>
            <p>{story.excerpt}</p>
            <button className="solid-btn" onClick={() => setOpen(story)} type="button">
              Read excerpt
            </button>
          </article>
        ))}
      </div>
      {open && (
        <div className="drawer" onClick={() => setOpen(null)}>
          <article className="drawer-panel" onClick={(event) => event.stopPropagation()}>
            <p className="kicker">{open.kind}</p>
            <h2>{open.title}</h2>
            {open.body.split(/\n\n+/).map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
            <button className="ghost-btn" onClick={() => setOpen(null)} type="button">
              Close reader
            </button>
          </article>
        </div>
      )}
    </section>
  );
}

function Github({
  settings,
  repos,
}: {
  settings: SiteContent["settings"];
  repos: SiteContent["repos"];
}) {
  return (
    <section className="section" id="github">
      <SectionHead
        kicker="05  GitHub"
        title="Tools built beside the creative work"
        copy="Public repositories, including a subtitle QC system shaped by post-production."
      />
      <a className="profile-card" href={settings.githubUrl} target="_blank" rel="noreferrer">
        <img src="/media/github-avatar.png" alt="" />
        <div>
          <p className="kicker">GitHub profile</p>
          <h3>@{settings.githubUsername}</h3>
          <p>{settings.githubUrl}</p>
        </div>
      </a>
      <div className="card-grid two">
        {repos.map((repo) => (
          <article key={repo.id} className="info-card">
            <p className="kicker">{repo.language}</p>
            <h3>{repo.name}</h3>
            <p>{repo.description}</p>
            <div className="card-actions">
              <a className="solid-btn" href={repo.repoUrl} target="_blank" rel="noreferrer">
                View repository
              </a>
              {repo.liveUrl && (
                <a className="ghost-btn" href={repo.liveUrl} target="_blank" rel="noreferrer">
                  Live site
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function About({ settings }: { settings: SiteContent["settings"] }) {
  return (
    <section className="section about" id="about">
      <SectionHead kicker="06  About" title="Four crafts, one attention" copy={settings.aboutBio} />
      <p className="about-connection">{settings.aboutConnection}</p>
      <div className="social-row">
        <a className="social-card" href={settings.githubUrl} target="_blank" rel="noreferrer">
          <span>GitHub</span>
          <strong>@{settings.githubUsername}</strong>
        </a>
        <a className="social-card" href={settings.instagramUrl} target="_blank" rel="noreferrer">
          <span>Instagram</span>
          <strong>@{settings.instagramHandle}</strong>
        </a>
      </div>
    </section>
  );
}

function Contact({ settings }: { settings: SiteContent["settings"] }) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Studio enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(String(data.get("message") || ""));
    window.location.href = `mailto:${settings.contactEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="section" id="contact">
      <SectionHead kicker="07  Contact" title="Write to the studio" copy={settings.contactNote} />
      <form className="contact-form" onSubmit={onSubmit}>
        <label>
          Name
          <input name="name" required placeholder="Your name" />
        </label>
        <label>
          Message
          <textarea name="message" required rows={5} placeholder="A frame, a cue, a cut, or a page…" />
        </label>
        <button className="solid-btn" type="submit">
          Send enquiry
        </button>
        {sent && <p className="fine">Your mail app should open with the note ready to send.</p>}
        <p className="fine">
          Or write directly to <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
        </p>
      </form>
    </section>
  );
}

function SectionHead({ kicker, title, copy }: { kicker: string; title: string; copy: string }) {
  return (
    <div className="section-head">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      <p>{copy}</p>
    </div>
  );
}
