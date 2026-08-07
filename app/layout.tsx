import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thesafetydesk.com"),
  title: {
    default: "The Safety Desk | HSE Knowledge & Safety Resources",
    template: "%s | The Safety Desk",
  },
  description:
    "The Safety Desk provides practical HSE knowledge, workplace safety articles, incident case studies, environmental safety guidance, videos and free HSE resources.",
  keywords: [
    "HSE",
    "health safety environment",
    "workplace safety",
    "incident investigation",
    "environmental safety",
    "construction safety",
    "fire safety",
    "risk assessment",
    "PPE",
    "safety training",
    "The Safety Desk",
  ],
  authors: [{ name: "The Safety Desk" }],
  creator: "The Safety Desk",
  publisher: "The Safety Desk",
  alternates: {
    canonical: "https://thesafetydesk.com",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thesafetydesk.com",
    title: "The Safety Desk | Safety Starts With Knowledge",
    description:
      "Professional HSE articles, incident case studies, safety videos and free HSE resources.",
    siteName: "The Safety Desk",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "The Safety Desk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Safety Desk",
    description:
      "Professional HSE articles, incident case studies and safety resources.",
    images: ["/images/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
