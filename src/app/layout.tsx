import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TextFlow — Reformulateur contextuel",
  description:
    "Transforme ton texte brut en message parfait selon le contexte et la plateforme",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20">
        {children}
      </body>
    </html>
  );
}
