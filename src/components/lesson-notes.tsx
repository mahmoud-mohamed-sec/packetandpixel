"use client";

import { useRef, useState } from "react";
import { saveNoteAction } from "@/app/actions/engage";

type Labels = { title: string; hint: string; placeholder: string; save: string; saved: string; saving: string; error: string };

/** Private notes for one lesson. Saves when the student leaves the box or presses the button. */
export function LessonNotes({ lessonId, initial, labels }: { lessonId: string; initial: string; labels: Labels }) {
  const [text, setText] = useState(initial);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const last = useRef(initial);

  async function save() {
    if (text === last.current) return;
    setStatus("saving");
    const res = await saveNoteAction(lessonId, text);
    if (res.ok) {
      last.current = text;
      setStatus("saved");
    } else setStatus("error");
  }

  return (
    <section className="rounded-2xl border border-line bg-surface p-5" aria-labelledby="notes-title">
      <h2 id="notes-title" className="font-semibold">{labels.title}</h2>
      <p className="text-sm text-muted">{labels.hint}</p>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (status !== "idle") setStatus("idle");
        }}
        onBlur={save}
        maxLength={10000}
        rows={5}
        placeholder={labels.placeholder}
        aria-label={labels.title}
        className="mt-3 w-full rounded-lg border border-line bg-bg p-3 focus:border-brand focus:outline-none"
      />
      <div className="mt-2 flex items-center gap-3">
        <button type="button" onClick={save} disabled={status === "saving"} className="h-10 rounded-lg border border-line px-4 text-sm hover:border-brand disabled:opacity-60">
          {labels.save}
        </button>
        <span role="status" className={`text-sm ${status === "error" ? "text-bad" : "text-muted"}`}>
          {status === "saving" ? labels.saving : status === "saved" ? labels.saved : status === "error" ? labels.error : ""}
        </span>
      </div>
    </section>
  );
}
