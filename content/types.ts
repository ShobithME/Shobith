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
  heroKicker: string;
  heroTagline: string;
  heroIntro: string;
  aboutBio: string;
  aboutConnection: string;
  githubUsername: string;
  githubUrl: string;
  instagramHandle: string;
  instagramUrl: string;
};

export type SiteContent = {
  settings: SiteSettings;
  repos: GithubRepo[];
};
