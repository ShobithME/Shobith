import type { GithubRepo, SiteSettings } from "./types";

export const settings: SiteSettings = {
  name: "Shobith",
  heroKicker: "Personal portfolio",
  heroTagline: "Selected work, shipped in public.",
  heroIntro:
    "This is Shobith’s portfolio: a tight set of projects and the GitHub trail behind them.",
  aboutBio:
    "I am Shobith. This site is my portfolio — the work I put out, the repos behind it, and the places to find me.",
  aboutConnection:
    "Two public projects sit at the centre of the work: Subsight and aura-inspector. Both live on GitHub, and aura-inspector is also live on the web.",
  githubUsername: "ShobithME",
  githubUrl: "https://github.com/ShobithME",
  instagramHandle: "shobith_lark",
  instagramUrl: "https://instagram.com/shobith_lark",
};

export const repos: GithubRepo[] = [
  {
    id: "repo-subsight",
    name: "Subsight",
    description:
      "A TypeScript subtitle and caption quality-control platform. Upload a timed-text file, run the QC suite, and review the result in one place.",
    language: "TypeScript",
    repoUrl: "https://github.com/ShobithME/Subsight",
    liveUrl: "",
  },
  {
    id: "repo-aura-inspector",
    name: "aura-inspector",
    description:
      "A TypeScript web experience that runs entirely in the browser, with a live deployment on Vercel.",
    language: "TypeScript",
    repoUrl: "https://github.com/ShobithME/aura-inspector",
    liveUrl: "https://aura-inspector.vercel.app",
  },
];
