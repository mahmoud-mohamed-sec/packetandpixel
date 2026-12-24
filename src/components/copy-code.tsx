"use client";

import { useState } from "react";

export function CopyCode({ value, label, done }: { value: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard blocked: the code is selectable on screen */
        }
      }}
      className="h-10 rounded-lg border border-line px-4 text-sm hover:border-brand"
    >
      {copied ? done : label}
    </button>
  );
}
