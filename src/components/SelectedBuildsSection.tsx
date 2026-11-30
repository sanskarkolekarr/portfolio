"use client";

import { useState, useEffect, useCallback, useRef } from "react";

type BuildCategory = "client-sites" | "automations" | "bots";

interface BuildItem {
  index: string;
  category: BuildCategory;
  badge: string;
  title: string;
  subtitle?: string;
  url?: string;
  status?: string;
  summary: string;
  features: string[];
  tags: string[];
  modalDetails: {
    overview: string;
    specsLabel?: string;
    specs?: string[];
    flow?: string[];
    endpoints?: string[];
  };
}

const BUILDS: BuildItem[] = [
  {
    index: "01",
    category: "client-sites",
    badge: "CLIENT SITE",
    title: "Nagari Vibes",
    subtitle: "vibesmedia.org",
    url: "https://vibesmedia.org",
    summary:
      "A website for a digital agency and media/video production setup that showcases visual work and campaigns.",
    features: [
      "Clean portfolio and campaign showcase",
      "Visual storytelling layout tailored for media work",
      "Clear positioning of agency & production services",
    ],
    tags: ["Client Site", "Media & Production", "Responsive UI"],
    modalDetails: {
      overview:
        "Client site at https://vibesmedia.org focused on brand presentation, campaign storytelling, and responsive viewing across desktop and mobile devices.",
      specsLabel: "Focus Areas",
      specs: [
        "Brand presentation and visual hierarchy for media campaigns",
        "Structured service overview for video and digital production",
        "Fast, responsive viewing experience",
      ],
    },
  },
  {
    index: "02",
    category: "client-sites",
    badge: "CLIENT SITE",
    title: "Varta",
    subtitle: "varta.synthory.in",
    url: "https://varta.synthory.in",
    summary:
      "An editorial and content-focused web project built under synthory.in.",
    features: [
      "Structured reading layout for long-form clarity",
      "Organized content sections",
      "Straightforward, distraction-free navigation",
    ],
    tags: ["Client Site", "Editorial", "synthory.in"],
    modalDetails: {
      overview:
        "Client/editorial web build at https://varta.synthory.in designed around readable content flow and clean typographic structure.",
      specsLabel: "Focus Areas",
      specs: [
        "Readable content flow and editorial spacing",
        "Organized multi-section information architecture",
        "Lightweight navigation built under synthory.in",
      ],
    },
  },
  {
    index: "03",
    category: "client-sites",
    badge: "CLIENT SITE",
    title: "Buff Buddies",
    subtitle: "buffbuddies.in",
    url: "https://buffbuddies.in",
    summary:
      "A website for a car and bike detailing studio that helps vehicle owners browse detailing packages and book slots.",
    features: [
      "Service and pricing breakdown (washes, coatings, PPF, interior)",
      "Visual showcase of detailing work",
      "Direct slot booking flow for vehicle owners",
    ],
    tags: ["Client Site", "Detailing Studio", "Booking Flow"],
    modalDetails: {
      overview:
        "Client site at https://buffbuddies.in built for local service discovery, clear detailing package comparison, and frictionless slot booking.",
      specsLabel: "Focus Areas",
      specs: [
        "Package clarity across washes, ceramic coatings, paint protection, and interior detailing",
        "Visual gallery showcasing finished vehicles",
        "Direct customer inquiry and slot booking flow",
      ],
    },
  },
  {
    index: "04",
    category: "client-sites",
    badge: "CLIENT SITE",
    title: "Mystic Knowledge",
    subtitle: "mysticknowledge.in",
    url: "https://mysticknowledge.in",
    summary:
      "A platform for spiritual and esoteric learning—covering topics like telepathy, animal communication, and traditional teachings.",
    features: [
      "Organized topic and course layout",
      "Dedicated learning resources",
      "Clear pathways for visitors to explore teachings",
    ],
    tags: ["Client Site", "Learning Platform", "Content Structure"],
    modalDetails: {
      overview:
        "Client site at https://mysticknowledge.in structured for course and topic presentation, making esoteric learning resources easy to browse.",
      specsLabel: "Focus Areas",
      specs: [
        "Clear topic categorization (telepathy, animal communication, traditional teachings)",
        "Accessible course and resource pathways",
        "Calm, structured reading experience",
      ],
    },
  },
  {
    index: "05",
    category: "client-sites",
    badge: "CLIENT SITE",
    title: "Bitvora Exchange",
    subtitle: "bitvora.in",
    url: "https://bitvora.in",
    summary:
      "A crypto-to-fiat exchange platform built to verify blockchain payments quickly and handle payouts automatically.",
    features: [
      "Fast multi-RPC payment verification checks",
      "ERC20 / TRC20 scanning (including account-abstraction & DEX-routed txns)",
      "Background workers for chain monitoring, pricing, and Telegram alerts",
    ],
    tags: ["Python 3.11+", "FastAPI", "PostgreSQL / Supabase", "Redis", "TailwindCSS"],
    modalDetails: {
      overview:
        "Client site at https://bitvora.in — a crypto-to-fiat exchange platform engineered for fast on-chain payment verification and automated payout processing.",
      specsLabel: "Security, Reliability & Architecture",
      specs: [
        "Stack: Python 3.11+, FastAPI, PostgreSQL / Supabase, Redis, HTTPX, HTML/CSS/JS, TailwindCSS",
        "Multi-RPC payment checks with ERC20 / TRC20 transfer scanning (account-abstraction & DEX-routed)",
        "Security: rate-limiting, Cloudflare tunnel, anti-fraud timing checks",
        "Project structure: /backend, /assets, /pages, /scripts, /admin",
      ],
    },
  },
  {
    index: "06",
    category: "automations",
    badge: "AUTOMATION • FLODON",
    title: "Automated Email System",
    subtitle: "Client: Flodon",
    summary:
      "Handles routine outbound and follow-up emails automatically instead of manual sending.",
    features: [
      "Event-triggered email sequences",
      "Consistent outreach and lead follow-ups",
      "Eliminates repetitive manual inbox tasks",
    ],
    tags: ["Flodon", "Email Automation", "Lead Follow-Up"],
    modalDetails: {
      overview:
        "Built for client Flodon to automate recurring email workflows, lead follow-ups, and status notifications reliably without manual inbox overhead.",
      specsLabel: "Capabilities",
      specs: [
        "Event-triggered outbound and follow-up sequences",
        "Consistent timing and status notifications",
        "Zero manual copy-paste for routine client outreach",
      ],
    },
  },
  {
    index: "07",
    category: "automations",
    badge: "AUTOMATION • FLODON",
    title: "Automated WhatsApp Chatbot",
    subtitle: "Client: Flodon",
    summary:
      "Automatically replies to incoming WhatsApp messages, answers common questions, and handles initial lead flows without manual back-and-forth.",
    features: [
      "Always-on instant replies 24/7",
      "Structured conversation paths for FAQs",
      "Automated lead routing and follow-up",
    ],
    tags: ["Flodon", "WhatsApp Bot", "Lead Routing"],
    modalDetails: {
      overview:
        "Built for client Flodon to capture inquiries and respond on WhatsApp 24/7 while cutting down manual chat workload.",
      specsLabel: "Capabilities",
      specs: [
        "Instant 24/7 response to incoming WhatsApp inquiries",
        "Guided conversation flows for common questions and qualification",
        "Automated lead routing and follow-up triggers",
      ],
    },
  },
  {
    index: "08",
    category: "automations",
    badge: "AUTOMATION • FLODON",
    title: "Sales & Marketing Employee Pages",
    subtitle: "Client: Flodon",
    summary:
      "Dedicated pages for each sales and marketing team member tailored to their daily tasks and tracking.",
    features: [
      "Separate workspaces for sales vs. marketing staff",
      "Clearer daily task focus per role",
      "Less operational clutter across the team",
    ],
    tags: ["Flodon", "Internal Ops", "Role Workspaces"],
    modalDetails: {
      overview:
        "Built for client Flodon so individual sales and marketing team members have clean, role-specific pages to manage their daily workflows and tracking.",
      specsLabel: "Capabilities",
      specs: [
        "Role-tailored views separating sales and marketing workflows",
        "Focused daily task visibility and tracking",
        "Reduced operational noise for faster execution",
      ],
    },
  },
  {
    index: "09",
    category: "bots",
    badge: "BOT • BACKEND",
    title: "WhatsApp AI Receptionist (CarePlus Clinic)",
    subtitle: "wpbot.flodon.in",
    summary:
      "An automated WhatsApp front-desk assistant for a clinic that reads patient messages, replies naturally, books appointments on Google Calendar, and notifies the doctor.",
    features: [
      "Deduplication and per-user message queues with chat history",
      "AI responses & JSON booking actions via GPT-4o-mini (OpenRouter)",
      "Instant doctor WhatsApp alerts + Google Calendar syncing",
    ],
    tags: ["Node.js", "Express", "SQLite WAL", "GPT-4o-mini", "Evolution API", "Google Calendar"],
    modalDetails: {
      overview:
        "Production WhatsApp front-desk backend for CarePlus Clinic combining Next.js + Tailwind dashboard, SQLite WAL persistence, and Docker + Nginx + SSL deployment.",
      flow: [
        "Evolution API Webhook",
        "Express Server",
        "Parse & Dedupe",
        "Per-User Queue",
        "DB History + OpenRouter AI",
        "Reply / JSON Booking Action",
        "Google Calendar + Doctor WhatsApp Alert",
      ],
      endpoints: [
        "wpbot.flodon.in",
        "/webhook",
        "/auth/google",
        "/api/chats",
        "/api/appointments",
      ],
      specsLabel: "Full Stack",
      specs: [
        "Backend: Node.js, Express, SQLite WAL, OpenRouter (GPT-4o-mini)",
        "Integrations: Evolution API (WhatsApp), Google Calendar API",
        "Dashboard & Infra: Next.js + Tailwind, Docker + Nginx + SSL",
      ],
    },
  },
  {
    index: "10",
    category: "bots",
    badge: "BOT • BACKEND",
    title: "ExchangerBot (Crypto Arbiter)",
    subtitle: "Telegram Escrow & Exchange",
    summary:
      "A high-speed Telegram bot for automated USD ↔ crypto exchange and escrow workflows that stays fast under heavy concurrent traffic.",
    features: [
      "Cached price quotes (<100ms) with 25s blockchain node polling",
      "Strict state progression (Pending → Verifying → Completed) with DB locking",
      "Visual receipt generation + auto-recovery of unfinished tasks on restart",
    ],
    tags: ["Python 3.9+", "aiogram v3", "asyncio", "aiosqlite", "web3.py", "Pillow"],
    modalDetails: {
      overview:
        "High-concurrency Telegram exchange and escrow arbiter built on aiogram v3 and asyncio with cryptographic key handling, Pillow receipt rendering, and crash-safe state recovery.",
      specsLabel: "Benchmarks, Stack & Reliability",
      specs: [
        "Stack: Python 3.9+, aiogram v3, asyncio, aiosqlite, httpx, web3.py, eth-account, Pillow, cryptography",
        "Performance: <100ms cached quotes (60s refresh), <150ms callback response, 25s blockchain polling",
        "Concurrency & Hygiene: 30s lock garbage collection, 5m stale cart cleanup, FSM state assertions",
        "Recovery & Ops: lock_recovery.py orphan thread recovery and MaintenanceMiddleware",
      ],
    },
  },
];

const FILTERS: { id: "all" | BuildCategory; label: string; count: number }[] = [
  { id: "all", label: "All", count: 10 },
  { id: "client-sites", label: "Client Sites", count: 5 },
  { id: "automations", label: "Automations", count: 3 },
  { id: "bots", label: "Bots", count: 2 },
];

export function SelectedBuildsSection() {
  const [filter, setFilter] = useState<"all" | BuildCategory>("all");
  const [selected, setSelected] = useState<BuildItem | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const rulePathRef = useRef<SVGPathElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);
  const hasEnteredRef = useRef(false);

  const visibleBuilds =
    filter === "all" ? BUILDS : BUILDS.filter((b) => b.category === filter);

  const closeModal = useCallback(() => setSelected(null), []);

  /* ── Hero-style GSAP entrance on scroll (once, light, GPU-only) ── */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      hasEnteredRef.current = true;
      return;
    }

    let ctx: { revert: () => void } | undefined;

    (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const ruleEl = rulePathRef.current;
        if (ruleEl) {
          const len = ruleEl.getTotalLength();
          gsap.set(ruleEl, { strokeDasharray: len, strokeDashoffset: len });
        }

        gsap.set(headerRef.current, { opacity: 0, y: 22 });
        const cards = gridRef.current?.querySelectorAll(".build-card");
        if (cards?.length) {
          gsap.set(cards, { opacity: 0, y: 20 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            toggleActions: "play none none none",
          },
          onComplete: () => {
            hasEnteredRef.current = true;
          },
        });

        tl.to(headerRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
        });

        if (ruleEl) {
          tl.to(
            ruleEl,
            {
              strokeDashoffset: 0,
              duration: 0.75,
              ease: "power2.out",
            },
            "-=0.35",
          );
        }

        if (cards?.length) {
          tl.to(
            cards,
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.05,
              ease: "power3.out",
            },
            "-=0.45",
          );
        }
      }, sectionRef);
    })();

    return () => {
      ctx?.revert();
    };
  }, []);

  /* ── Snappy stagger when switching filter tabs ─────────────────── */
  useEffect(() => {
    if (!hasEnteredRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    (async () => {
      const { default: gsap } = await import("gsap");
      const cards = gridRef.current?.querySelectorAll(".build-card");
      if (!cards?.length) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.36,
          stagger: 0.04,
          ease: "power3.out",
        },
      );
    })();
  }, [filter]);

  /* ── Modal keyboard + scroll lock + lightweight entrance ────────── */
  useEffect(() => {
    if (!selected) return;

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      (async () => {
        const { default: gsap } = await import("gsap");
        if (modalCardRef.current) {
          gsap.fromTo(
            modalCardRef.current,
            { opacity: 0, y: 14, scale: 0.98 },
            { opacity: 1, y: 0, scale: 1, duration: 0.26, ease: "power3.out" },
          );
        }
      })();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected, closeModal]);

  return (
    <section
      ref={sectionRef}
      id="builds"
      className="border-t border-cream/10 px-6 py-24 sm:px-10 sm:py-32 md:px-14"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        {/* ── Header + Filter Tabs ─────────────────────────────────── */}
        <div
          ref={headerRef}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream-muted">
              03 / Selected Work
            </p>
            <h2 className="mt-4 font-display text-[clamp(3.2rem,6.5vw,5.75rem)] font-normal uppercase leading-[0.94] tracking-[0.015em] text-[#EDE9E0]">
              Selected Builds
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter builds by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`cursor-pointer border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "border-cream/50 bg-cream/10 text-[#EDE9E0]"
                      : "border-cream/10 bg-transparent text-cream-muted hover:border-cream/25 hover:text-cream/85"
                  }`}
                >
                  {f.label} ({f.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Hero-style SVG Hairline Rule ─────────────────────────── */}
        <svg
          aria-hidden
          viewBox="0 0 1200 12"
          preserveAspectRatio="none"
          className="mt-8 h-3 w-full overflow-visible"
        >
          <path
            ref={rulePathRef}
            d="M 0 6 L 1200 6"
            fill="none"
            stroke="rgba(237,233,224,0.16)"
            strokeWidth="1"
          />
        </svg>

        {/* ── Architectural Hairline Grid ──────────────────────────── */}
        <div
          ref={gridRef}
          className="mt-8 grid grid-cols-1 border-t border-l border-cream/10 md:grid-cols-2"
        >
          {visibleBuilds.map((item) => (
            <article
              key={item.index}
              className="build-card group relative flex flex-col justify-between border-r border-b border-cream/10 bg-obsidian p-6 transition-colors duration-200 hover:bg-[#151515] sm:p-8"
            >
              {/* Animated top hairline draw on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 h-px w-full origin-left scale-x-0 bg-cream/45 transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              <div>
                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs tracking-[0.16em] text-cream/45 transition-colors group-hover:text-cream/85">
                      {item.index}
                    </span>
                    <span className="h-3 w-px bg-cream/15" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cream-muted">
                      {item.badge}
                    </span>
                  </div>

                  {item.status ? (
                    <span className="border border-emerald-live/30 bg-emerald-live/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-live">
                      {item.status}
                    </span>
                  ) : item.subtitle ? (
                    <span className="font-mono text-[11px] text-cream/45">
                      {item.subtitle}
                    </span>
                  ) : null}
                </div>

                {/* Title & Summary */}
                <h3 className="mt-4 font-sans text-xl font-medium tracking-tight text-[#EDE9E0] sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-sans text-sm leading-[1.65] text-cream-muted">
                  {item.summary}
                </p>

                {/* Key Features */}
                <ul className="mt-5 space-y-2 border-t border-cream/10 pt-4">
                  {item.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 font-sans text-[13px] leading-[1.55] text-cream/75"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cream/45" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags + Action Row */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cream/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="border border-cream/10 bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-cream-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="cursor-pointer border border-cream/20 bg-transparent px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#EDE9E0] transition-all duration-200 hover:border-cream/50 hover:bg-cream/10"
                >
                  Inspect Build →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* ── Build Detail Modal ─────────────────────────────────────── */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="build-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={closeModal}
        >
          <div
            ref={modalCardRef}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-cream/20 bg-[#111111] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-cream/10 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs tracking-[0.16em] text-cream/50">
                    {selected.index}
                  </span>
                  <span className="h-3 w-px bg-cream/15" />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-cream-muted">
                    {selected.badge}
                  </span>
                  {selected.status && (
                    <span className="border border-emerald-live/30 bg-emerald-live/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-live">
                      {selected.status}
                    </span>
                  )}
                </div>

                <h3
                  id="build-modal-title"
                  className="mt-3 font-sans text-2xl font-medium tracking-tight text-[#EDE9E0]"
                >
                  {selected.title}
                </h3>
                {selected.subtitle && (
                  <p className="mt-1 font-mono text-xs text-cream-muted">
                    {selected.subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close build details"
                className="cursor-pointer border border-cream/15 px-2.5 py-1 font-mono text-xs text-cream-muted transition-colors hover:border-cream/40 hover:text-[#EDE9E0]"
              >
                ESC
              </button>
            </div>

            {/* Modal Body */}
            <div className="mt-5 space-y-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/45">
                  Overview
                </p>
                <p className="mt-2 font-sans text-sm leading-[1.7] text-cream/85 sm:text-[15px]">
                  {selected.modalDetails.overview}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/45">
                  Key Features
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selected.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 font-sans text-sm leading-[1.6] text-cream-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cream/50" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.modalDetails.flow && (
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/45">
                    System Flow
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border border-cream/10 bg-black/40 p-3">
                    {selected.modalDetails.flow.map((step, idx) => (
                      <div key={step} className="flex items-center gap-1.5">
                        <span className="border border-cream/15 bg-white/[0.03] px-2 py-1 font-mono text-[10.5px] text-cream/85">
                          {step}
                        </span>
                        {idx < selected.modalDetails.flow!.length - 1 && (
                          <span className="font-mono text-[10px] text-cream/35">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selected.modalDetails.specs && (
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/45">
                    {selected.modalDetails.specsLabel ?? "Architecture & Notes"}
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {selected.modalDetails.specs.map((spec) => (
                      <li
                        key={spec}
                        className="border border-cream/10 bg-white/[0.02] px-3 py-2 font-mono text-[11.5px] leading-[1.55] text-cream/80"
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selected.modalDetails.endpoints && (
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/45">
                    Endpoints & Host
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.modalDetails.endpoints.map((ep) => (
                      <span
                        key={ep}
                        className="border border-cream/15 bg-black/50 px-2.5 py-1 font-mono text-[11px] text-emerald-live/90"
                      >
                        {ep}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Stack Pills */}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/45">
                  Stack & Tags
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-cream/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-cream-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-7 flex items-center justify-between border-t border-cream/10 pt-5">
              {selected.url ? (
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-cream/25 bg-cream/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#EDE9E0] transition-colors hover:border-cream/50 hover:bg-cream/15"
                >
                  Visit {selected.subtitle} ↗
                </a>
              ) : (
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-cream/40">
                  {selected.status ?? "Private / Client Infrastructure"}
                </span>
              )}

              <button
                type="button"
                onClick={closeModal}
                className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.14em] text-cream-muted hover:text-[#EDE9E0]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
