"use client";

import { useEffect, useRef } from "react";

export function ClosingQuoteSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;

    (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.from(contentRef.current, {
          opacity: 0,
          y: 18,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        });
      }, sectionRef);
    })();

    return () => {
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="quote"
      className="border-t border-cream/10 bg-obsidian px-6 py-28 sm:px-10 sm:py-36 md:px-14 md:py-44"
    >
      <div
        ref={contentRef}
        className="mx-auto w-full max-w-[1380px]"
      >
        <div className="max-w-4xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream-muted">
            04 / In The Arena
          </p>

          <blockquote className="mt-8 font-sans text-2xl font-normal leading-[1.48] tracking-[-0.015em] text-[#EDE9E0] sm:text-3xl md:text-[2.25rem]">
            &ldquo;It&rsquo;s easy to critique from the sidelines. Real value comes
            from stepping into the market, building real systems, taking the hits
            when things break, and daring to ship anyway.&rdquo;
          </blockquote>

          <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-cream/70">
            — Sanskar
          </p>
        </div>
      </div>
    </section>
  );
}
