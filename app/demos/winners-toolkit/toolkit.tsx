"use client";

import { useState } from "react";
import { auditExcerpt, samples } from "./audit";

const audited = samples.map((sample) => ({ ...sample, result: auditExcerpt(sample.excerpt) }));

export function Toolkit() {
  const [checked, setChecked] = useState(false);
  const [onlyChanges, setOnlyChanges] = useState(false);
  const changed = audited.filter((row) => row.result.changes.length);
  const rows = checked && onlyChanges ? changed : audited;

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-neutral-900 p-4 sm:px-6">
        <button type="button" onClick={() => { setChecked(!checked); setOnlyChanges(false); }}
          className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-bold text-neutral-950 hover:bg-cyan-200">
          {checked ? "Επαναφορά δείγματος" : "Έλεγχος δείγματος"}
        </button>
        {checked && <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-neutral-200">
          <input type="checkbox" className="size-4 accent-cyan-300" checked={onlyChanges}
            onChange={(event) => setOnlyChanges(event.target.checked)} />
          Μόνο όσα αλλάζουν
        </label>}
      </div>
      <p role="status" className="mt-4 text-sm text-cyan-200">
        {checked ? `${changed.length} από ${samples.length} εγγραφές χρειάζονται διόρθωση. Εμφανίζονται ${rows.length}.` : `${samples.length} δοκιμαστικές εγγραφές έτοιμες για έλεγχο.`}
      </p>
      <ul className="mt-5 grid gap-4">
        {rows.map((row) => (
          <li key={row.id} className="min-w-0 rounded-2xl border border-white/10 bg-neutral-900 p-4 sm:p-5">
            <h2 className="text-lg font-semibold">{row.title}</h2>
            <div className={`mt-3 grid gap-3 ${checked ? "md:grid-cols-2" : ""}`}>
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-widest text-neutral-300">ΠΡΙΝ</p>
                <pre className="mt-2 wrap-anywhere whitespace-pre-wrap rounded-xl bg-neutral-950 p-3 text-xs leading-6 text-neutral-200"><code>{row.excerpt}</code></pre>
              </div>
              {checked && <div className="min-w-0">
                <p className="text-xs font-semibold tracking-widest text-cyan-200">ΜΕΤΑ</p>
                <pre className="mt-2 wrap-anywhere whitespace-pre-wrap rounded-xl bg-cyan-950/60 p-3 text-xs leading-6 text-cyan-100"><code>{row.result.text}</code></pre>
              </div>}
            </div>
            {checked && <p className="mt-3 text-sm text-neutral-300">{row.result.changes.join(" · ") || "Δεν χρειάζεται αλλαγή."}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
