"use client";

import { useActionState } from "react";
import type { ExtraState } from "@/app/actions/extras";

/** Same look as the other admin forms, for actions that also return a short note (for example how many emails went out). */
export function ExtraForm({
  action,
  children,
  submitLabel,
  savedLabel,
  loadingLabel,
  className = "",
}: {
  action: (prev: ExtraState, formData: FormData) => Promise<ExtraState>;
  children: React.ReactNode;
  submitLabel: string;
  savedLabel: string;
  loadingLabel: string;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className={`space-y-5 ${className}`}>
      {children}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" disabled={pending} className="h-11 rounded-lg bg-brand px-6 font-semibold text-on-brand hover:bg-brand-strong disabled:opacity-60">
          {pending ? loadingLabel : submitLabel}
        </button>
        {state.ok && !pending && (
          <span role="status" className="text-sm text-ok">
            {[savedLabel, state.note].filter(Boolean).join(" ")}
          </span>
        )}
        {state.error && (
          <span role="alert" className="text-sm text-bad">
            {state.error}
          </span>
        )}
      </div>
    </form>
  );
}
