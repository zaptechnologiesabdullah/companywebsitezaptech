import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Clock, CheckCircle2, Copy, Check } from "lucide-react";

const defaults = {
  heading: "Ready to Build Software That",
  heading_accent: "Moves Your Business Forward?",
  description:
    "Tell us what you're building. You'll get a clear technical approach, realistic timeline, and itemized milestone estimate within 24 hours.",
  button_text: "Book a Free Strategy Call",
  button_link: "/contact",
};

const CTASection = () => {
  const [copied, setCopied] = useState(false);

  const { data: content } = useQuery({
    queryKey: ["public-site-content", "cta"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("content")
        .eq("section_key", "cta")
        .maybeSingle();
      if (error) throw error;
      return data?.content as Record<string, string> | null;
    },
    staleTime: 5 * 60 * 1000,
  });

  const heading = content?.heading || defaults.heading;
  const headingAccent = content?.heading_accent || defaults.heading_accent;
  const description = content?.description || defaults.description;
  const buttonText = content?.button_text || defaults.button_text;
  const buttonLink = content?.button_link || defaults.button_link;

  const email = "zaptechnologies.online@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="cta"
      className="py-20 sm:py-28 bg-brand-navy-dark text-white relative"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Meta Rule */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/10 mb-12">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-7 bg-brand-gold-light" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light">
              07 / Start a Project
            </span>
          </div>
          <span className="text-xs sm:text-sm text-slate-400">
            Multan, Pakistan &middot; Serving Clients Worldwide
          </span>
        </div>

        {/* Main CTA Copy */}
        <div className="max-w-4xl">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
            {heading}{" "}
            <span className="text-brand-gold-light">{headingAccent}</span>
          </h2>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
            {description}
          </p>
        </div>

        {/* Action Buttons + Quick-Copy Email */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <Button
              size="lg"
              className="rounded-md px-7 h-12 text-sm sm:text-base font-semibold bg-brand-gold hover:bg-brand-gold-light text-brand-navy-dark transition-colors group"
              asChild
            >
              <Link to={buttonLink} className="inline-flex items-center justify-center gap-2">
                <span>{buttonText}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="rounded-md px-7 h-12 text-sm sm:text-base font-semibold border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white transition-colors"
              asChild
            >
              <Link to="/pricing">View Pricing &amp; Plans</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="text-sm sm:text-base font-medium text-slate-200 hover:text-brand-gold-light transition-colors"
            >
              {email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:border-brand-gold/50 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-brand-gold-light" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Assurances */}
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm font-medium text-slate-300">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-brand-gold-light" />
            2–4 Week MVP Delivery
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-brand-gold-light" />
            85+ Shipped Products
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-brand-gold-light" />
            100% Source Code Ownership
          </span>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
