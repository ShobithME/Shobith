import type { VideoProject } from "./types";

export const videos: VideoProject[] = [
  {
    id: "video-night-grade",
    title: "Night Exterior Grade",
    role: "Colour grading",
    notes:
      "Lifted the night from a flat capture into a violet-black palette, protecting skin and neon without crushing the shadows.",
    videoUrl: "/media/reel-sample.mp4",
    poster: "/media/grade-night-after.jpg",
    beforeSrc: "/media/grade-night-before.jpg",
    afterSrc: "/media/grade-night-after.jpg",
  },
  {
    id: "video-set-cut",
    title: "Set Piece Assembly",
    role: "Editing",
    notes:
      "A short assembly that finds the cut on breath and movement, then holds the last frame a beat longer than expected.",
    videoUrl: "/media/reel-sample.mp4",
    poster: "/media/grade-set-after.jpg",
    beforeSrc: "/media/grade-set-before.jpg",
    afterSrc: "/media/grade-set-after.jpg",
  },
  {
    id: "video-street-motion",
    title: "Street Motion Pass",
    role: "Motion & finish",
    notes:
      "A finishing pass for pace: contrast, grain, and a cooler highlight roll-off so the street feels like dusk rather than noon.",
    videoUrl: "/media/reel-sample.mp4",
    poster: "/media/grade-street-after.jpg",
    beforeSrc: "/media/grade-street-before.jpg",
    afterSrc: "/media/grade-street-after.jpg",
  },
];
