import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Bell,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Cloud,
  Zap,
  ShieldCheck,
  Layers,
  Bot,
  Code,
  Check,
  X,
  Mail,
  User,
  Clock,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { useToast } from "@/hooks/use-toast";
import { SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: "AI Tools" | "SaaS Platforms" | "Cloud Tools" | "Developer Utilities";
  status: "Private Beta" | "In Active Development" | "Internal Alpha" | "Pre-Launch";
  estimatedRelease: string;
  icon: LucideIcon;
  badgeText: string;
  features: string[];
  techStack: string[];
  targetAudience: string;
  highlights: string;
  featured?: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: "zapflow-ai",
    name: "ZapFlow AI",
    tagline: "Autonomous AI Workflow & Multi-Agent Orchestration Platform",
    description:
      "ZapFlow AI enables businesses to build, deploy, and monitor autonomous AI agents that handle customer support, data extraction, workflow automation, and operational tasks reliably.",
    category: "AI Tools",
    status: "Private Beta",
    estimatedRelease: "Q4 2026",
    icon: Bot,
    badgeText: "Private Beta • Early Access",
    featured: true,
    features: [
      "Visual drag-and-drop AI workflow builder",
      "Multi-agent collaboration & persistent memory",
      "Native integrations with Slack, HubSpot, Zapier & Webhooks",
      "Enterprise security, role-based access & audit logging",
    ],
    techStack: ["Python", "FastAPI", "React", "PGVector", "LLM APIs"],
    targetAudience: "Startups, Agencies, SaaS Founders, and Operations Teams",
    highlights: "Cut repetitive operational overhead with auditable multi-agent workflows.",
  },
  {
    id: "zapscale-crm",
    name: "ZapScale CRM",
    tagline: "AI-Assisted Lead Scoring & Agency Relationship Hub",
    description:
      "Built specifically for digital agencies and B2B teams. ZapScale CRM automates lead enrichment, deal pipelines, and client onboarding with clear revenue visibility.",
    category: "SaaS Platforms",
    status: "In Active Development",
    estimatedRelease: "Q1 2027",
    icon: Zap,
    badgeText: "In Development",
    features: [
      "Automated lead enrichment & company intelligence",
      "Multi-stage sales pipeline with Kanban management",
      "Automated proposal generation & e-signatures",
      "Built-in WhatsApp & email follow-up sequences",
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Redis"],
    targetAudience: "Digital Agencies, B2B SaaS, and Consulting Teams",
    highlights: "Engage high-intent prospects faster with unified pipeline automation.",
  },
  {
    id: "zapdeploy-cloud",
    name: "ZapDeploy Cloud",
    tagline: "Zero-Config Serverless DevOps & Automated CI/CD",
    description:
      "Eliminate server configuration bottlenecks. ZapDeploy provides automated cloud deployments, managed SSL, and preview environments for React, Node, and Python services.",
    category: "Cloud Tools",
    status: "Internal Alpha",
    estimatedRelease: "Q1 2027",
    icon: Cloud,
    badgeText: "Internal Alpha",
    features: [
      "Git push-to-deploy for full-stack applications",
      "Automated SSL certificates & custom domain routing",
      "Global edge caching & instant rollbacks",
      "Real-time resource monitoring & log streaming",
    ],
    techStack: ["Go", "Docker", "Kubernetes", "AWS", "TypeScript"],
    targetAudience: "Software Engineers, DevOps Leads, and Product Teams",
    highlights: "Ship staging and production environments in under a minute.",
  },
  {
    id: "zapanalytics-pro",
    name: "ZapAnalytics Pro",
    tagline: "Privacy-First Real-Time Web & Product Analytics",
    description:
      "Lightweight, privacy-respecting website and product analytics that deliver clear conversion insights without intrusive tracking cookies.",
    category: "SaaS Platforms",
    status: "Pre-Launch",
    estimatedRelease: "Q2 2027",
    icon: Layers,
    badgeText: "Pre-Launch",
    features: [
      "No cookie banner required (GDPR & CCPA compliant)",
      "Lightweight tracking script (< 1KB footprint)",
      "Real-time event tracking & conversion funnels",
      "Custom goals & scheduled executive digests",
    ],
    techStack: ["ClickHouse", "Rust", "React", "TypeScript"],
    targetAudience: "E-commerce Brands, SaaS Founders, and Growth Teams",
    highlights: "Measure visitor behavior accurately without sacrificing user privacy.",
  },
  {
    id: "zapdesk-support",
    name: "ZapDesk AI Support",
    tagline: "Knowledge-Grounded AI Helpdesk & Ticket Resolution",
    description:
      "Train a support assistant on your documentation, FAQs, and internal guides to resolve routine customer inquiries around the clock with clean human handoff.",
    category: "AI Tools",
    status: "In Active Development",
    estimatedRelease: "Q2 2027",
    icon: Cpu,
    badgeText: "In Development",
    features: [
      "Auto-syncs with live documentation, PDFs & help centers",
      "Seamless human-in-the-loop agent escalation",
      "Multilingual support with automatic detection",
      "White-label branding & lightweight embed widget",
    ],
    techStack: ["Python", "LangChain", "React", "PostgreSQL"],
    targetAudience: "E-commerce Stores, SaaS Platforms, and Support Teams",
    highlights: "Deliver instant, accurate answers 24/7 while keeping humans in control.",
  },
  {
    id: "zapcommerce-core",
    name: "ZapCommerce Core",
    tagline: "Headless High-Speed Commerce Engine for Next.js",
    description:
      "A developer-first headless commerce foundation engineered for fast checkouts, multi-currency billing, and clean ERP or API integrations.",
    category: "Developer Utilities",
    status: "Pre-Launch",
    estimatedRelease: "Q3 2027",
    icon: Code,
    badgeText: "Blueprint Phase",
    features: [
      "Fast storefront rendering with Next.js App Router",
      "Stripe, PayPal, and regional payment gateway SDKs",
      "Multi-currency catalogs & localized pricing",
      "Automated tax calculation & invoice generation",
    ],
    techStack: ["TypeScript", "Next.js", "GraphQL", "Stripe API"],
    targetAudience: "E-commerce Teams, Retail Brands, and Agencies",
    highlights: "Increase checkout conversion by removing storefront latency.",
  },
];

const CATEGORIES = ["All Products", "AI Tools", "SaaS Platforms", "Cloud Tools", "Developer Utilities"];

const STANDARDS = [
  {
    icon: Cpu,
    title: "AI-Native Architecture",
    description:
      "Practical automation built into core workflows so teams eliminate repetitive manual work without fragile glue code.",
  },
  {
    icon: Zap,
    title: "Production Performance",
    description:
      "Engineered with proven modern stacks—React, Next.js, Go, and Python—for predictable latency and high uptime.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description:
      "Role-based access control, encrypted data handling, and auditable cloud infrastructure built in from day one.",
  },
];

const Products = () => {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistName, setWaitlistName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);

  const seoConfig = useMemo(() => {
    const origin = SITE_ORIGIN;
    const url = `${origin}/products`;
    return {
      title: "AI Software & SaaS Products Ecosystem | Zap Technologies",
      description:
        "Explore Zap Technologies' upcoming SaaS and AI product suite: ZapFlow AI, ZapScale CRM, ZapDeploy Cloud, ZapAnalytics Pro, ZapDesk AI Support, and ZapCommerce Core.",
      keywords: [
        "Zap Technologies products",
        "ZapFlow AI",
        "AI workflow orchestration",
        "agency CRM SaaS",
        "serverless DevOps platform",
        "privacy-first web analytics",
      ],
      canonical: url,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "website" as const,
      ogImage: `${origin}/logo.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ItemList",
            "@id": `${url}#products`,
            name: "Zap Technologies Software & SaaS Products",
            itemListElement: PRODUCTS.map((p, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              item: {
                "@type": "SoftwareApplication",
                name: p.name,
                applicationCategory: p.category,
                operatingSystem: "Web, Cloud",
                description: p.description,
                creator: {
                  "@type": "Organization",
                  name: "Zap Technologies",
                  url: origin,
                },
              },
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
              { "@type": "ListItem", position: 2, name: "Products", item: url },
            ],
          },
        ],
      },
    };
  }, []);

  useSeoHead(seoConfig);

  const filteredProducts =
    selectedCategory === "All Products"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const featuredProduct = PRODUCTS.find((p) => p.featured) || PRODUCTS[0];

  const handleJoinWaitlist = (e: React.FormEvent, productName?: string) => {
    e.preventDefault();
    if (!waitlistEmail || !waitlistEmail.includes("@")) {
      toast({
        title: "Please enter a valid email",
        description: "We need a valid work email address to send early access invites.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const target = productName ? `for ${productName}` : "for Zap Technologies Products";
      toast({
        title: "You're on the Early Access List",
        description: `Thank you${waitlistName ? `, ${waitlistName}` : ""}! We've registered ${waitlistEmail} ${target}.`,
      });
      setWaitlistEmail("");
      setWaitlistName("");
      setActiveModalProduct(null);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 bg-brand-navy-dark text-white border-b border-white/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-brand-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
                Zap Product Ecosystem • Early Access
              </span>
              <span className="h-px w-8 bg-brand-gold" />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Software &amp; SaaS Products Built for Modern Teams
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
              Alongside client engineering, we are building focused AI workflow tools, agency SaaS platforms, and cloud utilities. Join early access to test releases first.
            </p>

            {/* Quick Email Waitlist */}
            <div className="mt-10 max-w-lg mx-auto">
              <form
                onSubmit={handleJoinWaitlist}
                className="flex flex-col sm:flex-row gap-2.5 p-2 bg-white/5 border border-white/15 rounded-xl"
              >
                <Input
                  type="email"
                  placeholder="Enter your work email..."
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  className="bg-transparent border-none text-white placeholder:text-white/50 focus-visible:ring-0 focus-visible:ring-offset-0 px-4 h-11"
                  required
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-11 px-6 rounded-lg bg-brand-gold hover:bg-brand-gold/90 text-brand-navy-dark font-semibold shrink-0 border-none"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-brand-navy-dark border-t-transparent rounded-full animate-spin" />
                      Joining...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Bell className="w-4 h-4" />
                      Get Early Access
                    </span>
                  )}
                </Button>
              </form>
              <p className="text-xs text-white/60 mt-3 flex items-center justify-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-gold-light" />
                <span>No spam. Direct beta invitations and release notes only.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Product Spotlight */}
      <section className="py-16 md:py-24 bg-secondary border-b border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Flagship Release
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-background border border-border rounded-2xl p-6 sm:p-10 shadow-sm">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-md bg-brand-gold-soft border border-brand-gold/30 text-brand-gold-dark text-xs font-semibold uppercase tracking-wider">
                  {featuredProduct.badgeText}
                </span>
                <span className="px-3 py-1 rounded-md bg-brand-steel-light border border-border text-brand-navy text-xs font-semibold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-brand-steel" />
                  Target: {featuredProduct.estimatedRelease}
                </span>
              </div>

              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
                  <span className="w-11 h-11 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                    <featuredProduct.icon className="w-5 h-5" />
                  </span>
                  {featuredProduct.name}
                </h2>
                <p className="text-brand-navy font-medium text-base sm:text-lg">
                  {featuredProduct.tagline}
                </p>
              </div>

              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {featuredProduct.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {featuredProduct.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-brand-navy shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button
                  onClick={() => setActiveModalProduct(featuredProduct)}
                  size="lg"
                  className="rounded-lg bg-brand-navy hover:bg-brand-navy-mid text-white font-semibold px-7 gap-2"
                >
                  <span>Request Beta Access</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-lg border-border text-foreground hover:bg-secondary"
                  asChild
                >
                  <Link to="/contact">Discuss Custom Deployment</Link>
                </Button>
              </div>
            </div>

            {/* Structured Product Spec Sheet */}
            <div className="lg:col-span-5">
              <div className="bg-brand-navy-dark text-white rounded-xl p-6 sm:p-7 border border-white/10 space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold-light">
                      Product Architecture
                    </p>
                    <h3 className="text-lg font-bold text-white mt-0.5">
                      {featuredProduct.name} Spec
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded text-[11px] font-semibold bg-white/10 text-brand-gold-light border border-white/10">
                    {featuredProduct.status}
                  </span>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between gap-4">
                    <span className="text-white/65">Category</span>
                    <span className="text-white font-medium">{featuredProduct.category}</span>
                  </div>
                  <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between gap-4">
                    <span className="text-white/65">Built For</span>
                    <span className="text-white font-medium text-right">Startups &amp; Agencies</span>
                  </div>
                  <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between gap-4">
                    <span className="text-white/65">Target Release</span>
                    <span className="text-brand-gold-light font-semibold">
                      {featuredProduct.estimatedRelease}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <p className="text-[11px] uppercase tracking-wider text-white/55 font-semibold mb-2.5">
                    Core Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {featuredProduct.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-white/10 text-white/90 px-2.5 py-1 rounded font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Products Grid */}
      <section className="py-20 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Product Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Upcoming Product Catalog
            </h2>
            <p className="text-muted-foreground text-base">
              Focused software tools engineered to solve operational, analytics, and deployment bottlenecks.
            </p>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    selectedCategory === category
                      ? "bg-brand-navy text-white"
                      : "bg-secondary text-muted-foreground border border-border hover:text-foreground hover:border-brand-steel"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, idx) => {
              const IconComp = product.icon;
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-background rounded-2xl border border-border hover:border-brand-navy/40 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
                >
                  <div className="p-6 space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-brand-steel-light border border-border flex items-center justify-center text-brand-navy shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-md bg-secondary border border-border text-[11px] font-semibold text-muted-foreground">
                        {product.estimatedRelease}
                      </span>
                    </div>

                    <div>
                      <div className="mb-2">
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded ${
                            product.featured
                              ? "bg-brand-gold-soft text-brand-gold-dark border border-brand-gold/30"
                              : "bg-brand-steel-light text-brand-navy"
                          }`}
                        >
                          {product.badgeText}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-1">{product.name}</h3>
                      <p className="text-xs font-medium text-brand-steel">{product.tagline}</p>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {product.description}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-border">
                      {product.features.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-foreground/90">
                          <Check className="w-3.5 h-3.5 text-brand-gold-dark shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Button
                      onClick={() => setActiveModalProduct(product)}
                      className="w-full rounded-lg bg-brand-navy hover:bg-brand-navy-mid text-white font-semibold text-sm h-11 gap-1.5"
                    >
                      <span>Join Early Access</span>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Standards */}
      <section className="py-20 bg-secondary border-t border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Engineering Standard
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Built to Production Standards
            </h2>
            <p className="text-muted-foreground text-base">
              Every product we ship follows the same architecture, performance, and security discipline we bring to client software.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STANDARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 rounded-2xl bg-background border border-border"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-steel-light text-brand-navy flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />

      {/* Product Early Access Modal */}
      <AnimatePresence>
        {activeModalProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy-dark/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="bg-background rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-border relative"
            >
              <button
                onClick={() => setActiveModalProduct(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 bg-brand-navy-dark text-white border-b border-white/10">
                <div className="flex items-center gap-2.5 mb-2">
                  <activeModalProduct.icon className="w-5 h-5 text-brand-gold-light" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold-light">
                    {activeModalProduct.estimatedRelease} • {activeModalProduct.status}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white">{activeModalProduct.name}</h3>
                <p className="text-xs text-white/75 mt-1">{activeModalProduct.tagline}</p>
              </div>

              <div className="p-6 space-y-5">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-foreground">Request Early Beta Access</h4>
                  <p className="text-xs text-muted-foreground">
                    Reserve your spot when private beta access opens for {activeModalProduct.name}.
                  </p>
                </div>

                <form
                  onSubmit={(e) => handleJoinWaitlist(e, activeModalProduct.name)}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
                      <Input
                        type="text"
                        placeholder="John Doe"
                        value={waitlistName}
                        onChange={(e) => setWaitlistName(e.target.value)}
                        className="pl-9 text-sm rounded-lg border-border"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Work Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
                      <Input
                        type="email"
                        placeholder="john@company.com"
                        value={waitlistEmail}
                        onChange={(e) => setWaitlistEmail(e.target.value)}
                        className="pl-9 text-sm rounded-lg border-border"
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-lg bg-brand-navy hover:bg-brand-navy-mid text-white font-semibold h-11 text-sm"
                  >
                    {isSubmitting
                      ? "Registering..."
                      : `Reserve Beta Slot for ${activeModalProduct.name}`}
                  </Button>
                </form>

                <div className="p-4 bg-secondary rounded-xl border border-border space-y-2">
                  <p className="text-[11px] font-bold text-brand-gold-dark uppercase tracking-wider">
                    Highlights
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {activeModalProduct.highlights}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeModalProduct.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] bg-background border border-border text-foreground px-2 py-0.5 rounded font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;
