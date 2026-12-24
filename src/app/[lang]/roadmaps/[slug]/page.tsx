import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/course-card";
import { listPublishedCourses } from "@/lib/courses";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { REVIEWED, getRoadmap, roadmaps, stageTitle } from "@/lib/roadmaps";
import { roadmapUi } from "@/lib/roadmap-i18n";

export function generateStaticParams() {
  return roadmaps.flatMap((r) => ["ar", "en"].map((lang) => ({ lang, slug: r.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/roadmaps/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const r = getRoadmap(slug);
  if (!hasLocale(lang) || !r) return {};
  const i = lang === "ar" ? 1 : 0;
  return { title: `${r.title[i]} - ${roadmapUi(lang).title}`, description: r.summary[i] };
}

export default async function RoadmapPage({ params }: PageProps<"/[lang]/roadmaps/[slug]">) {
  const { lang, slug } = await params;
  const r = getRoadmap(slug);
  if (!hasLocale(lang) || !r) notFound();
  const u = roadmapUi(lang);
  const t = getDictionary(lang);
  const i = lang === "ar" ? 1 : 0;
  const Back = lang === "ar" ? ArrowRight : ArrowLeft;
  const courses = r.courseTrack ? await listPublishedCourses({ track: r.courseTrack, limit: 3 }) : [];

  const list = (items: readonly (readonly [string, string])[]) => (
    <ul className="mt-2 list-disc space-y-1.5 ps-5 marker:text-brand">
      {items.map((s) => (
        <li key={s[0]}>{s[i]}</li>
      ))}
    </ul>
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <Link href={`/${lang}/roadmaps`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-text">
        <Back size={16} aria-hidden />
        {u.back}
      </Link>
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl"><bdi>{r.title[i]}</bdi></h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">{r.summary[i]}</p>

      <dl className="mt-6 grid gap-4 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-muted">{u.audience}</dt>
          <dd className="mt-1">{r.audience[i]}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">{u.duration}</dt>
          <dd className="mt-1">
            {u.months(r.months)} <span className="text-muted">({u.pace})</span>
          </dd>
        </div>
      </dl>

      <nav aria-label={u.jump} className="mt-8 flex flex-wrap gap-2">
        {r.stages.map((s, n) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="btn-press rounded-full border border-line px-4 py-1.5 text-sm hover:border-brand hover:bg-surface-2"
          >
            {n + 1}. {stageTitle[s.id][i]}
          </a>
        ))}
      </nav>

      <ol className="timeline mt-10 space-y-8">
        {r.stages.map((s, n) => (
          <li key={s.id} id={s.id} className="reveal lift scroll-mt-24 rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <h2 className="text-xl font-semibold">
              <span className="me-2 text-accent">{n + 1}.</span>
              {stageTitle[s.id][i]}
            </h2>
            <p className="mt-2 text-muted">{s.goal[i]}</p>

            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <section>
                <h3 className="font-semibold">{u.skills}</h3>
                {list(s.skills)}
              </section>
              <section>
                <h3 className="font-semibold">{u.projects}</h3>
                {list(s.projects)}
              </section>
              <section>
                <h3 className="font-semibold">{u.certs}</h3>
                {s.certs.length ? (
                  <ul className="mt-2 list-disc space-y-1.5 ps-5 marker:text-brand" dir="ltr" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
                    {s.certs.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-muted">{u.noCerts}</p>
                )}
              </section>
              <section>
                <h3 className="font-semibold">{u.resources}</h3>
                <ul className="mt-2 space-y-1.5">
                  {s.resources.map(([title, url]) => (
                    <li key={url + title}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1.5 text-accent hover:underline"
                        dir="ltr"
                      >
                        {title}
                        <ExternalLink size={14} aria-hidden className="mt-1 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-semibold">{u.courses}</h2>
          <Link href={`/${lang}/courses${r.courseTrack ? `?track=${r.courseTrack}` : ""}`} className="text-sm text-accent hover:underline">
            {u.allCourses}
          </Link>
        </div>
        {courses.length ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <CourseCard key={c.id} course={c} lang={lang} t={t} />
            ))}
          </div>
        ) : (
          <p className="mt-4 rounded-2xl border border-dashed border-line p-6 text-center text-muted">{u.noCourses}</p>
        )}
      </section>

      <footer className="mt-14 border-t border-line pt-6 text-sm text-muted">
        <p>
          {u.sources}:{" "}
          {r.sources.map(([title, url], n) => (
            <span key={url}>
              {n > 0 && ", "}
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline" dir="ltr">
                {title}
              </a>
            </span>
          ))}
        </p>
        <p className="mt-2">
          {u.reviewed}: {REVIEWED}
        </p>
        <p className="mt-2">{u.note}</p>
      </footer>
    </div>
  );
}
