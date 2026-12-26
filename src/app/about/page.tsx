// src/app/about/page.tsx
import type { Metadata } from "next";
import { absoluteSiteUrl } from "@/lib/site-url";
import AboutPageContent from "@/components/pages/AboutPageContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Jonas, a Tanzanian software engineering graduate from China, focused on full-stack JavaScript, Python, machine learning, and secure, maintainable software.",
  keywords: [
    "About Jonas",
    "Software Engineering Graduate",
    "Junior Full-Stack Developer",
    "Full-Stack JavaScript",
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
    "Secure Architecture",
    "Basic DevOps",
    "Remote Full-Stack Roles",
    "Tanzanian Developer in China",
  ],
  openGraph: {
    title: "About Jonas | Software Developer Portfolio",
    description:
      "Tanzanian software engineering graduate from China, building practical web solutions with JavaScript, Python, and AI workflows.",
    url: absoluteSiteUrl("/about"),
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
