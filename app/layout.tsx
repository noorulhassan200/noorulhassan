import type { Metadata } from "next";
import { Playfair_Display, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
});

const siteUrl = "https://itsnoor.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Noor Ul Hassan Tariq | Software Engineer",
  description:
    "Portfolio of Noor Ul Hassan Tariq, software engineer and full-stack developer specializing in React, Next.js, Python, and scalable automation.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Noor Ul Hassan Tariq",
    "Software Engineer",
    "Full Stack Developer",
    "React Developer",
    "Next.js",
    "Python Automation",
    "Portfolio",
  ],
  authors: [{ name: "Noor Ul Hassan Tariq" }],
  openGraph: {
    title: "Noor Ul Hassan Tariq | Software Engineer",
    description: "Portfolio of Noor Ul Hassan Tariq, software engineer and full-stack developer.",
    url: "/",
    siteName: "Noor Ul Hassan Tariq Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noor Ul Hassan Tariq | Software Engineer",
    description: "Portfolio of Noor Ul Hassan Tariq, software engineer and full-stack developer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
