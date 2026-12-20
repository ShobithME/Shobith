import type { GithubRepo, SiteSettings } from "./types";

export const settings: SiteSettings = {
  name: "Shobith",
  displayName: "SHOBITH",
  heroKicker: "Personal portfolio",
  aboutBio:
    "I am Shobith. This site is my portfolio — the work I put out, the repos behind it, and the places to find me.",
  aboutConnection:
    "Two public projects sit at the centre of the work: Subsight and aura-inspector. Both live on GitHub, and aura-inspector is also live on the web.",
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

export const projects: GithubRepo[] = [
  {
    id: "project-subsight",
    name: "Subsight",
    description: "Subtitle automation QC SYSTEM",
    language: "TypeScript",
    repoUrl: "https://github.com/ShobithME/Subsight",
    liveUrl: "",
  },
  {
    id: "project-aura-inspector",
    name: "aura-inspector",
    description: "",
    language: "TypeScript",
    repoUrl: "https://github.com/ShobithME/aura-inspector",
    liveUrl: "https://aura-inspector.vercel.app",
  },
];
