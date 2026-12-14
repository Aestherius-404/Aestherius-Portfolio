"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { incrementVisitor } from "@/actions/visitorActions";

export default function VisitorTracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (
      !pathname ||
      pathname === "/login" ||
      pathname === "/admin" ||
      pathname.startsWith("/admin/") ||
      lastTrackedPath.current === pathname
    ) {
      return;
    }

    lastTrackedPath.current = pathname;
    void incrementVisitor().catch((error: unknown) => {
      console.error("Could not record page view", error);
    });
  }, [pathname]);

  return null;
}
