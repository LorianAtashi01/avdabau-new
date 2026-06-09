// File: src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./styles.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AVDA BAU - Qualität baut vertrauen",
  description:
    "AVDA BAU – Ihr Partner für Tiefbau und Erdarbeiten in Ulm und Umgebung. Mit fundierter Baupraxis und moderner Technik realisieren wir zuverlässig Projekte wie Fernwärme-Hausanschlüsse im Erdreich, Kellerabdichtungen im Außenbereich sowie Entwässerung und Drainage. Termingerecht, transparent und für private wie gewerbliche Auftraggeber.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
