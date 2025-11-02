import { Metadata } from 'next';

export function generateSiteMetadata(): Metadata {
  const title = "Sina's Lab - Experiments in Hosting, AI & Automation";
  const description = "A personal experimentation ground for Next.js, Laravel demos, SEO experiments, AI prototypes, and hosting tools by Sina Nasiri, Co-founder at MonoVM & 1Gbits";
  const url = "https://sinanasiri.com/lab";

  return {
    title: {
      default: title,
      template: "%s | Sina's Lab",
    },
    description,
    keywords: [
      "Next.js",
      "Laravel",
      "SEO",
      "AI",
      "VPS",
      "Hosting",
      "MonoVM",
      "1Gbits",
      "Web Development",
      "Sina Nasiri",
      "Cloudflare Workers",
      "Edge Computing",
    ],
    authors: [{ name: "Sina Nasiri", url: "https://sinanasiri.com" }],
    creator: "Sina Nasiri",
    publisher: "Sina Nasiri",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(url),
    openGraph: {
      title,
      description,
      url,
      siteName: "Sina's Lab",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Sina's Lab - Where experiments come alive",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
      creator: "@sinanasiri",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: "your-google-verification-code",
      // yandex: "your-yandex-verification-code",
    },
  };
}
