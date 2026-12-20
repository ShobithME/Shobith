import type { GameInfo, GithubRepo, SiteSettings } from "./types";

export const settings: SiteSettings = {
  name: "Shobith",
  displayName: "SHOBITH",
  heroKicker: "Personal portfolio",
  aboutBio:
    "I am Shobith. This site is my portfolio — the work I put out, and the places to find me.",
  aboutConnection:
    "Two public projects sit at the centre of the work: Subsight and aura-inspector. Both are live on the web.",
  roleTitle: "Senior Quality Control Engineer",
  roleCompany: "Deluxe Entertainment",
  roleOverview:
    "Responsible for quality assurance and mastering of premium media content for leading global entertainment studios. Experienced in Linear QC, Package QC, Mastering QC, HDR, SDR, Dolby Vision, 5.1 audio, metadata, subtitle validation and technical compliance. Focused on delivering broadcast ready content while exploring workflow automation and AI driven quality inspection solutions.",
  githubUsername: "ShobithME",
  githubUrl: "https://github.com/ShobithME",
  instagramHandle: "shobith_lark",
  instagramUrl: "https://instagram.com/shobith_lark",
  linkedinUrl:
    "https://www.linkedin.com/in/shobith-m-e-996338246?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  linkedinLabel: "shobith M E",
};

export const repos: GithubRepo[] = [
  {
    id: "repo-subsight",
    name: "Subsight",
    description:
      "A TypeScript subtitle and caption quality-control platform. Upload a timed-text file, run the QC suite, and review the result in one place.",
    language: "TypeScript",
    repoUrl: "",
    liveUrl: "https://subsight-qc.vercel.app",
  },
  {
    id: "repo-aura-inspector",
    name: "aura-inspector",
    description:
      "A TypeScript web experience that runs entirely in the browser, with a live deployment on Vercel.",
    language: "TypeScript",
    repoUrl: "",
    liveUrl: "https://aura-inspector.vercel.app",
  },
];

export const game: GameInfo = {
  title: "Chai Shop",
  tagline: "Your dream job to leave corporate.",
  description:
    "A 2D browser game playable on mobile and PC. Serve chai, keep the stall moving, and play it here or open it in a new tab.",
  playUrl: "https://chai-shop-aura.vercel.app",
};

export const projects: GithubRepo[] = [
  {
    id: "project-subsight",
    name: "Subsight",
    description: "Subtitle automation QC SYSTEM",
    language: "TypeScript",
    repoUrl: "",
    liveUrl: "https://subsight-qc.vercel.app",
  },
  {
    id: "project-aura-inspector",
    name: "aura-inspector",
    description: "",
    language: "TypeScript",
    repoUrl: "",
    liveUrl: "https://aura-inspector.vercel.app",
  },
];
