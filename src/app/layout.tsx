import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/400-italic.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/kalam/300.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";

const SITE_URL = "https://hanshalbobate.in";
const title = "Hanshal Bobate — Field Journal | AI/ML, Systems & Wildlife Tech";
const description =
  "Portfolio of Hanshal Vivek Bobate, a CSE (AI/ML) student at Ramdeobaba University, Nagpur exploring backend engineering, computer vision, autonomous robotics, embedded systems, and wildlife technology.";

export const viewport: Viewport = {
  themeColor: "#0a170f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Hanshal Bobate",
  },
  description,
  keywords: [
    "Hanshal Bobate",
    "Hanshal Vivek Bobate",
    "AI/ML",
    "Computer Vision",
    "Backend Engineer",
    "Autonomous Navigation",
    "Wildlife Technology",
    "WildID",
    "WhTUI",
    "G1Saathi",
    "ESP32",
    "Ramdeobaba University",
    "Nagpur",
    "Portfolio",
  ],
  authors: [{ name: "Hanshal Vivek Bobate", url: SITE_URL }],
  creator: "Hanshal Vivek Bobate",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Hanshal Bobate — Field Journal",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/assets/ref/hero-forest.jpg",
        width: 1536,
        height: 580,
        alt: "Hanshal Bobate — Between the wild and the engineered",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/ref/hero-forest.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hanshal Vivek Bobate",
  url: SITE_URL,
  email: "mailto:hanshalbobate2006@gmail.com",
  jobTitle: "CSE (AI/ML) Student & Software Engineer",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Ramdeobaba University, Nagpur",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nagpur",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/HanshalBobate",
    "https://www.linkedin.com/in/hanshal-bobate",
    "https://www.instagram.com/followers.exe_failed",
    "https://codolio.com/profile/HanshalBobate",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
