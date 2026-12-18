import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { roadmaps } from "@/lib/roadmaps";
import { roadmapUi } from "@/lib/roadmap-i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/roadmaps">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const u = roadmapUi(lang);
  return { title: u.title, description: u.intro };
}

export default async function RoadmapsPage({ params }: PageProps<"/[lang]/roadmaps">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const u = roadmapUi(lang);
  const i = lang === "ar" ? 1 : 0;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const group = (kind: "track" | "language", heading: string) => (
    <section className="mt-12">
      <h2 className="text-xl font-semibold">{heading}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roadmaps
          .filter((r) => r.kind === kind)
          .map((r) => (
            <Link
              key={r.slug}
              href={`/${lang}/roadmaps/${r.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand"
            >
              <h3 className="text-lg font-semibold"><bdi>{r.title[i]}</bdi></h3>
              <p className="mt-2 flex-1 text-sm text-muted">{r.summary[i]}</p>
              <p className="mt-4 text-sm text-muted">
                {u.months(r.months)} · {r.stages.length} {u.stages}
              </p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent">
                {u.open}
                <Arrow size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </span>
            </Link>
          ))}
      </div>
    </section>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">{u.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">{u.intro}</p>
      {group("track", u.careers)}
      {group("language", u.languages)}
      <p className="mt-12 max-w-3xl text-sm text-muted">{u.note}</p>
    </div>
  );
}
