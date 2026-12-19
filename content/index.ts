import { tracks } from "./music";
import { photos } from "./photos";
import { repos, settings } from "./site";
import { stories } from "./stories";
import type { SiteContent } from "./types";
import { videos } from "./videos";

export const siteContent: SiteContent = {
  settings,
  photos,
  tracks,
  videos,
  stories,
  repos,
};

export type { SiteContent, SiteSettings, Photo, Track, VideoProject, Story, GithubRepo } from "./types";
