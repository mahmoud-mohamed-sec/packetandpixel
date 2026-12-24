"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";
import { startExamAction, submitQuizAction, type QuizResult } from "@/app/actions/learning";

type Q = { id: string; prompt: string; options: string[] };

type Labels = {
  question: string;
  of: string;
  submit: string;
  passMark: string;
  passed: string;
  failed: string;
  yourScore: string;
  retry: string;
  explanation: string;
  answerAll: string;
  passedBody: string;
  failedBody: string;
  loading: string;
  nextLesson: string;
  certificate: string;
  start: string;
  timeLimit: string;
  minutesWord: string;
  questionsWord: string;
  timeLeft: string;
  timeUp: string;
  timeExpired: string;
  startHint: string;
};

export function QuizPlayer({
  lang,
  lessonId,
  questions,
  labels,
  nextHref,
  timeLimitMinutes = null,
}: {
  lang: "ar" | "en";
  lessonId: string;
  questions: Q[];
  labels: Labels;
  nextHref: string | null;
  /** When set, the quiz is a timed exam: it starts on a button press and submits itself when the time is up. */
  timeLimitMinutes?: number | null;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  const timed = !!timeLimitMinutes && timeLimitMinutes > 0;
  const storeKey = `pp-exam:${lessonId}`;
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [timedOut, setTimedOut] = useState(false);
  const answersRef = useRef(answers);
  const sent = useRef(false);
  const tokenRef = useRef<string | null>(null);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  // A refresh must not give extra time: the deadline is kept in the browser until the exam is submitted.
  useEffect(() => {
    if (!timed) return;
    const id = setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(storeKey) ?? "null") as { token: string; deadline: number } | null;
        if (saved && saved.deadline > Date.now()) {
          tokenRef.current = saved.token;
          setDeadline(saved.deadline);
        } else localStorage.removeItem(storeKey);
      } catch {}
    }, 0);
    return () => clearTimeout(id);
  }, [timed, storeKey]);

  function begin() {
    setError(null);
    start(async () => {
      const res = await startExamAction(lang, lessonId);
      if ("error" in res) {
        setError(res.error);
        return;
      }
      // The deadline comes from the server's clock; only the difference to this device's clock is used.
      const end = Date.now() + (res.deadline - res.now);
      tokenRef.current = res.token;
      sent.current = false;
      setTimedOut(false);
      setNow(Date.now());
      setDeadline(end);
      try { localStorage.setItem(storeKey, JSON.stringify({ token: res.token, deadline: end })); } catch {}
    });
  }

  function finish(force: boolean) {
    if (sent.current) return;
    if (!force && !allAnswered) {
      setError(labels.answerAll);
      return;
    }
    sent.current = true;
    setError(null);
    start(async () => {
      const res = await submitQuizAction(lang, lessonId, answersRef.current, tokenRef.current);
      if ("error" in res) {
        sent.current = false;
        if (res.error === "time_up" || res.error === "time_required") {
          // The server says the exam window is over: go back to the start screen.
          setDeadline(null);
          tokenRef.current = null;
          setAnswers({});
          setTimedOut(false);
          setError(labels.timeExpired);
          try { localStorage.removeItem(storeKey); } catch {}
        } else setError(res.error);
      } else {
        setResult(res);
        setDeadline(null);
        try { localStorage.removeItem(storeKey); } catch {}
      }
    });
  }

  useEffect(() => {
    if (deadline === null || result) return;
    const tick = () => {
      const t = Date.now();
      setNow(t);
      if (t >= deadline && !sent.current) {
        setTimedOut(true);
        finish(true);
      }
    };
    const id = setInterval(tick, 1000);
    tick();
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deadline, result]);

  function submit() {
    finish(false);
  }

  function retry() {
    sent.current = false;
    setAnswers({});
    setResult(null);
    setError(null);
    setTimedOut(false);
    setDeadline(null);
  }

  const total = (timeLimitMinutes ?? 0) * 60;
  const left = deadline ? Math.max(0, Math.ceil((deadline - now) / 1000)) : total;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const lowTime = deadline !== null && left <= 60;
  const waiting = timed && deadline === null && !result;

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted">{labels.passMark}</p>

      {waiting && (
        <div className="rounded-2xl border border-line bg-surface p-6">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted">{labels.timeLimit}</dt>
              <dd className="mt-1 text-2xl font-bold">{timeLimitMinutes} {labels.minutesWord}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{labels.question}</dt>
              <dd className="mt-1 text-2xl font-bold">{questions.length} {labels.questionsWord}</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm text-muted">{labels.startHint}</p>
          <button
            type="button"
            onClick={begin}
            disabled={pending}
            className="mt-5 h-12 rounded-lg bg-brand px-6 font-semibold text-on-brand hover:bg-brand-strong"
          >
            {labels.start}
          </button>
        </div>
      )}

      {deadline !== null && !result && (
        <div
          className={`sticky top-2 z-10 rounded-xl border px-4 py-3 shadow-lg backdrop-blur ${lowTime ? "border-bad bg-bad/15" : "border-line bg-surface/95"}`}
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted">{labels.timeLeft}</span>
            <span role="timer" className={`ltr font-mono text-2xl font-bold tabular-nums ${lowTime ? "text-bad" : ""}`}>
              {mm}:{ss}
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden>
            <div className={`h-full ${lowTime ? "bg-bad" : "bg-brand"}`} style={{ width: `${total ? (left / total) * 100 : 0}%`, transition: "width 1s linear" }} />
          </div>
          <span className="sr-only" role="status">{lowTime ? `${labels.timeLeft}: 1 ${labels.minutesWord}` : ""}</span>
        </div>
      )}

      {timedOut && result && (
        <p role="status" className="text-sm font-medium text-bad">{labels.timeUp}</p>
      )}

      {result && (
        <div
          role="status"
          className={`rounded-2xl border p-5 ${result.passed ? "border-ok/50 bg-ok/10" : "border-bad/50 bg-bad/10"}`}
        >
          <p className="text-sm text-muted">{labels.yourScore}</p>
          <p className="mt-1 text-4xl font-bold ltr text-start">{result.score}%</p>
          <p className={`mt-2 font-semibold ${result.passed ? "text-ok" : "text-bad"}`}>
            {result.passed ? labels.passed : labels.failed}
          </p>
          <p className="mt-1 text-sm text-muted">
            {result.passed ? labels.passedBody : labels.failedBody}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {!result.passed && (
              <button
                type="button"
                onClick={retry}
                className="h-11 rounded-lg bg-brand px-5 font-semibold text-on-brand hover:bg-brand-strong"
              >
                {labels.retry}
              </button>
            )}
            {result.passed && result.certificateCode && (
              <a
                href={`/${lang}/certificate/${result.certificateCode}`}
                className="inline-flex h-11 items-center rounded-lg bg-brand px-5 font-semibold text-on-brand hover:bg-brand-strong"
              >
                {labels.certificate}
              </a>
            )}
            {result.passed && !result.certificateCode && nextHref && (
              <a
                href={nextHref}
                className="inline-flex h-11 items-center rounded-lg bg-brand px-5 font-semibold text-on-brand hover:bg-brand-strong"
              >
                {labels.nextLesson}
              </a>
            )}
          </div>
        </div>
      )}

      {!waiting && questions.map((q, qi) => {
        const detail = result?.answers[q.id];
        return (
          <fieldset
            key={q.id}
            className="rounded-2xl border border-line bg-surface p-5"
            disabled={!!result}
          >
            <legend className="px-1 text-sm text-muted">
              {labels.question} {qi + 1} {labels.of} {questions.length}
            </legend>
            <p className="mt-1 font-medium">{q.prompt}</p>
            <div className="mt-4 space-y-2">
              {q.options.map((opt, oi) => {
                const chosen = (detail ? detail.chosen : answers[q.id]) === oi;
                const isCorrect = detail?.correct === oi;
                const wrongPick = detail && chosen && !isCorrect;
                return (
                  <label
                    key={oi}
                    className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${
                      isCorrect
                        ? "border-ok bg-ok/10"
                        : wrongPick
                          ? "border-bad bg-bad/10"
                          : chosen
                            ? "border-brand bg-brand/10"
                            : "border-line hover:border-brand"
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={chosen}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                      className="size-4 accent-[var(--yellow)]"
                    />
                    <span className="flex-1">{opt}</span>
                    {isCorrect && <CheckCircle2 size={18} className="text-ok" aria-hidden />}
                    {wrongPick && <XCircle size={18} className="text-bad" aria-hidden />}
                  </label>
                );
              })}
            </div>
            {detail && (lang === "ar" ? detail.explanationAr || detail.explanationEn : detail.explanationEn || detail.explanationAr) && (
              <p className="mt-3 text-sm text-muted">
                <span className="font-medium text-text">{labels.explanation}: </span>
                {lang === "ar" ? detail.explanationAr || detail.explanationEn : detail.explanationEn || detail.explanationAr}
              </p>
            )}
          </fieldset>
        );
      })}

      {error && (
        <p role="alert" className="text-sm text-bad">
          {error}
        </p>
      )}

      {!result && !waiting && (
        <button
          type="button"
          onClick={submit}
          disabled={pending}
          className="h-12 rounded-lg bg-brand px-6 font-semibold text-on-brand hover:bg-brand-strong disabled:opacity-60"
        >
          {pending ? labels.loading : labels.submit}
        </button>
      )}
    </div>
  );
}
