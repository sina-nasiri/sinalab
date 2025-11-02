import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sina's Lab - Experiments in Hosting, AI & Automation",
  description: "A personal experimentation ground for Next.js, Laravel demos, SEO experiments, AI prototypes, and hosting tools by Sina Nasiri, Co-founder at MonoVM & 1Gbits",
  keywords: ["Next.js", "Laravel", "SEO", "AI", "VPS", "Hosting", "MonoVM", "1Gbits", "Web Development"],
  authors: [{ name: "Sina Nasiri" }],
  openGraph: {
    title: "Sina's Lab",
    description: "Where experiments in hosting, AI, and automation come alive",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
