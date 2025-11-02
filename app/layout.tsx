import type { Metadata } from "next";
import "./globals.css";
import { generateSiteMetadata } from "@/lib/metadata";

export const metadata: Metadata = generateSiteMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Data (JSON-LD) for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Sina Nasiri",
    "url": "https://sinanasiri.com",
    "jobTitle": "Co-founder",
    "worksFor": [
      {
        "@type": "Organization",
        "name": "MonoVM",
        "url": "https://monovm.com",
        "description": "Premium VPS & Cloud Hosting Solutions"
      },
      {
        "@type": "Organization",
        "name": "1Gbits",
        "url": "https://1gbits.com",
        "description": "High-Performance Global Infrastructure"
      }
    ],
    "sameAs": [
      "https://github.com/sina-nasiri",
      "https://linkedin.com/in/sina-nasiri"
    ],
    "knowsAbout": [
      "Web Development",
      "Cloud Hosting",
      "VPS",
      "AI",
      "SEO",
      "Next.js",
      "Laravel"
    ]
  };

  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Sina's Lab",
    "url": "https://sinanasiri.com/lab",
    "description": "A personal experimentation ground for hosting innovations, AI prototypes, and automation tools",
    "author": {
      "@type": "Person",
      "name": "Sina Nasiri"
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
        />
      </head>
      <body className="antialiased bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
