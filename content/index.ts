import { repos, settings } from "./site";
import type { SiteContent } from "./types";

export const siteContent: SiteContent = {
  settings,
  repos,
};

export type { SiteContent, SiteSettings, GithubRepo } from "./types";
