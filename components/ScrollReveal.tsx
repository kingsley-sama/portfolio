"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Everything that glides in. Keep in step with the matching selector in globals.css,
// which hides these before first paint so nothing flashes.
export const REVEAL_SELECTOR = [
  ".hero .eyebrow",
  ".hero h1",
  ".hero .avatar",
  ".hero-tags li",
  ".video-card",
  ".contact-form-wrap",
  ".bio > p",
  ".wf",
  ".featured",
  "main > section > h2",
  ".section-head",
  ".dated li",
  ".pair article",
  ".page-title",
  ".page-lede",
  ".group-head",
  ".plist li",
  ".wwm-section h2",
  ".wwm-list li",
  ".wwm-cta",
  "main > footer",
].join(",");

const STAGGER_MS = 70;
const MAX_STAGGER = 8;

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    (window as Window & { __reveal?: boolean }).__reveal = true;
    if (!root.classList.contains("reveal-on")) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));

    const observer = new IntersectionObserver(
      (entries) => {
        // Elements that arrive together reveal one after another, in page order.
        const arriving = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) =>
            a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
          );
        arriving.forEach((el, i) => {
          el.style.setProperty("--reveal-delay", `${Math.min(i, MAX_STAGGER) * STAGGER_MS}ms`);
          el.classList.add("revealed");
          observer.unobserve(el);
        });
      },
      { threshold: 0.1 },
    );

    targets.forEach((el) => {
      if (!el.classList.contains("revealed")) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
