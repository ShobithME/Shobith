import { quotes } from "./quotes";
import { projects, repos, settings } from "./site";
import type { SiteContent } from "./types";

export const siteContent: SiteContent = {
  settings,
  repos,
  projects,
  quotes,
};

export type { SiteContent, SiteSettings, GithubRepo } from "./types";
export type { PhilosophicalQuote } from "./quotes";
