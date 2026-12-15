import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { clientLogos } from "@/data/clientData";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import portfolio1 from "@/assets/portfolio-1.png";
import portfolio2 from "@/assets/portfolio-2.png";
import portfolio3 from "@/assets/portfolio-3.png";
import portfolio4 from "@/assets/portfolio-4.png";
import portfolio5 from "@/assets/portfolio-5.png";

const defaults = {
  subheadline:
    "We partner with founders and enterprises to architect, design, and ship custom web platforms, mobile apps, and AI software on clear milestones.",
  cta_text: "Start a Project",
  cta_link: "/contact",
};

interface ShowcaseItem {
  id: string;
  index: string;
  discipline: string;
  projectTitle: string;
  summary: string;
  outcome: string;
  stack: string;
  image: string;
  href: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: "web",
    index: "01",
    discipline: "Web",
    projectTitle: "Luxora Multi-Vendor Marketplace",
    summary: "200+ boutique brands unified with automated payouts & real-time inventory sync.",
    outcome: "$1.2M Q1 GMV · 200+ Vendors",
    stack: "React · TypeScript · GraphQL · Stripe",
    image: portfolio2,
    href: "/portfolio",
  },
  {
    id: "mobile",
    index: "02",
    discipline: "Mobile",
    projectTitle: "GreenLeaf Same-Day Commerce",
    summary: "Subscription-first mobile commerce with zone-based delivery scheduling.",
    outcome: "65% Weekly Retention · 95% On-Time",
    stack: "Flutter · Next.js · Redis · Maps API",
    image: portfolio3,
    href: "/portfolio",
  },
  {
    id: "ai-saas",
    index: "03",
    discipline: "AI & SaaS",
    projectTitle: "EduSpark Enterprise LMS",
    summary: "Auto-scaling learning & AI grading platform built for 15,000+ concurrent students.",
    outcome: "99.9% Peak Uptime · -60% Grading Time",
    stack: "React · Python · WebRTC · AWS",
    image: portfolio5,
    href: "/portfolio",
  },
  {
    id: "ui-ux",
    index: "04",
    discipline: "UI/UX",
    projectTitle: "PropVault Real Estate Portal",
    summary: "Map-first property discovery with instant search filters and 3D virtual tours.",
    outcome: "-70% Search Time · +45% Agent Leads",
    stack: "Design System · Elasticsearch · Mapbox",
    image: portfolio4,
    href: "/portfolio",
  },
  {
    id: "cloud",
    index: "05",
    discipline: "Cloud",
    projectTitle: "Retail High-Traffic Architecture",
    summary: "Cloud-native commerce rebuild engineered for zero-downtime peak surges.",
    outcome: "+30% Q1 Revenue · -50% Bounce Rate",
    stack: "React · Node.js · AWS Load Balancing",
    image: portfolio1,
    href: "/portfolio",
  },
];

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { data: content } = useQuery({
    queryKey: ["public-site-content", "hero"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("content")
        .eq("section_key", "hero")
        .maybeSingle();
      if (error) throw error;
      return data?.content as Record<string, string> | null;
    },
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const subheadline = content?.subheadline || defaults.subheadline;
  const ctaText = content?.cta_text || defaults.cta_text;
  const ctaLink = content?.cta_link || defaults.cta_link;
  const activeItem = showcaseItems[activeIndex];

  const lineTransition = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="top"
      className="relative min-h-[94svh] flex flex-col justify-between bg-brand-navy-dark text-white overflow-x-clip border-b border-white/10"
    >
      {/* Subtle Architectural Hairline Grid Overlay (Zero Blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Main Canvas — generous top padding for floating header */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 flex-1 flex flex-col justify-between">
        {/* Monumental Full-Width Editorial Display Headline */}
        <div className="pt-2 pb-10 sm:pb-12 lg:pb-14">
          <h1 className="font-display font-bold uppercase text-white leading-[0.95] tracking-[-0.035em] text-[clamp(2.55rem,7.2vw,6.4rem)]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={lineTransition(0.04)}
              >
                We Engineer
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={lineTransition(0.14)}
              >
                Digital Systems That{" "}
                <span className="font-serif italic font-normal normal-case tracking-[-0.01em] text-brand-gold-light">
                  scale
                </span>
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-slate-300"
                initial={prefersReducedMotion ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={lineTransition(0.24)}
              >
                Without Compromise.
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Asymmetric Editorial Lower Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-white/10 pt-8 sm:pt-10 gap-10 lg:gap-0 items-start">
          {/* Left Deck (5 cols): Buyer Pitch, Primary CTAs & Proof Ledger */}
          <div className="lg:col-span-5 lg:pr-10 lg:border-r lg:border-white/10 flex flex-col justify-between">
            <div>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-md">
                {subheadline}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-xl px-7 h-12 text-sm sm:text-base font-semibold bg-brand-gold hover:bg-brand-gold-light text-brand-navy-dark transition-colors group"
                >
                  <Link to={ctaLink} className="inline-flex items-center justify-center gap-2">
                    <span>{ctaText}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-xl px-6 h-12 text-sm sm:text-base font-medium border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white hover:border-brand-gold-light/60 transition-colors"
                >
                  <a href="#work" className="inline-flex items-center justify-center gap-2">
                    <span>Selected Work</span>
                    <ArrowDown className="w-4 h-4 text-brand-gold-light" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Inline Proof Strip */}
            <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-3 gap-4">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  85+
                </div>
                <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-slate-400 mt-1">
                  Shipped
                </div>
              </div>
              <div className="border-l border-white/10 pl-4">
                <div className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  150+
                </div>
                <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-slate-400 mt-1">
                  Clients
                </div>
              </div>
              <div className="border-l border-white/10 pl-4">
                <div className="font-display text-2xl sm:text-3xl font-bold text-brand-gold-light tracking-tight">
                  2–4 Wk
                </div>
                <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-slate-400 mt-1">
                  MVP Launch
                </div>
              </div>
            </div>

            {/* Verified Agency Profiles */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 mb-3">
                Verified Agency Profiles
              </div>
              <div className="flex flex-wrap items-stretch gap-2.5">
                {/* 1. TechBehemoths Verified Badge */}
                <a
                  href="https://techbehemoths.com/company/zap-technologies-studio"
                  target="_blank"
                  rel="noopener"
                  data-techbehemoths-verification
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 hover:border-brand-gold/50 hover:bg-white/[0.08] transition-all"
                >
                  <img
                    src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg"
                    alt="TechBehemoths Verification"
                    className="h-7 sm:h-8 w-auto"
                  />
                </a>

                {/* 2. Google Business Profile */}
                <div className="inline-flex min-h-[52px] items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 sm:w-6 sm:h-6 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                    />
                    <path
                      fill="#34A853"
                      d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                    />
                  </svg>
                  <div className="leading-tight">
                    <div className="text-xs sm:text-[13px] font-bold text-white">Google</div>
                    <div className="text-[10px] sm:text-[11px] font-medium text-brand-gold-light/90">
                      Business Profile
                    </div>
                  </div>
                </div>

                {/* 3. LinkedIn Business Profile */}
                <div className="inline-flex min-h-[52px] items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 sm:w-6 sm:h-6 shrink-0"
                    aria-hidden="true"
                  >
                    <rect width="24" height="24" rx="4" fill="#0A66C2" />
                    <path
                      fill="#FFFFFF"
                      d="M7.52 9.48v9.04H4.51V9.48h3.01zm-1.5-4.78a1.75 1.75 0 110 3.5 1.75 1.75 0 010-3.5zm13.47 8.46v5.36h-3v-4.99c0-1.25-.45-2.11-1.57-2.11-.86 0-1.37.58-1.59 1.14-.08.2-.1.48-.1.76v5.2h-3s.04-8.44 0-9.04h3v1.28c.4-.62 1.11-1.5 2.71-1.5 1.98 0 3.55 1.29 3.55 4.07v-.17z"
                    />
                  </svg>
                  <div className="leading-tight">
                    <div className="text-xs sm:text-[13px] font-bold text-white">LinkedIn</div>
                    <div className="text-[10px] sm:text-[11px] font-medium text-brand-gold-light/90">
                      Business Profile
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Deck (7 cols): Clean Stacked Interactive Work Switcher */}
          <div
            className="lg:col-span-7 lg:pl-10 min-w-0"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Compact Wrapping Capability Pills — zero scrollbar, zero clipping */}
            <div
              role="tablist"
              aria-label="Featured capabilities and shipped work"
              className="flex flex-wrap items-center gap-2 pb-4 mb-5 border-b border-white/10"
            >
              {showcaseItems.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsPaused(true);
                    }}
                    className={`inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                      selected
                        ? "bg-white/10 border-brand-gold-light/70 text-white font-semibold"
                        : "bg-white/[0.02] border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/25"
                    }`}
                  >
                    <span>{item.discipline}</span>
                  </button>
                );
              })}
            </div>

            {/* Vertical Stacked Showcase Card — zero image/text overlap at any width */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="rounded-xl border border-white/15 bg-white/[0.03] overflow-hidden"
              >
                {/* Full-Width Top Visual Frame */}
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-brand-navy border-b border-white/10">
                  <img
                    src={activeItem.image}
                    alt={activeItem.projectTitle}
                    className="block w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-gold-light bg-brand-navy-dark/90 backdrop-blur-sm border border-white/15 px-3 py-1 rounded-md">
                      {activeItem.outcome}
                    </span>
                  </div>
                </div>

                {/* Cleanly Separated Details Block Below Image */}
                <div className="p-5 sm:p-6 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-gold-light">
                        Featured Case Study
                      </span>
                      <h2 className="mt-1.5 font-display text-lg sm:text-xl font-bold text-white leading-snug">
                        {activeItem.projectTitle}
                      </h2>
                    </div>

                    <Link
                      to={activeItem.href}
                      className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold-light hover:text-white transition-colors group sm:mt-5"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>

                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {activeItem.summary}
                  </p>

                  <div className="mt-4 pt-4 border-t border-white/10 font-mono text-[11px] text-slate-400">
                    {activeItem.stack}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom High-Visibility Client Trust Strip */}
      <div className="relative z-10 border-t border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
              Trusted Across 12+ Industries
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3 w-full">
            {clientLogos.map((client) => (
              <div
                key={client.name}
                className="h-12 sm:h-14 rounded-xl bg-white/95 border border-white/25 shadow-sm overflow-hidden flex items-center justify-center px-2 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  className="w-[132px] sm:w-[140px] lg:w-full h-auto max-w-none scale-[1.28] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
