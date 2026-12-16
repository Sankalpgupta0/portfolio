import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_URL, GITHUB_URL, LINKEDIN_URL } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Sankalp Gupta — Full-Stack Software Engineer",
  description:
    "Full-stack software engineer with ~1.5 years of production experience building scalable web apps, REST APIs and databases with Node.js, TypeScript, Express/NestJS and React.",
  keywords: [
    "Sankalp Gupta",
    "Software Engineer",
    "Backend Engineer",
    "Full Stack Developer",
    "SDE",
    "Node.js",
    "Express",
    "NestJS",
    "React",
    "TypeScript",
    "PostgreSQL",
    "REST APIs",
    "Koshpal",
    "Nagarro",
  ],
  authors: [{ name: "Sankalp Gupta" }],
  creator: "Sankalp Gupta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Sankalp Gupta — Full-Stack Software Engineer",
    description:
      "Full-stack software engineer building REST APIs and web apps with Node.js, TypeScript, NestJS and React.",
    siteName: "Sankalp Gupta Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sankalp Gupta — Full-Stack Software Engineer",
    description:
      "Full-stack software engineer building REST APIs and web apps with Node.js, TypeScript, NestJS and React.",
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#0A0A0A" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Sankalp Gupta",
              jobTitle: "Full-Stack Software Engineer",
              description: "Full-stack software engineer building REST APIs and web apps with Node.js, TypeScript, NestJS and React.",
              url: SITE_URL,
              alumniOf: "The LNM Institute of Information Technology",
              sameAs: [GITHUB_URL, LINKEDIN_URL],
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
