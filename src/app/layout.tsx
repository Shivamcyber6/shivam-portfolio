import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/playfair-display";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Shivam Singh – Full Stack Developer · GenAI",
  description:
    "Full Stack Developer building web products in Next.js, React, Node.js and Python, with RAG, agents and AI features. Open to Full Stack and GenAI roles.",
  openGraph: {
    title: "Shivam Singh – Full Stack Developer · GenAI",
    description: "Next.js, React, Node.js, Python and GenAI. Ask the AI assistant about my work.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d001a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
