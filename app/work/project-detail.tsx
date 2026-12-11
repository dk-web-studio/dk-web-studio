import Link from "next/link";

export function ProjectDetail({ label, title, lead, steps, examples }: {
  label: string;
  title: string;
  lead: string;
  steps: { title: string; text: string }[];
  examples?: { title: string; href: string }[];
}) {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 sm:py-20">
      <Link href="/#work" className="text-sm font-semibold text-cyan-300 hover:underline">← Όλα τα έργα</Link>
      <p className="mt-10 font-mono text-xs tracking-widest text-cyan-300">{label}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-300">{lead}</p>
      <ol className="mt-9 grid gap-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4 rounded-2xl border border-white/10 bg-neutral-900 p-5">
            <span className="font-mono text-sm text-cyan-300" aria-hidden="true">0{index + 1}</span>
            <div>
              <h2 className="font-semibold">{step.title}</h2>
              <p className="mt-2 leading-7 text-neutral-300">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {examples?.length ? (
        <section className="mt-8 rounded-2xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="text-xl font-semibold">Δημόσια παραδείγματα</h2>
          <p className="mt-2 leading-7 text-neutral-300">Σελίδες αποτελεσμάτων στις οποίες δούλεψα στην εμφάνιση των εικόνων των βραβεύσεων.</p>
          <ul className="mt-3 space-y-3">
            {examples.map((example) => (
              <li key={example.href}>
                <a href={example.href} className="inline-block text-cyan-300 underline decoration-cyan-500/60 underline-offset-4 hover:text-cyan-100">{example.title} <span aria-hidden="true">↗</span></a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <Link href="/demos/winners-toolkit" className="mt-8 inline-flex rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-cyan-200">Δες το σχετικό demo</Link>
    </main>
  );
}
