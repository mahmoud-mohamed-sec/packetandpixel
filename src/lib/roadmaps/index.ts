import { ai } from "./ai";
import { android } from "./android";
import { cybersecurity } from "./cyber";
import { cpp, javascript, kotlin, python } from "./languages";
import { networking } from "./networking";
import type { Roadmap } from "./types";
import { web } from "./web";

export * from "./types";

export const roadmaps: readonly Roadmap[] = [
  cybersecurity,
  networking,
  web,
  android,
  ai,
  python,
  javascript,
  kotlin,
  cpp,
];

export const getRoadmap = (slug: string) => roadmaps.find((r) => r.slug === slug);
