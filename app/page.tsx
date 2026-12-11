import Link from "next/link";

const services = [
  {
    title: "Landing Pages",
    description:
      "Σελίδες για υπηρεσίες, καμπάνιες, events ή προσωπικά brands, σχεδιασμένες για ξεκάθαρο μήνυμα και επικοινωνία.",
  },
  {
    title: "Business Websites",
    description:
      "Ολοκληρωμένα websites για επαγγελματίες και μικρές επιχειρήσεις με μοντέρνο design και σωστή δομή.",
  },
  {
    title: "Website Redesign",
    description:
      "Ανανέωση παλιών websites με στόχο καλύτερη εικόνα, ταχύτητα, mobile εμπειρία και ευχρηστία.",
  },
  {
    title: "Maintenance & Support",
    description:
      "Τεχνική υποστήριξη, μικροαλλαγές, updates και βελτιώσεις μετά την παράδοση του website.",
  },
];

const projects = [
  {
    number: "01",
    title: "Σελίδες νικητών",
    type: "WORDPRESS / ELEMENTOR",
    description:
      "Στήνω και ενημερώνω σελίδες αποτελεσμάτων για διοργανώσεις βραβείων, με επαναχρησιμοποιήσιμα templates, φίλτρα ανά κατηγορία και συνεπή παρουσίαση των διακρίσεων.",
    steps: ["Σελίδα αποτελεσμάτων", "Κατηγορίες", "Προβολή βραβεύσεων"],
    href: "/work/winners-pages",
  },
  {
    number: "02",
    title: "Αυτοματισμοί Excel με Python",
    type: "PYTHON / EXCEL",
    description:
      "Έφτιαξα εργαλεία που προετοιμάζουν τα Excel των νικητών: βάζουν τις εγγραφές σε σειρά ανά κατηγορία και διάκριση και κατεβάζουν τις εικόνες με αντίστοιχη αρίθμηση για μαζικό ανέβασμα.",
    steps: ["Excel νικητών", "Ταξινόμηση", "Αριθμημένες εικόνες"],
    href: "/work/python-excel",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <a href="#main-content" className="sr-only z-[60] rounded bg-cyan-400 p-3 text-neutral-950 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Μετάβαση στο περιεχόμενο
      </a>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/95 backdrop-blur">
        <nav aria-label="Κύρια πλοήγηση" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:px-6 sm:py-4">
          <a href="#main-content" className="text-lg font-bold tracking-tight">DK Web Studio</a>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-neutral-300">
            <a href="#work" className="py-2 hover:text-cyan-300">Έργα</a>
            <a href="#services" className="py-2 hover:text-cyan-300">Υπηρεσίες</a>
            <a href="#contact" className="py-2 hover:text-cyan-300">Επικοινωνία</a>
          </div>
        </nav>
      </header>

      <section id="main-content" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col justify-center px-6 py-20 sm:py-28">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
          DK Web Studio
        </p>

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
          Websites και εργαλεία που κάνουν τη δουλειά πιο εύκολη.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">
          Σχεδιάζω websites για επαγγελματίες και διοργανώσεις και γράφω μικρούς αυτοματισμούς για τις δουλειές που δεν αξίζει να γίνονται στο χέρι.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#contact"
            className="rounded-full bg-cyan-400 px-6 py-3 text-center font-semibold text-neutral-950 transition hover:bg-cyan-300"
          >
            Ζήτησε προσφορά
          </a>

          <a
            href="#work"
            className="rounded-full border border-white/20 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10"
          >
            Δες δουλειές
          </a>
        </div>
      </section>

      <section id="work" className="scroll-mt-24 border-t border-white/10 px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">Portfolio</p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">Επιλεγμένα έργα</h2>
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="flex flex-col rounded-3xl border border-white/10 bg-neutral-900 p-6 sm:p-8">
                <div aria-hidden="true" className="mb-6 rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-950 to-neutral-950 p-5">
                  <span className="font-mono text-lg text-cyan-300">{project.number} /</span>
                  <div className="mt-4 grid gap-2 sm:grid-cols-3">
                    {project.steps.map((step) => <span key={step} className="rounded-lg border border-white/15 bg-black/25 px-3 py-2 text-xs leading-5 text-neutral-200">{step}</span>)}
                  </div>
                </div>
                <p className="text-xs tracking-widest text-cyan-300">{project.type}</p>
                <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
                <p className="mt-4 grow leading-7 text-neutral-300">{project.description}</p>
                <Link href={project.href} className="mt-5 w-fit rounded text-sm font-semibold text-cyan-300 hover:underline" aria-label={`Δες το έργο: ${project.title}`}>Δες το έργο <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
          <article className="mt-6 grid items-center gap-5 rounded-3xl border border-cyan-400/30 bg-cyan-950/35 p-6 sm:p-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs tracking-widest text-cyan-300">ΔΙΑΔΡΑΣΤΙΚΟ DEMO</p>
              <h3 className="mt-2 text-2xl font-semibold">Awards Winners Toolkit</h3>
              <p className="mt-2 max-w-xl leading-7 text-neutral-300">Έλεγξε ένα δείγμα περιγραφών και δες τι αλλάζει πριν μπουν στο WordPress. Δεν ανεβαίνει κανένα αρχείο.</p>
            </div>
            <Link href="/demos/winners-toolkit" className="rounded-full bg-cyan-300 px-5 py-3 text-center text-sm font-semibold text-neutral-950 hover:bg-cyan-200">Δοκίμασε το demo <span aria-hidden="true">↗</span></Link>
          </article>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
            Services
          </p>

          <h2 className="mt-4 max-w-2xl text-3xl font-bold md:text-5xl">
            Websites που δείχνουν επαγγελματικά και δουλεύουν πρακτικά.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
              >
                <h3 className="text-2xl font-semibold">{service.title}</h3>
                <p className="mt-4 leading-7 text-neutral-300">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
            Process
          </p>

          <h2 className="mt-4 max-w-2xl text-3xl font-bold md:text-5xl">
            Καθαρή διαδικασία από την πρώτη συζήτηση μέχρι την παράδοση.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              "Συζήτηση",
              "Πρόταση",
              "Design & Development",
              "Παράδοση & Support",
            ].map((step, index) => (
              <div
                key={step}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
              >
                <span className="text-sm text-cyan-400">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-white/10 px-6 py-24">
  <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
    <div>
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
        About
      </p>

      <h2 className="mt-4 text-3xl font-bold md:text-5xl">
        Web development με καθαρή επικοινωνία και πρακτικό αποτέλεσμα.
      </h2>
    </div>

    <div className="space-y-6 text-lg leading-8 text-neutral-300">
      <p>
        Είμαι web developer και δημιουργώ websites που συνδυάζουν καθαρό
        design, γρήγορη απόδοση και σωστή λειτουργία σε όλες τις συσκευές.
      </p>

      <p>
        Μέσα από το DK Web Studio βοηθάω επαγγελματίες, μικρές επιχειρήσεις
        και projects να αποκτήσουν αξιόπιστη online παρουσία χωρίς περίπλοκες
        διαδικασίες.
      </p>
    </div>
  </div>
</section>

      <section id="contact" className="scroll-mt-24 border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
            Contact
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Έχεις ιδέα για νέο website;
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-300">
            Στείλε μου λίγες πληροφορίες για το project σου και θα σου απαντήσω
            με πρόταση.
          </p>

          <a
            href="mailto:dkarampas.work@gmail.com"
            className="mt-10 inline-block max-w-full wrap-anywhere rounded-full bg-cyan-400 px-4 py-4 text-sm font-semibold sm:px-8 sm:text-base text-neutral-950 transition hover:bg-cyan-300"
          >
            dkarampas.work@gmail.com
          </a>
        </div>
      </section>
    </main>
  );
}
