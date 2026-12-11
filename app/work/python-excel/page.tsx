import type { Metadata } from "next";
import { ProjectDetail } from "../project-detail";

export const metadata: Metadata = { title: "Αυτοματισμοί Excel με Python" };

export default function PythonExcel() {
  return <ProjectDetail label="PYTHON / EXCEL" title="Αυτοματισμοί Excel με Python"
    lead="Έγραψα εργαλεία Python για την προετοιμασία των Excel των βραβείων, ώστε η σειρά των εγγραφών και η αρίθμηση των εικόνων να μην γίνονται στο χέρι."
    steps={[
      { title: "Είσοδος: Excel αποτελεσμάτων", text: "Η αφετηρία είναι το αρχείο με τις διακρίσεις και τα στοιχεία που χρειάζονται για την παρουσίασή τους." },
      { title: "Σειρά κατηγοριών και διακρίσεων", text: "Το πρόγραμμα οργανώνει τους νικητές κατά κατηγορία και με βάση τη βαρύτητα της διάκρισης." },
      { title: "Εικόνες έτοιμες για ανέβασμα", text: "Οι εικόνες κατεβαίνουν με αρίθμηση που αντιστοιχεί στη σειρά του πίνακα, ώστε να μπορούν να ανεβούν μαζικά." },
    ]} />;
}
