/** A bilingual string: [English, Arabic]. */
export type L = readonly [string, string];
/** A free resource: [title, url]. */
export type Res = readonly [string, string];

export type StageId = "zero" | "foundation" | "intermediate" | "advanced" | "pro";

export type Stage = {
  id: StageId;
  goal: L;
  skills: readonly L[];
  projects: readonly L[];
  /** Certifications are named by the provider, so they are not translated. */
  certs: readonly string[];
  resources: readonly Res[];
};

export type Roadmap = {
  slug: string;
  kind: "track" | "language";
  /** Course track (see courses.track) whose courses are shown at the bottom of the page, if any. */
  courseTrack?: "fundamentals" | "offensive" | "defensive" | "networking" | "web" | "ai" | "programming" | "android" | "design";
  title: L;
  summary: L;
  /** Who this path suits. */
  audience: L;
  /** Approximate time from zero to job-ready at about 8-10 hours a week. */
  months: number;
  sources: readonly Res[];
  stages: readonly Stage[];
};

export const REVIEWED = "2026-12";

export const stageTitle: Record<StageId, L> = {
  zero: ["Starting from zero", "البداية من الصفر"],
  foundation: ["Foundations", "الأساسيات"],
  intermediate: ["Intermediate", "المستوى المتوسط"],
  advanced: ["Advanced", "المستوى المتقدم"],
  pro: ["Professional", "الاحتراف"],
};
