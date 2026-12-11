import type { Metadata } from "next";
import Link from "next/link";
import { Toolkit } from "./toolkit";

export const metadata: Metadata = { title: "Awards Winners Toolkit" };

export default function ToolkitPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10 sm:py-16">
      <Link href="/#work" className="text-sm font-semibold text-cyan-300 hover:underline">← Όλα τα έργα</Link>
      <p className="mt-9 font-mono text-xs tracking-widest text-cyan-300">DEMO / ΕΛΕΓΧΟΣ ΠΕΡΙΓΡΑΦΩΝ</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">Awards Winners Toolkit</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-300">
        Δες τι θα άλλαζε σε μια περιγραφή νικητή: τελικοί διαχωριστές χωρίς κείμενο και κενές γραμμές που πρέπει να γίνουν αλλαγές γραμμής HTML.
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-400">Μόνο συνθετικά δεδομένα. Ο έλεγχος γίνεται στον browser και δεν συνδέεται με WordPress ή με τα εργαλεία Python.</p>
      <Toolkit />
    </main>
  );
}
