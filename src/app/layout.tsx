import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurelius AI — Stoic Wisdom for the Modern Mind",
  description:
    "Seek guidance from Marcus Aurelius, Roman Emperor and Stoic philosopher. Ask questions about life, virtue, resilience, and find timeless wisdom from Meditations.",
  keywords: [
    "stoic philosophy",
    "marcus aurelius",
    "chatbot",
    "meditations",
    "wisdom",
    "AI",
    "philosophy",
  ],
  openGraph: {
    title: "Aurelius AI — Stoic Wisdom for the Modern Mind",
    description:
      "Converse with Marcus Aurelius. Explore Stoic philosophy through an AI-powered dialogue.",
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
      <body className="min-h-full flex flex-col">
        <div className="stars-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
