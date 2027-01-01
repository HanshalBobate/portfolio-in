import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/400-italic.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/kalam/300.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import type { Metadata } from "next";
const title = "Hanshal Bobate | Backend Engineer, AI/ML & Computer Vision";
const description = "Portfolio of Hanshal Vivek Bobate, a computer science student exploring backend engineering, artificial intelligence, computer vision, automation and wildlife technology.";
export const metadata: Metadata = { metadataBase: new URL("https://hanshalbobate.in"), title, description, alternates: { canonical: "/" }, openGraph: { title, description, url: "/", type: "website" }, twitter: { card: "summary", title, description } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
