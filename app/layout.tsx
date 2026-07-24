import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "chenki — self-hostable LLM client for restaurant tech";
const description =
  "A thin Python library that talks to any OpenAI-compatible /v1/chat/completions endpoint, with restaurant-domain helpers — menu Q&A, dish classification, order parsing — built on top.";

export const metadata: Metadata = {
  metadataBase: new URL("https://chenki.com"),
  title,
  description,
  keywords: [
    "chenki",
    "LLM client",
    "restaurant tech",
    "self-hostable",
    "OpenAI compatible",
    "Python",
    "menu Q&A",
    "llama.cpp",
    "Qwen",
  ],
  authors: [{ name: "Brian Chen" }],
  openGraph: {
    title,
    description,
    url: "https://chenki.com",
    siteName: "chenki",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#08080c",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
