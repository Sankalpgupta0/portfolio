import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sankalp Gupta — Software Engineer & Backend Developer",
  description:
    "Full-Stack Developer, Backend Engineer, and Co-Founder building production-ready applications. CTO at Koshpal. Specializing in NestJS, PostgreSQL, React, and scalable SaaS architecture.",
  keywords: [
    "Sankalp Gupta",
    "Software Engineer",
    "Backend Engineer",
    "Full Stack Developer",
    "NestJS",
    "React",
    "TypeScript",
    "PostgreSQL",
    "CTO",
    "Startup Founder",
    "Koshpal",
  ],
  authors: [{ name: "Sankalp Gupta" }],
  creator: "Sankalp Gupta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sankalpgupta.dev",
    title: "Sankalp Gupta — Software Engineer & Backend Developer",
    description:
      "Full-Stack Developer, Backend Engineer, and Co-Founder building production-ready applications.",
    siteName: "Sankalp Gupta Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sankalp Gupta — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sankalp Gupta — Software Engineer & Backend Developer",
    description:
      "Full-Stack Developer, Backend Engineer, and Co-Founder building production-ready applications.",
    images: ["/og-image.png"],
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
              jobTitle: "Software Engineer",
              description:
                "Full-Stack Developer, Backend Engineer, AI Enthusiast, and Co-Founder",
              url: "https://sankalpgupta.dev",
              sameAs: [
                "https://github.com/Sankalpgupta0",
                "https://linkedin.com/in/sankalpgupta",
              ],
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
