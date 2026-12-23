import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/Footer";
import VisitorTracker from "@/components/analytics/VisitorTracker";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Jonas | Software Developer Portfolio",
    template: "%s | Jonas",
  },
  description:
    "Tanzanian software engineering graduate based in China, building secure full-stack apps with JavaScript, Next.js, React, Python, and AI. Open to junior roles.",
  keywords: [
    "Software Engineering Graduate",
    "Junior Full-Stack Developer",
    "Full-Stack JavaScript Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Prisma",
    "Supabase",
    "Python",
    "Machine Learning",
    "AI Design Workflows",
    "Tailwind CSS",
    "Java",
    "PHP",
    "Secure Web Applications",
    "DevOps",
    "Remote Developer",
    "Tanzanian Developer in China",
  ],
  openGraph: {
    title: "Jonas | Software Developer Portfolio",
    description:
      "Tanzanian software engineering graduate based in China, focused on full-stack JavaScript, Python, machine learning, and secure, maintainable web applications.",
    url: siteUrl.toString(),
    siteName: "Jonas Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Jonas Portfolio preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jonas | Software Developer Portfolio",
    description:
      "Tanzanian software engineering graduate in China building secure full-stack apps with JavaScript, Next.js, React, Python, and AI.",
    images: ["/opengraph-image"],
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
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <VisitorTracker />
        <Navbar />
        <main className="flex-grow max-w-6xl mx-auto w-full px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
