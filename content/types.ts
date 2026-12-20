import type { PhilosophicalQuote } from "./quotes";

export type GithubRepo = {
  id: string;
  name: string;
  description: string;
  language: string;
  repoUrl: string;
  liveUrl: string;
};

export type SiteSettings = {
  name: string;
  displayName: string;
  heroKicker: string;
  aboutBio: string;
  aboutConnection: string;
  roleTitle: string;
  roleCompany: string;
  roleOverview: string;
  githubUsername: string;
  githubUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  linkedinUrl: string;
  linkedinLabel: string;
};

export type GameInfo = {
  title: string;
  tagline: string;
  description: string;
  playUrl: string;
};

export type SiteContent = {
  settings: SiteSettings;
  repos: GithubRepo[];
  projects: GithubRepo[];
  quotes: PhilosophicalQuote[];
  game: GameInfo;
};
