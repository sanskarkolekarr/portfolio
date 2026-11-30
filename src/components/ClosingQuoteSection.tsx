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
          y: 24,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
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
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden border-t border-b border-cream/10 bg-obsidian px-6 py-24 text-center sm:px-10 md:px-14"
    >
      {/* Faint radial vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 50%, rgba(255,255,255,0.024) 0%, transparent 100%)",
        }}
      />

      <div
        ref={contentRef}
        className="relative z-10 flex max-w-3xl flex-col items-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
          04 / In The Arena
        </p>

        <blockquote className="mt-8 font-sans text-2xl font-normal leading-relaxed tracking-[-0.015em] text-[#EDE9E0]/85 sm:text-3xl md:text-[2.35rem]">
          &ldquo;It&rsquo;s easy to critique from the sidelines. Real value comes
          from{" "}
          <span className="font-medium text-white">
            stepping into the market
          </span>
          , building real systems, taking the hits when things break, and{" "}
          <span className="font-medium text-white">daring to ship anyway</span>
          .&rdquo;
        </blockquote>

        <div className="mt-10 h-px w-12 bg-white/20" aria-hidden />

        <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-cream/70">
          — Sanskar
        </p>
      </div>
    </section>
  );
}
