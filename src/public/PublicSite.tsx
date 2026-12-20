import { useEffect, useRef, useState, type MouseEvent } from "react";
import { siteContent } from "../../content";
import LegoText from "../components/LegoText";
import QuoteRotator from "../components/QuoteRotator";
import SamuraiDuel from "../components/SamuraiDuel";
import TabWipe, { type TabWipeHandle } from "../components/TabWipe";
import WritingFeed from "../components/WritingFeed";
import { useTheme } from "../hooks/useTheme";

const NAV = [
  ["Work", "work"],
  ["Projects", "projects"],
  ["Game", "game"],
  ["Writing", "writing"],
  ["About", "about"],
] as const;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function PublicSite() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [rising, setRising] = useState<string | null>(null);
  const [touchPlay, setTouchPlay] = useState(false);
  const [gameActive, setGameActive] = useState(false);
  const wipeRef = useRef<TabWipeHandle>(null);
  const switching = useRef(false);
  const { settings, repos, projects, quotes, game } = siteContent;

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (NAV.some(([, id]) => id === hash)) setActiveTab(hash);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse)");
    const update = () => {
      setTouchPlay(media.matches);
      if (!media.matches) setGameActive(false);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!rising) return;
    const timer = window.setTimeout(() => setRising(null), 900);
    return () => window.clearTimeout(timer);
  }, [rising]);

  function landOn(id: string, rise: boolean) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "instant", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
    if (rise) setRising(id);
  }

  function openTab(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    if (switching.current) return;
    setMenuOpen(false);
    setActiveTab(id);
    if (prefersReducedMotion() || !wipeRef.current) {
      landOn(id, false);
      return;
    }
    switching.current = true;
    const done = () => {
      switching.current = false;
    };
    if (typeof document.startViewTransition === "function") {
      document.startViewTransition(() => landOn(id, false)).finished.finally(done);
      return;
    }
    landOn(id, false);
    done();
  }

  function sectionClass(base: string, id: string) {
    return rising === id ? `${base} is-rising` : base;
  }

  return (
    <div className="site">
      <div className="grain" aria-hidden="true" />
      <TabWipe ref={wipeRef} />
      <header className="nav">
        <a className="brand" href="#top">
          <span className="brand-mark" />
          {settings.name}
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {NAV.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeTab === id ? "active" : undefined}
              aria-current={activeTab === id ? "page" : undefined}
              onClick={(event) => openTab(event, id)}
            >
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

      <section className="hero" id="top">
        <div className="hero-orb hero-orb-a" />
        <div className="hero-orb hero-orb-b" />
        <p className="kicker">{settings.heroKicker}</p>
        <LegoText as="h1" text={settings.displayName} trigger="load" />
        <QuoteRotator quotes={quotes} />
        <a className="role-card" href={settings.linkedinUrl} target="_blank" rel="noreferrer">
          <p className="kicker">Now</p>
          <h2>{settings.roleTitle}</h2>
          <p className="role-company">{settings.roleCompany} · LinkedIn</p>
          <p className="role-overview">{settings.roleOverview}</p>
        </a>
        <SamuraiDuel />
        <div className="hero-actions">
          <a className="solid-btn" href="#work">
            See the work
          </a>
          <a className="ghost-btn" href={settings.githubUrl} target="_blank" rel="noreferrer">
            @{settings.githubUsername}
          </a>
        </div>
        <div className="sticker sticker-a">PORTFOLIO</div>
        <div className="sticker sticker-b">@{settings.instagramHandle}</div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 8 }).map((_, index) => (
            <span key={index}>SHOBITH · PORTFOLIO · SUBSIGHT · AURA-INSPECTOR · </span>
          ))}
        </div>
      </div>

      <section className={sectionClass("section work", "work")} id="work">
        <div className="section-head">
          <p className="kicker">01 / Work</p>
          <LegoText as="h2" text="The portfolio" />
          <p>Two public projects. Open the live sites.</p>
        </div>
        <a className="profile-banner" href={settings.githubUrl} target="_blank" rel="noreferrer">
          <img src="/media/github-avatar.png" alt="" />
          <div>
            <p className="kicker">GitHub</p>
            <h3>@{settings.githubUsername}</h3>
            <p>{settings.githubUrl}</p>
          </div>
          <span className="banner-arrow">↗</span>
        </a>
        <div className="project-stack">
          {repos.map((repo, index) => (
            <article key={repo.id} className={index % 2 === 1 ? "project-card tilt-right" : "project-card tilt-left"}>
              <div className="project-index">0{index + 1}</div>
              <div>
                <p className="kicker">{repo.language}</p>
                <LegoText as="h3" text={repo.name} />
                <p>{repo.description}</p>
                <div className="card-actions">
                  {repo.liveUrl && (
                    <a className="ghost-btn" href={repo.liveUrl} target="_blank" rel="noreferrer">
                      Live site
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={sectionClass("section projects", "projects")} id="projects">
        <div className="section-head">
          <p className="kicker">02 / Projects</p>
          <LegoText as="h2" text="Projects" />
        </div>
        <div className="project-stack">
          {projects.map((project, index) => (
            <article key={project.id} className={index % 2 === 1 ? "project-card tilt-right" : "project-card tilt-left"}>
              <div className="project-index">0{index + 1}</div>
              <div>
                <p className="kicker">{project.language}</p>
                <LegoText as="h3" text={project.name} />
                {project.description && <p>{project.description}</p>}
                {project.liveUrl && (
                  <p className="project-links">
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      {project.liveUrl}
                    </a>
                  </p>
                )}
                <div className="card-actions">
                  {project.liveUrl && (
                    <a className="ghost-btn" href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live site
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={sectionClass("section game", "game")} id="game">
        <div className="section-head">
          <p className="kicker">03 / Game</p>
          <LegoText as="h2" text={game.title} />
          <p className="game-tagline">{game.tagline}</p>
          <p>{game.description}</p>
        </div>
        <div className="game-panel">
          <div className="card-actions">
            <a className="solid-btn" href={game.playUrl} target="_blank" rel="noreferrer">
              Play Chai Shop
            </a>
          </div>
          <p className="game-fallback">
            Play in the frame below with touch on mobile, or mouse and keyboard on PC. If the game
            does not load, use Play Chai Shop to open{" "}
            <a href={game.playUrl} target="_blank" rel="noreferrer">
              {game.playUrl}
            </a>
            .
          </p>
          {touchPlay && gameActive && (
            <button className="ghost-btn game-scroll-btn" type="button" onClick={() => setGameActive(false)}>
              Done playing — scroll the page
            </button>
          )}
          <div className={touchPlay && !gameActive ? "game-frame-wrap is-scrollable" : "game-frame-wrap"}>
            <iframe
              className="game-frame"
              src={game.playUrl}
              title="Chai Shop game"
              allow="autoplay; fullscreen; gamepad"
              allowFullScreen
            />
            {touchPlay && !gameActive && (
              <button className="game-play-gate" type="button" onClick={() => setGameActive(true)}>
                <span>Tap to play</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <section className={sectionClass("section writing", "writing")} id="writing">
        <div className="section-head">
          <p className="kicker">04 / Writing</p>
          <LegoText as="h2" text="Writing" />
        </div>
        <WritingFeed />
      </section>

      <section className={sectionClass("section about", "about")} id="about">
        <div className="about-grid">
          <div>
            <p className="kicker">05 / About</p>
            <LegoText as="h2" text="One portfolio, one name." />
            <p className="about-bio">{settings.aboutBio}</p>
            <p className="about-connection">{settings.aboutConnection}</p>
          </div>
          <div className="social-stack">
            <a className="social-card github" href={settings.githubUrl} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <strong>@{settings.githubUsername}</strong>
            </a>
            <a className="social-card instagram" href={settings.instagramUrl} target="_blank" rel="noreferrer">
              <span>Instagram</span>
              <strong>@{settings.instagramHandle}</strong>
            </a>
            <a className="social-card linkedin" href={settings.linkedinUrl} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <strong>{settings.linkedinLabel}</strong>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>{settings.name} · Portfolio</p>
        <a href="#top">Back to top</a>
      </footer>
    </div>
  );
}
