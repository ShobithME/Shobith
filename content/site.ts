import type { GithubRepo, SiteSettings } from "./types";

export const settings: SiteSettings = {
  name: "Shobith",
  heroKicker: "Photographer · Composer · Colourist · Writer",
  heroTagline: "Light, sound, frame, and story — held in the same pair of hands.",
  heroIntro:
    "I make photographs that wait for the right quiet, music that sits under a scene, cuts that find the pulse of a moment, and stories that stay after the last line.",
  aboutBio:
    "I am Shobith. My work lives at the crossing of four crafts: photography, music, video post-production, and story writing. Each one trains the others — a frame teaches timing, a melody teaches pace, a grade teaches mood, and a sentence teaches what to leave out.",
  aboutConnection:
    "A photograph is a still story. A score is the weather inside a scene. An edit is the sentence structure of moving pictures. Writing is how I name what the other three already know. I keep all four close so none of them goes numb.",
  contactEmail: "hello@shobith.studio",
  contactNote:
    "For commissions, collaborations, or a quiet conversation about a frame, a cue, a cut, or a page.",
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
      "Subtitle automation QC system — a TypeScript platform for timed-text quality control in video post-production.",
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
