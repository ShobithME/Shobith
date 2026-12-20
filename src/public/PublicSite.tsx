import { useState } from "react";
import { siteContent } from "../../content";
import LegoText from "../components/LegoText";
import QuoteRotator from "../components/QuoteRotator";
import SamuraiDuel from "../components/SamuraiDuel";
import { useTheme } from "../hooks/useTheme";

const NAV = [
  ["Work", "work"],
  ["Projects", "projects"],
  ["About", "about"],
] as const;

export default function PublicSite() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const { settings, repos, projects, quotes } = siteContent;

  return (
    <div className="site">
      <div className="grain" aria-hidden="true" />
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

      <section className="section work" id="work">
        <div className="section-head">
          <p className="kicker">01 / Work</p>
          <LegoText as="h2" text="The portfolio" />
          <p>Two public projects, one GitHub home. Open a repo, or jump to the live build.</p>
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
                  <a className="solid-btn" href={repo.repoUrl} target="_blank" rel="noreferrer">
                    View repository
                  </a>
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

      <section className="section projects" id="projects">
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
                <p className="project-links">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    {project.repoUrl}
                  </a>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      {project.liveUrl}
                    </a>
                  )}
                </p>
                <div className="card-actions">
                  <a className="solid-btn" href={project.repoUrl} target="_blank" rel="noreferrer">
                    View repository
                  </a>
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

      <section className="section about" id="about">
        <div className="about-grid">
          <div>
            <p className="kicker">03 / About</p>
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
