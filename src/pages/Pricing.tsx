import { useState, useRef, useMemo } from "react";
import { Link as RouterLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import {
  Check,
  Star,
  Send,
  CreditCard,
  Clock,
  DollarSign,
  ChevronDown,
  ChevronUp,
  Globe,
  Smartphone,
  Headphones,
  Loader2,
  Paperclip,
  Link2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { useToast } from "@/hooks/use-toast";
import { API_BASE_URL, SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const fallbackWebPackages = [
  {
    name: "Starter Web",
    description: "Best for small businesses, MVPs & landing pages",
    price: "From $100",
    delivery_time: "3–5 days",
    features: [
      "1–3 responsive pages",
      "Mobile & tablet friendly layout",
      "Fast contact form integration",
      "Foundational SEO setup",
      "High-speed optimization",
      "1 revision round",
    ],
    sort_order: 0,
  },
  {
    name: "Business Growth",
    description: "For startups and growing digital brands",
    price: "$300 – $600",
    delivery_time: "5–10 days",
    features: [
      "Up to 7 custom pages",
      "Interactive UI/UX design",
      "Mobile & speed optimized",
      "On-page SEO optimization",
      "CMS / Admin dashboard setup",
      "Google Analytics & pixel tracking",
      "3 revision rounds",
    ],
    sort_order: 1,
  },
  {
    name: "Enterprise Pro",
    description: "Full-scale custom platform & e-commerce",
    price: "$900 – $1,500",
    delivery_time: "10–20 days",
    features: [
      "Up to 15 pages / custom modules",
      "Full custom UI/UX design system",
      "Advanced SEO architecture",
      "E-commerce & payment gateways",
      "Database & API integrations",
      "99.9% uptime & security hardening",
      "Unlimited revisions",
    ],
    sort_order: 2,
  },
];

const fallbackMobilePackages = [
  {
    name: "Starter App",
    description: "Perfect for lightweight mobile MVPs",
    price: "From $150",
    delivery_time: "2–3 weeks",
    features: [
      "Single platform (iOS or Android)",
      "Clean modern UI/UX design",
      "Core features (1–3 screens)",
      "App Store submission guidance",
      "1 revision round",
    ],
    sort_order: 0,
  },
  {
    name: "Business App",
    description: "For high-engagement mobile products",
    price: "$400 – $700",
    delivery_time: "3–6 weeks",
    features: [
      "Cross-platform (iOS & Android)",
      "Custom interactive design",
      "Up to 5 feature screens",
      "Push notifications & backend API",
      "In-app analytics integration",
      "3 revision rounds",
    ],
    sort_order: 1,
  },
  {
    name: "Professional App",
    description: "Enterprise-grade mobile applications",
    price: "$900 – $1,500+",
    delivery_time: "6–10 weeks",
    features: [
      "Universal iOS & Android (Flutter/React Native)",
      "Full design system & branding",
      "User auth, database & real-time sync",
      "Payment gateway & subscriptions",
      "Admin control dashboard",
      "Unlimited revisions",
    ],
    sort_order: 2,
  },
];

const fallbackConsultingPackages = [
  {
    name: "Hourly Advisory",
    price: "$12/hour",
    description: "Flexible technical advice, code reviews, and strategy sessions on demand.",
    features: [
      "1-on-1 Senior engineering consultation",
      "Codebase & architecture review",
      "Fast turnaround & flexible hours",
    ],
    delivery_time: null,
    sort_order: 0,
  },
  {
    name: "Strategic Roadmap",
    price: "Custom Quote",
    description: "End-to-end technical auditing, software scoping, and full architecture design.",
    features: [
      "Comprehensive technical evaluation",
      "Tailored system blueprint & cost roadmap",
      "Dedicated tech lead guidance",
    ],
    delivery_time: null,
    sort_order: 1,
  },
];

const paymentTerms = [
  {
    icon: DollarSign,
    title: "30% Upfront Deposit",
    desc: "Clear kick-off terms with a straightforward 30% deposit to begin sprint development.",
  },
  {
    icon: Clock,
    title: "Milestone-Based Releases",
    desc: "Payments are tied to agreed project milestones as working deliverables are reviewed.",
  },
  {
    icon: CreditCard,
    title: "Flexible Payment Methods",
    desc: "We accept bank transfers, Stripe, PayPal, wire transfers, and major credit cards.",
  },
];

const faqs = [
  {
    q: "What is included in the project pricing?",
    a: "Our pricing covers full-cycle design, software development, QA testing, deployment, and initial post-launch support. Any optional add-ons are always agreed upon upfront.",
  },
  {
    q: "Do you offer discounts for multi-service or long-term work?",
    a: "Yes. We offer bundled packages and long-term retainer discounts for clients needing continuous development, SEO, and maintenance.",
  },
  {
    q: "What happens if our project scope changes?",
    a: "We work in agile sprints. If you want to add or modify features mid-project, we provide a clear timeline and cost estimate before proceeding.",
  },
  {
    q: "Can we pay in milestone installments?",
    a: "Yes. For mid-size and enterprise projects, payments are broken into milestone deliverables so you pay as real progress is shipped.",
  },
  {
    q: "What is your refund and satisfaction policy?",
    a: "We use milestone-based approval. If you decide not to proceed before a milestone starts, you are not billed for that phase.",
  },
];

type PkgDisplay = {
  name: string;
  price: string;
  description: string | null;
  features: string[];
  delivery_time: string | null;
  sort_order: number;
  popular?: boolean;
};

const PricingCard = ({ pkg, index }: { pkg: PkgDisplay; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.06 }}
    className={`relative rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all ${
      pkg.popular
        ? "border-2 border-brand-gold bg-background shadow-md"
        : "border border-border bg-background hover:border-brand-navy/40"
    }`}
  >
    {pkg.popular && (
      <div className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-md bg-brand-gold-soft border border-brand-gold/40 text-brand-gold-dark text-[11px] font-bold px-3 py-0.5 tracking-wider uppercase">
        <Star className="w-3 h-3 fill-brand-gold text-brand-gold" /> Most Popular
      </div>
    )}
    <div>
      <h3 className="text-xl font-bold text-foreground mb-1">{pkg.name}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed mb-4">{pkg.description}</p>
      <p className="text-3xl font-bold text-brand-navy mb-1">{pkg.price}</p>
      {pkg.delivery_time && (
        <p className="text-xs font-semibold text-muted-foreground mb-6 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-brand-steel" /> {pkg.delivery_time}
        </p>
      )}
      <ul className="space-y-2.5 mb-8 pt-4 border-t border-border">
        {pkg.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90">
            <Check className="w-4 h-4 text-brand-gold-dark shrink-0 mt-0.5" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>

    <Button
      size="lg"
      variant={pkg.popular ? "default" : "outline"}
      className={`rounded-lg w-full h-11 font-semibold ${
        pkg.popular
          ? "bg-brand-navy hover:bg-brand-navy-mid text-white"
          : "border-border text-foreground hover:bg-secondary"
      }`}
      asChild
    >
      <RouterLink to="/contact">Choose Plan</RouterLink>
    </Button>
  </motion.div>
);

const Pricing = () => {
  const { toast } = useToast();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const seoConfig = useMemo(() => {
    const origin = SITE_ORIGIN;
    const url = `${origin}/pricing`;
    const allPkgs = [
      ...fallbackWebPackages,
      ...fallbackMobilePackages,
      ...fallbackConsultingPackages,
    ];
    return {
      title: "Software Development Pricing & Packages | Zap Technologies",
      description:
        "Transparent web development, mobile app, and technical consulting packages starting from $100 or $12/hr. Milestone-based billing with zero hidden fees.",
      keywords: [
        "software development pricing",
        "web development packages",
        "mobile app development cost",
        "hire developer hourly rate",
        "Zap Technologies pricing",
      ],
      canonical: url,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "website" as const,
      ogImage: `${origin}/logo.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "OfferCatalog",
            "@id": `${url}#catalog`,
            name: "Zap Technologies Software & Consulting Packages",
            url,
            itemListElement: allPkgs.map((p) => ({
              "@type": "Offer",
              name: p.name,
              description: p.description,
              priceSpecification: {
                "@type": "PriceSpecification",
                priceCurrency: "USD",
                description: p.price,
              },
            })),
          },
          {
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
              { "@type": "ListItem", position: 2, name: "Pricing", item: url },
            ],
          },
        ],
      },
    };
  }, []);

  useSeoHead(seoConfig);
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    scope: "",
    budget: "",
    timeline: "",
    projectLink: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (selected.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Maximum file size is 10 MB.",
        variant: "destructive",
      });
      e.target.value = "";
      return;
    }
    setFile(selected);
  };

  const webPackages: PkgDisplay[] = fallbackWebPackages.map((p, i) => ({
    ...p,
    popular: i === 1,
  }));
  const mobilePackages: PkgDisplay[] = fallbackMobilePackages.map((p, i) => ({
    ...p,
    popular: i === 1,
  }));
  const consultingPackages = fallbackConsultingPackages.map((p) => ({
    name: p.name,
    price: p.price,
    desc: p.description || "",
    features: p.features,
  }));

  const submitMutation = useMutation({
    mutationFn: async (data: typeof form) => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      if (data.service) formData.append("service", data.service);
      formData.append("scope", data.scope);
      if (data.budget) formData.append("budget", data.budget);
      if (data.timeline) formData.append("timeline", data.timeline);
      if (data.projectLink) formData.append("project_link", data.projectLink);
      if (file) formData.append("attachment", file);

      const response = await fetch(`${API_BASE_URL}/pricing-quotes`, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to submit quote request");
      }
    },
    onSuccess: () => {
      toast({
        title: "Quote request received!",
        description: "We'll review your requirements and get back to you within 24 hours.",
      });
      setForm({
        name: "",
        email: "",
        service: "",
        scope: "",
        budget: "",
        timeline: "",
        projectLink: "",
      });
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    onError: (e: Error) => {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    submitMutation.mutate(form);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-24 bg-brand-navy-dark text-white border-b border-white/10">
        <div className="container px-4 mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-brand-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
              Transparent Pricing
            </span>
            <span className="h-px w-8 bg-brand-gold" />
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-white">
            Clear, Predictable Pricing for Every Stage
          </h1>

          <p className="mt-6 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
            No hidden fees or surprise invoices. Select a standard package or request a custom milestone-based quote tailored to your scope.
          </p>
        </div>
      </section>

      {/* Web Development Packages */}
      <section className="py-16 md:py-24 bg-secondary border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <div className="w-11 h-11 rounded-xl bg-brand-steel-light text-brand-navy flex items-center justify-center mx-auto mb-4">
              <Globe className="w-5 h-5" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Web Development Packages
            </h2>
            <p className="text-muted-foreground mt-2 text-base">
              High-performance Next.js, React, and full-stack web solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {webPackages.map((pkg, i) => (
              <PricingCard key={pkg.name} pkg={pkg} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Packages */}
      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <div className="w-11 h-11 rounded-xl bg-brand-steel-light text-brand-navy flex items-center justify-center mx-auto mb-4">
              <Smartphone className="w-5 h-5" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Mobile App Development
            </h2>
            <p className="text-muted-foreground mt-2 text-base">
              Native and cross-platform iOS &amp; Android mobile applications.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {mobilePackages.map((pkg, i) => (
              <PricingCard key={pkg.name} pkg={pkg} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* IT Consulting */}
      <section className="py-16 md:py-24 bg-secondary border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <div className="w-11 h-11 rounded-xl bg-brand-steel-light text-brand-navy flex items-center justify-center mx-auto mb-4">
              <Headphones className="w-5 h-5" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              IT &amp; Technical Consulting
            </h2>
            <p className="text-muted-foreground mt-2 text-base">
              Strategic technical direction, code audits, and software architecture guidance.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
            {consultingPackages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-border bg-background p-7 sm:p-8 hover:border-brand-navy/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{pkg.name}</h3>
                  <p className="text-3xl font-bold text-brand-navy mb-3">{pkg.price}</p>
                  <p className="text-sm text-muted-foreground mb-6">{pkg.desc}</p>
                  {pkg.features.length > 0 && (
                    <ul className="space-y-2.5 mb-8 pt-4 border-t border-border">
                      {pkg.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90"
                        >
                          <Check className="w-4 h-4 text-brand-gold-dark shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-lg w-full h-11 border-border hover:bg-secondary font-semibold"
                  asChild
                >
                  <RouterLink to="/contact">Inquire Now</RouterLink>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Quote Form */}
      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container px-4 mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Tailored Estimates
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Request a Custom Project Quote
            </h2>
            <p className="text-muted-foreground mt-3 text-base">
              Have a unique scope or enterprise requirement? Share your details for a clear milestone estimate.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-secondary/50 rounded-2xl border border-border p-6 sm:p-10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-foreground mb-1.5 block">
                  Full Name <span className="text-destructive">*</span>
                </label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  required
                  className="rounded-lg border-border bg-background h-11"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-1.5 block">
                  Email Address <span className="text-destructive">*</span>
                </label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  required
                  className="rounded-lg border-border bg-background h-11"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">
                Type of Service
              </label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="flex h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-brand-navy"
              >
                <option value="">Select a service category</option>
                <option>Web Development</option>
                <option>Mobile App Development</option>
                <option>IT Consulting</option>
                <option>UI/UX Design</option>
                <option>Custom Enterprise Software</option>
                <option>AI Automation &amp; SaaS</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">
                Project Scope &amp; Features
              </label>
              <textarea
                value={form.scope}
                onChange={(e) => setForm({ ...form, scope: e.target.value })}
                placeholder="Describe what you want to build, key features, target deadline..."
                rows={3}
                className="flex w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground focus:outline-none focus:border-brand-navy resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-foreground mb-1.5 block">
                  Budget Range
                </label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="flex h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-brand-navy"
                >
                  <option value="">Select budget range</option>
                  <option>Under $150</option>
                  <option>$150 – $300</option>
                  <option>$300 – $600</option>
                  <option>$600 – $900</option>
                  <option>$900 – $1,500</option>
                  <option>$1,500+</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-1.5 block">
                  Timeline
                </label>
                <select
                  value={form.timeline}
                  onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                  className="flex h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-brand-navy"
                >
                  <option value="">Select timeline</option>
                  <option>3–5 days (Fast Sprint)</option>
                  <option>1–2 weeks</option>
                  <option>2–4 weeks</option>
                  <option>1–2 months</option>
                  <option>2–3 months</option>
                  <option>3+ months</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">
                Project Link / Reference{" "}
                <span className="text-muted-foreground font-normal text-xs">(optional)</span>
              </label>
              <div className="relative">
                <Link2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-steel" />
                <Input
                  value={form.projectLink}
                  onChange={(e) => setForm({ ...form, projectLink: e.target.value })}
                  placeholder="https://example.com or GitHub link"
                  className="pl-10 rounded-lg border-border bg-background h-11"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">
                Attach Brief / Specification{" "}
                <span className="text-muted-foreground font-normal text-xs">(max 10 MB)</span>
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.txt,.pptx,.xls,.xlsx"
                />
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-lg border-border bg-background"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Paperclip className="w-4 h-4 mr-2 text-brand-navy" />
                  {file ? "Change File" : "Choose File"}
                </Button>
                {file && (
                  <div className="flex items-center gap-2 text-sm text-foreground bg-brand-steel-light border border-border rounded-lg px-3 py-1.5">
                    <span className="truncate max-w-[200px] text-xs font-semibold">
                      {file.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setFile(null);
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <Button
              size="lg"
              type="submit"
              className="rounded-lg px-8 h-12 w-full sm:w-auto text-sm sm:text-base font-semibold bg-brand-navy hover:bg-brand-navy-mid text-white"
              disabled={submitMutation.isPending}
            >
              {submitMutation.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Send className="w-4 h-4 mr-2" />
              )}
              {submitMutation.isPending ? "Sending Request..." : "Request Custom Quote"}
            </Button>
          </form>
        </div>
      </section>

      {/* Payment Terms */}
      <section className="py-16 md:py-24 bg-secondary border-b border-border">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Clear Billing
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Transparent Payment Terms
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {paymentTerms.map((t) => (
              <div
                key={t.title}
                className="rounded-2xl border border-border bg-background p-7 text-center"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-steel-light text-brand-navy flex items-center justify-center mx-auto mb-4">
                  <t.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-foreground text-base mb-2">{t.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container px-4 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Billing &amp; Scope
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-background rounded-xl border border-border overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
                >
                  <span className="font-bold text-foreground text-sm sm:text-base pr-4">
                    {faq.q}
                  </span>
                  {openFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-brand-navy shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default Pricing;
