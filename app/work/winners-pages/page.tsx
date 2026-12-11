import type { Metadata } from "next";
import { ProjectDetail } from "../project-detail";

export const metadata: Metadata = { title: "Σελίδες νικητών" };

export default function WinnersPages() {
  return <ProjectDetail label="WORDPRESS / ELEMENTOR" title="Σελίδες νικητών"
    lead="Μετά την απονομή, ο επισκέπτης πρέπει να βρίσκει γρήγορα τη διάκριση που ψάχνει, ακόμα κι όταν η διοργάνωση έχει πολλές κατηγορίες. Η δική μου δουλειά εστιάζει στο στήσιμο και στην ενημέρωση της σελίδας αποτελεσμάτων."
    examples={[
      { title: "Tourism Awards · Winners 2025", href: "https://tourismawards.boussiasevents.gr/past-winners/winners-2025/" },
      { title: "Diversity, Equity & Inclusion Awards · Winners 2025", href: "https://diversityawards.boussiasevents.gr/past-winners/winners-2025/" },
    ]}
    steps={[
      { title: "Σταθερή διάταξη", text: "Χρησιμοποιώ Elementor templates για να εμφανίζονται οι φωτογραφίες και οι πληροφορίες των διακρίσεων με τον ίδιο τρόπο." },
      { title: "Εύρεση ανά κατηγορία", text: "Οργανώνω τις εγγραφές ανά κατηγορία και χρησιμοποιώ φίλτρα για να περιορίζεται η λίστα." },
      { title: "Έλεγχος πριν την εμφάνιση", text: "Ελέγχω τη σειρά, την αντιστοίχιση των εικόνων και τη μορφοποίηση των περιγραφών." },
    ]} />;
}
