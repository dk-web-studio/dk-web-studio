export const rules = {
  pipe: "Αφαίρεση τελικού | από την επικεφαλίδα",
  spacing: "Μετατροπή κενής γραμμής σε <br><br>",
} as const;

export const samples = [
  { id: 1, title: "Κήπος της Πόλης", excerpt: "<h4>Gold | </h4>\n\nΔείγμα περιγραφής." },
  { id: 2, title: "Μικρό Εργαστήριο", excerpt: "<h4>Silver | Design</h4>\nΚύρια περιγραφή.\n\nΜια δεύτερη παράγραφος." },
  { id: 3, title: "Βόρειος Φάρος", excerpt: "<h4>Bronze | Innovation</h4><br><br>Σωστά μορφοποιημένο δείγμα." },
  { id: 4, title: "Νέα Διαδρομή", excerpt: "<h4>Gold | </h4>\nΔείγμα χωρίς κενή γραμμή." },
];

export function auditExcerpt(excerpt: string) {
  const match = /^(\s*<h4\b[^>]*>)([\s\S]*?)(<\/h4>)([\s\S]*)$/i.exec(excerpt);
  if (!match) return { text: excerpt, changes: [] };

  const [, open, heading, close, body] = match;
  const cleanHeading = heading.replace(/[ \t]*\|\s*$/, "");
  const cleanBody = body.replace(/\r?\n(?:[ \t]*\r?\n)+/g, (blankLine, offset: number) => {
    const before = body.slice(0, offset);
    const after = body.slice(offset + blankLine.length);
    return /<br\s*\/?>\s*$/i.test(before) || /^\s*<br\s*\/?>/i.test(after) ? blankLine : "<br><br>";
  });
  const changes = [];
  if (cleanHeading !== heading) changes.push(rules.pipe);
  if (cleanBody !== body) changes.push(rules.spacing);
  return { text: open + cleanHeading + close + cleanBody, changes };
}
