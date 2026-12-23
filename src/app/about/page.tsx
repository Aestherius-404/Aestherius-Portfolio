// src/app/about/page.tsx
import type { Metadata } from "next";
import { absoluteSiteUrl } from "@/lib/site-url";
import Image from "next/image";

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
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
      <h1 className="mb-6 w-fit text-4xl font-bold tracking-tight text-brand-dark underline decoration-brand-teal decoration-2 underline-offset-8">
        About Me
      </h1>
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10">
        <div className="mx-auto w-full max-w-sm md:max-w-none">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-brand-muted">
            A little about me
          </p>
          <div className="relative aspect-[2/3] w-full">
            <Image
              src="/aboutMe.png"
              alt="Portrait of Jonas"
              fill
              priority
              sizes="(min-width: 768px) 40vw, (min-width: 640px) 70vw, 90vw"
              className="rounded-3xl object-cover px"
            />
          </div>
        </div>
        <div className="text-lg leading-relaxed text-brand-text">
          <div className="space-y-4">
            <p>
              I’m a Software Engineering graduate from China and a full-stack developer passionate about stepping into the tech world. I love turning real-world problems into practical software and web solutions.
            </p>

            <p>
              My core expertise is full-stack JavaScript development, paired with Python for machine learning and AI design workflows. I also have foundational knowledge in Java and PHP for enterprise systems, plus hands-on experience with TypeScript, Next.js, React, Prisma, Tailwind CSS, Supabase, Git, Linux, and deployment. I understand cybersecurity fundamentals and basic DevOps practices.
            </p>

            <p>
              I’ve built multiple side projects and taken part in tech competitions, focusing heavily on authentication, backend logic, secure architecture, maintainable code, and application performance. I learn best by building real products: taking an idea or a problem and shipping working software.
            </p>

            <p>
              I’m Tanzanian and actively looking for junior full-stack roles, including remote opportunities. I value clean, secure, and performant systems and enjoy collaborating to build software that creates tangible value.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
