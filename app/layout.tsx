import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { preload } from "react-dom";

/* One family across its width axis (62 condensed to 125 extended), plus a mono for labels */
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--font-archivo" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], display: "swap", variable: "--font-mono" });

const ogDescription =
  "Full Stack Developer based in Dubai, UAE. Specializing in React, Next.js, TypeScript, and Node.js — building fast, accessible digital products.";

export const metadata: Metadata = {
  metadataBase: new URL("https://faris.co.in"),
  title: "Faris | Full Stack Developer",
  description:
    "Portfolio of Faris, a Full Stack Developer based in Dubai, UAE. Specializing in React, Next.js, TypeScript, and Node.js — building fast, accessible, and beautifully crafted digital products.",
  keywords:
    "Faris,Full Stack Developer,Frontend Developer,React Developer,Next.js Developer,TypeScript Developer,Node.js Developer,Web Developer Dubai,Web Developer UAE,UI/UX Designer,JavaScript Developer,Software Engineer Dubai,Portfolio",
  authors: [{ name: "Faris", url: "https://faris.co.in" }],
  creator: "Faris",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: "https://faris.co.in" },
  openGraph: {
    type: "website",
    title: "Faris | Full Stack Developer",
    description: ogDescription,
    url: "https://faris.co.in",
    siteName: "Faris Portfolio",
    locale: "en_US",
    images: [
      {
        url: "https://faris.co.in/assets/og.png",
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "Faris | Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@faristp07",
    title: "Faris | Full Stack Developer",
    description:
      "Full Stack Developer based in Dubai, UAE. Specializing in React, Next.js, TypeScript, and Node.js.",
    images: ["https://faris.co.in/assets/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#dcd8cc",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Faris",
  url: "https://faris.co.in",
  jobTitle: "Full Stack Developer",
  description:
    "Full Stack Developer based in Dubai, UAE, specializing in React, Next.js, TypeScript, and Node.js.",
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "PostgreSQL",
    "Docker",
    "AWS",
    "UI/UX Design",
    "Framer Motion",
    "TanStack Query",
  ],
  worksFor: { "@type": "Organization", name: "Kaizen Star Technologies LLC" },
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  sameAs: [
    "https://github.com/faristp7",
    "https://www.linkedin.com/in/faris-tp",
    "https://x.com/faristp07",
    "https://www.instagram.com/faris_tp_",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Preloaded through ReactDOM's resource API: a <link rel="preload"> element in <head> is
  // emitted twice by React 19 (once hoisted as a resource, once as the element).
  preload("/assets/portrait/faris-1086.webp", {
    as: "image",
    type: "image/webp",
    imageSrcSet: "/assets/portrait/faris-720.webp 720w, /assets/portrait/faris-1086.webp 1086w",
    imageSizes: "(min-width: 900px) 62vh, 100vw",
    fetchPriority: "high",
  });

  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
