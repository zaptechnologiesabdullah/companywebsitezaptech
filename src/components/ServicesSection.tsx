import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Globe,
  Smartphone,
  Palette,
  Wrench,
  PenTool,
  Megaphone,
  Search,
  BrainCircuit,
  Bot,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    icon: Globe,
    title: "Web Development",
    slug: "web-development",
    tag: "Custom Platforms",
    description:
      "Fast, conversion-focused websites and full-stack web applications architected for reliability and growth.",
  },
  {
    num: "02",
    icon: Smartphone,
    title: "Mobile App Development",
    slug: "mobile-app-development",
    tag: "iOS & Android",
    description:
      "Native and cross-platform Flutter & React Native mobile apps engineered for smooth everyday performance.",
  },
  {
    num: "03",
    icon: Bot,
    title: "AI-Powered Applications",
    slug: "ai-based-app",
    tag: "LLMs & Automation",
    description:
      "Practical AI copilots, workflow automation, and intelligent product features integrated into your stack.",
  },
  {
    num: "04",
    icon: BrainCircuit,
    title: "AI SaaS Platforms",
    slug: "ai-based-saas",
    tag: "Multi-Tenant SaaS",
    description:
      "Scalable multi-tenant SaaS architectures with billing, analytics, role-based access, and AI workflows.",
  },
  {
    num: "05",
    icon: Palette,
    title: "UI/UX Product Design",
    slug: "ui-ux-design",
    tag: "Design Systems",
    description:
      "Research-backed interfaces, interactive prototypes, and cohesive design systems that improve activation.",
  },
  {
    num: "06",
    icon: Search,
    title: "Technical SEO & Growth",
    slug: "seo",
    tag: "Organic Acquisition",
    description:
      "Technical SEO, structured data, and Core Web Vitals optimization built to capture high-intent search demand.",
  },
  {
    num: "07",
    icon: Megaphone,
    title: "Digital Marketing",
    slug: "digital-marketing",
    tag: "Performance",
    description:
      "Measurable acquisition campaigns and funnel optimization focused on qualified pipeline and ROI.",
  },
  {
    num: "08",
    icon: Wrench,
    title: "Maintenance & Support",
    slug: "website-maintenance",
    tag: "24/7 Reliability",
    description:
      "Proactive uptime monitoring, security patching, and continuous performance tuning after launch.",
  },
  {
    num: "09",
    icon: PenTool,
    title: "Brand & Graphic Design",
    slug: "graphic-design",
    tag: "Visual Identity",
    description:
      "Distinctive brand identities, visual guidelines, and marketing collateral that command buyer trust.",
  },
];

const defaults = {
  title: "End-to-End Engineering & Digital Services",
  description:
    "Engage Zap Technologies for a single specialist discipline or a complete product team from architecture through post-launch growth.",
};

const ServicesSection = () => {
  const { data: content } = useQuery({
    queryKey: ["public-site-content", "services"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("content")
        .eq("section_key", "services")
        .maybeSingle();
      if (error) throw error;
      return data?.content as Record<string, string> | null;
    },
    staleTime: 5 * 60 * 1000,
  });

  const title = content?.title || defaults.title;
  const description = content?.description || defaults.description;

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-background text-foreground border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-7 bg-brand-gold" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-dark">
                01 / Capabilities
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-[1.12]">
              {title}
            </h2>
          </div>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-md">
            {description}
          </p>
        </div>

        {/* Clean 3x3 Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.24) }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex flex-col justify-between h-full rounded-xl border border-border bg-card p-6 sm:p-7 transition-all duration-200 hover:border-brand-navy/45 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-steel-light text-brand-navy group-hover:bg-brand-navy group-hover:text-white transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {service.num}
                      </span>
                    </div>

                    <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-gold-dark mb-2">
                      {service.tag}
                    </span>

                    <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-brand-navy transition-colors mb-2.5">
                      {service.title}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/80 flex items-center justify-between text-xs font-semibold text-brand-navy">
                    <span>Explore service</span>
                    <ArrowUpRight className="w-4 h-4 text-brand-steel group-hover:text-brand-gold-dark group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Buyer CTA Row */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-border bg-secondary px-6 py-5">
          <div>
            <p className="text-sm sm:text-base font-semibold text-foreground">
              Need a custom scope or dedicated engineers?
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Compare engagement models or request a transparent milestone estimate.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none rounded-md h-10 px-5 border-border bg-background text-foreground hover:border-brand-navy"
              asChild
            >
              <Link to="/pricing">View Pricing</Link>
            </Button>
            <Button
              size="sm"
              className="flex-1 sm:flex-none rounded-md h-10 px-5 bg-brand-navy hover:bg-brand-navy-mid text-white gap-1.5"
              asChild
            >
              <Link to="/services">
                <span>All Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
