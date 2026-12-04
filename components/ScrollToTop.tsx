"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Every time the visitor opens a page, start them at the very top of it. */
export function ScrollToTop() {
  const path = usePathname();
  useEffect(() => {
    if (window.location.hash) return; // links like /contact#form still jump to their section
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [path]);
  return null;
}
