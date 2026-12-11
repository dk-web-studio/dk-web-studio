import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "DK Web Studio | Websites & Αυτοματισμοί", template: "%s | DK Web Studio" },
  description: "Web design, WordPress και εργαλεία Python για επαγγελματίες, μικρές επιχειρήσεις και διοργανώσεις.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="el" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
