import { quotes } from "./quotes";
import { game, projects, repos, settings } from "./site";
import type { SiteContent } from "./types";

export const siteContent: SiteContent = {
  settings,
  repos,
  projects,
  quotes,
  game,
};

export type { SiteContent, SiteSettings, GithubRepo, GameInfo } from "./types";
export type { PhilosophicalQuote } from "./quotes";
