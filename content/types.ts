export type Photo = {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
};

export type Track = {
  id: string;
  title: string;
  mood: string;
  notes: string;
  src: string;
  cover: string;
  duration: number;
  synthKey: string;
};

export type VideoProject = {
  id: string;
  title: string;
  role: string;
  notes: string;
  videoUrl: string;
  poster: string;
  beforeSrc: string;
  afterSrc: string;
};

export type Story = {
  id: string;
  title: string;
  kind: string;
  excerpt: string;
  body: string;
  cover: string;
};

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
  contactEmail: string;
  contactNote: string;
  githubUsername: string;
  githubUrl: string;
  instagramHandle: string;
  instagramUrl: string;
};

export type SiteContent = {
  settings: SiteSettings;
  photos: Photo[];
  tracks: Track[];
  videos: VideoProject[];
  stories: Story[];
  repos: GithubRepo[];
};
