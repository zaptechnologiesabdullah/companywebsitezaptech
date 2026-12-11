import { useState, useRef, useMemo } from "react";
import { Link as RouterLink } from "react-router-dom";
import { testimonials as sharedTestimonials } from "@/data/clientData";
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Layout,
  Server,
  Palette,
  Users,
  Target,
  Trophy,
  Clock,
  Zap,
  ChevronRight,
  Star,
  Quote,
  Send,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Paperclip,
  Link2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { useToast } from "@/hooks/use-toast";
import { API_BASE_URL, SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const usps = [
  {
    icon: Code2,
    title: "Multi-Stack Engineering",
    desc: "Proficient across React, Node.js, Next.js, Python, Flutter, Swift, and modern cloud infrastructure.",
  },
  {
    icon: Target,
    title: "Scalable Architecture",
    desc: "We architect maintainable systems tailored to your business logic, performance goals, and growth roadmap.",
  },
  {
    icon: Trophy,
    title: "Proven Track Record",
    desc: "80+ delivered software systems across e-commerce, healthcare, logistics, and fintech.",
  },
  {
    icon: Users,
    title: "Flexible Engagement",
    desc: "Choose the cadence that fits: dedicated full-time, hourly sprints, or fixed milestone projects.",
  },
  {
    icon: Clock,
    title: "Predictable Delivery",
    desc: "Structured sprint planning and direct Slack/GitHub communication keep every release on schedule.",
  },
];

const roles = [
  {
    icon: Code2,
    title: "Full-Stack Developers",
    desc: "End-to-end web & software engineering with clean backend APIs and responsive frontends.",
  },
  {
    icon: Layout,
    title: "Front-End Developers",
    desc: "Fast, accessible interfaces built with React, Next.js, and TypeScript.",
  },
  {
    icon: Server,
    title: "Back-End Developers",
    desc: "Secure, scalable APIs, relational databases, and microservices with Node.js, Laravel & Python.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Developers",
    desc: "Native and cross-platform iOS & Android apps using Flutter, Swift, and React Native.",
  },
  {
    icon: Palette,
    title: "UI/UX Product Designers",
    desc: "Conversion-focused product interfaces, design systems, and clickable prototypes in Figma.",
  },
];

const steps = [
  {
    num: "01",
    title: "Share Requirements",
    desc: "Submit your project goals, stack preferences, and timeline through the intake form below.",
  },
  {
    num: "02",
    title: "Candidate Matching",
    desc: "We match you with vetted senior engineers aligned to your domain and codebase.",
  },
  {
    num: "03",
    title: "Kickoff & Sprints",
    desc: "Start shipping quickly with daily updates, clean pull requests, and transparent milestones.",
  },
];

const pricingModels = [
  {
    title: "Hourly Dedicated",
    price: "From $12/hr",
    desc: "Flexible hourly engineering for ongoing product iterations, bug fixes, or feature sprints.",
    cta: "Get Hourly Quote",
    highlight: false,
  },
  {
    title: "Full-Time Dedicated",
    price: "From $400/mo",
    desc: "A dedicated full-time engineer focused 100% on your product roadmap for maximum velocity.",
    cta: "Hire Full-Time",
    highlight: true,
  },
  {
    title: "Fixed-Price Project",
    price: "From $100",
    desc: "Ideal for well-defined MVPs and scoped builds with fixed deliverables and timelines.",
    cta: "Get Project Quote",
    highlight: false,
  },
];

const hireTestimonials = sharedTestimonials;

const hireFaqs = [
  {
    q: "How fast can I hire a software developer from Zap Technologies?",
    a: "We deliver vetted developer profiles matched to your tech stack within 24 hours, and your engineer or team can begin shipping production code within 48 hours of kickoff.",
  },
  {
    q: "What does a dedicated software developer or team cost?",
    a: "Hourly dedicated developers start from $12/hr, full-time dedicated developers start from $400/month, and fixed-scope MVP builds start from $100. Multi-role dedicated software teams are priced transparently based on squad size and seniority.",
  },
  {
    q: "Can I hire React, Laravel, Flutter, or AI engineers?",
    a: "Yes. You can hire individual specialists or cross-functional squads covering React, Next.js, TypeScript, Laravel, Node.js, Python, Flutter, React Native, Swift, UI/UX design, QA testing, and LLM/AI integrations.",
  },
  {
    q: "Do you sign NDAs and transfer 100% intellectual property (IP)?",
    a: "Yes. We sign mutual NDAs before reviewing proprietary specifications, commit all code directly to your GitHub/GitLab repositories, and transfer 100% source code and IP ownership to you.",
  },
  {
    q: "How do remote developers collaborate with our internal team?",
    a: "Our engineers join your Slack, Jira, Linear, or GitHub workflow directly with overlapping sprint hours, daily async updates, pull-request reviews, and live staging previews.",
  },
];

const teamComparisonRows = [
  {
    dimension: "Best For",
    individual: "Augmenting an existing team, feature sprints, or targeted stack expertise",
    team: "End-to-end MVPs, SaaS products, mobile apps, or scaling parallel workstreams",
  },
  {
    dimension: "Composition",
    individual: "1 senior full-stack, frontend, backend, mobile, or AI engineer",
    team: "Tech lead + full-stack/mobile engineers + UI/UX designer + QA tester",
  },
  {
    dimension: "Onboarding Speed",
    individual: "Matched in 24 hours; live in your repo within 48 hours",
    team: "Full squad assembled and sprint-ready within 3–5 business days",
  },
  {
    dimension: "Starting Rates",
    individual: "From $12/hr (hourly) or $400/mo (full-time dedicated)",
    team: "Custom monthly squad retainer or fixed-price milestone delivery",
  },
  {
    dimension: "IP & Security",
    individual: "Mutual NDA, direct commits to your repo, 100% IP ownership",
    team: "Mutual NDA, CI/CD + QA ownership, 100% IP & infrastructure ownership",
  },
];

const HireDeveloper = () => {
  const { toast } = useToast();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const seoConfig = useMemo(() => {
    const origin = SITE_ORIGIN;
    const url = `${origin}/hire`;
    return {
      title: "Hire a Software Developer | Hire a Dedicated Software Team — Zap Technologies",
      description:
        "Hire vetted software developers or a dedicated remote software team within 48 hours. Senior React, Next.js, Laravel, Node.js, Flutter, and AI engineers from $12/hr or $400/mo with NDA & 100% IP ownership.",
      keywords: [
        "hire a software developer",
        "hire a software team",
        "hire dedicated developers",
        "remote engineering team",
        "hire React Laravel Flutter AI developer",
        "dedicated software engineers Pakistan",
      ],
      canonical: url,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "website" as const,
      ogImage: `${origin}/logo.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: "Hire a Software Developer & Dedicated Software Teams",
            serviceType: "Software Engineering Staff Augmentation & Dedicated Teams",
            description:
              "Hire pre-vetted full-stack, frontend, backend, Flutter mobile, UI/UX, and AI engineers individually or as a dedicated software team ready in 48 hours.",
            url,
            provider: {
              "@type": "Organization",
              name: "Zap Technologies",
              url: origin,
            },
            areaServed: "Worldwide",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Developer Hiring & Dedicated Team Models",
              itemListElement: pricingModels.map((m) => ({
                "@type": "Offer",
                name: m.title,
                description: m.desc,
                priceSpecification: {
                  "@type": "PriceSpecification",
                  priceCurrency: "USD",
                  description: m.price,
                },
              })),
            },
          },
          {
            "@type": "FAQPage",
            mainEntity: hireFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
              { "@type": "ListItem", position: 2, name: "Hire a Developer", item: url },
            ],
          },
        ],
      },
    };
  }, []);

  useSeoHead(seoConfig);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
    budget: "",
    role: "",
    timeline: "",
    projectLink: "",
  });
  const [attachment, setAttachment] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToForm = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        description: formData.description,
        budget: formData.budget || null,
        role: formData.role || null,
        timeline: formData.timeline || null,
        project_link: formData.projectLink || null,
      };

      const response = await fetch(`${API_BASE_URL}/hire-requests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to submit project details");
      }

      toast({
        title: "Project details submitted!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        description: "",
        budget: "",
        role: "",
        timeline: "",
        projectLink: "",
      });
      setAttachment(null);
    } catch (err: unknown) {
      console.error("Submit error:", err);
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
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
              Dedicated Engineering Talent
            </span>
            <span className="h-px w-8 bg-brand-gold" />
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-white">
            Hire a Software Developer or Dedicated Engineering Team in 48 Hours
          </h1>

          <p className="mt-6 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
            Extend your engineering capacity with vetted senior React, Next.js, Laravel, Node.js, Flutter, UI/UX, and AI developers—individually or as a full remote software team.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="rounded-lg px-8 h-12 text-sm sm:text-base font-semibold bg-brand-gold hover:bg-brand-gold/90 text-brand-navy-dark border-none"
              onClick={scrollToForm}
            >
              <span>Hire a Developer</span>
              <ChevronRight className="ml-1.5 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-lg px-8 h-12 text-sm sm:text-base font-medium bg-transparent text-white hover:bg-white/10 hover:text-white border-white/25"
              asChild
            >
              <RouterLink to="/portfolio">Explore Our Portfolio</RouterLink>
            </Button>
          </div>
        </div>
      </section>

      {/* Answer-First Quick Summary (AEO / GEO) */}
      <section className="py-12 md:py-16 bg-background border-b border-border">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="rounded-2xl bg-brand-gold-soft border border-brand-gold/35 border-l-4 border-l-brand-gold p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-dark mb-2">
              Quick Summary — Hiring Developers at Zap Technologies
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-2.5">
              How to Hire a Software Developer or Dedicated Team
            </h2>
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              Zap Technologies lets startups and enterprises hire pre-vetted full-stack, React, Next.js, Laravel, Node.js, Flutter, and AI engineers within 48 hours. Engage an individual developer starting from $12/hr or $400/month, or assemble a cross-functional dedicated software team with a tech lead, UI/UX designer, and QA engineer—all under mutual NDA with 100% IP ownership.
            </p>
          </div>
        </div>
      </section>

      {/* Why Hire Us */}
      <section className="py-16 md:py-24 bg-secondary border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Why Zap Technologies
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Built for Engineering Velocity
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {usps.map((u, i) => (
              <motion.div
                key={u.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-background p-7 hover:border-brand-navy/40 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-steel-light text-brand-navy mb-5">
                  <u.icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-lg mb-2">{u.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{u.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Roles */}
      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Available Roles
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Developer Specializations On Demand
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-background p-7 hover:border-brand-navy/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-steel-light text-brand-navy mb-5">
                    <r.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-foreground text-lg mb-2">{r.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{r.desc}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-lg border-border hover:bg-secondary text-foreground font-semibold w-fit"
                  onClick={scrollToForm}
                >
                  <span>Request Candidate</span>
                  <ChevronRight className="ml-1 h-3.5 w-3.5 text-brand-navy" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-brand-navy-dark text-white">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
              Simple Onboarding
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              How to Hire in 3 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div
                key={s.num}
                className="rounded-2xl border border-white/10 bg-white/5 p-7"
              >
                <div className="text-2xl font-bold font-mono text-brand-gold-light mb-4">
                  {s.num}
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white mb-4">
                  {i === 0 && <Send className="h-4 w-4" />}
                  {i === 1 && <Users className="h-4 w-4" />}
                  {i === 2 && <Zap className="h-4 w-4" />}
                </div>
                <h3 className="font-bold text-white text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              size="lg"
              className="rounded-lg px-8 h-12 text-sm sm:text-base font-semibold bg-brand-gold hover:bg-brand-gold/90 text-brand-navy-dark border-none"
              onClick={scrollToForm}
            >
              <span>Get Started Now</span>
              <ChevronRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Flexible Rates
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Engagement &amp; Pricing Models
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {pricingModels.map((p) => (
              <div
                key={p.title}
                className={`rounded-2xl p-7 text-center flex flex-col justify-between ${
                  p.highlight
                    ? "border-2 border-brand-gold bg-background shadow-md"
                    : "border border-border bg-background hover:border-brand-navy/40"
                }`}
              >
                <div>
                  {p.highlight && (
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-gold-dark bg-brand-gold-soft border border-brand-gold/30 px-3 py-0.5 rounded-md mb-3">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-bold text-xl text-foreground mb-2">{p.title}</h3>
                  <p className="text-3xl font-bold text-brand-navy mb-3">{p.price}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-8">{p.desc}</p>
                </div>

                <Button
                  size="lg"
                  variant={p.highlight ? "default" : "outline"}
                  className={`rounded-lg w-full h-11 font-semibold ${
                    p.highlight
                      ? "bg-brand-navy hover:bg-brand-navy-mid text-white"
                      : "border-border text-foreground hover:bg-secondary"
                  }`}
                  onClick={scrollToForm}
                >
                  {p.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Developer vs. Dedicated Software Team Comparison */}
      <section className="py-16 md:py-24 bg-secondary border-b border-border">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Choose Your Structure
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Individual Developer vs. Dedicated Software Team
            </h2>
            <p className="text-muted-foreground mt-3 text-base">
              Compare hiring a single specialist against a full cross-functional product squad.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-background">
            <table className="w-full text-sm text-left">
              <thead className="bg-brand-navy-dark text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-semibold">Criteria</th>
                  <th className="px-6 py-4 font-semibold">Individual Software Developer</th>
                  <th className="px-6 py-4 font-semibold text-brand-gold-light">
                    Dedicated Software Team
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {teamComparisonRows.map((row) => (
                  <tr key={row.dimension} className="hover:bg-secondary/40 transition-colors">
                    <td className="px-6 py-4 font-semibold text-foreground whitespace-nowrap">
                      {row.dimension}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground leading-relaxed">
                      {row.individual}
                    </td>
                    <td className="px-6 py-4 text-foreground leading-relaxed font-medium">
                      {row.team}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-secondary border-b border-border">
        <div className="container px-4 mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Client Reviews
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              What Founders Say About Our Developers
            </h2>
          </div>

          <div className="relative rounded-2xl border border-border bg-background p-8 sm:p-12 text-center">
            <Quote className="mx-auto mb-5 h-9 w-9 text-brand-gold" />
            <div className="flex justify-center gap-1 mb-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-brand-gold text-brand-gold" />
              ))}
            </div>
            <p className="text-base sm:text-xl leading-relaxed text-foreground mb-8">
              "{hireTestimonials[currentTestimonial].quote}"
            </p>

            <div className="flex items-center justify-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-navy text-white font-bold text-sm">
                {hireTestimonials[currentTestimonial].initials}
              </div>
              <div className="text-left">
                <p className="font-bold text-foreground text-sm sm:text-base">
                  {hireTestimonials[currentTestimonial].name}
                </p>
                <p className="text-xs font-semibold text-brand-steel">
                  {hireTestimonials[currentTestimonial].role}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setCurrentTestimonial(
                  (c) => (c - 1 + hireTestimonials.length) % hireTestimonials.length
                )
              }
              className="absolute left-4 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg border border-border bg-background flex items-center justify-center text-muted-foreground hover:text-brand-navy hover:border-brand-navy transition-colors hidden sm:flex"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setCurrentTestimonial((c) => (c + 1) % hireTestimonials.length)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg border border-border bg-background flex items-center justify-center text-muted-foreground hover:text-brand-navy hover:border-brand-navy transition-colors hidden sm:flex"
              aria-label="Next testimonial"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-5">
            {hireTestimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentTestimonial(i)}
                className={`h-2 rounded-full transition-all ${
                  i === currentTestimonial
                    ? "w-7 bg-brand-navy"
                    : "w-2 bg-border hover:bg-brand-steel"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Intake Form */}
      <section id="contact-form" className="py-16 md:py-24 bg-background">
        <div className="container px-4 mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Developer Request
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Tell Us About Your Project
            </h2>
            <p className="text-muted-foreground mt-3 text-base">
              We'll review your requirements and share matched developer profiles within 24 hours.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-secondary/50 p-6 sm:p-10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-semibold text-sm">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="rounded-lg border-border bg-background h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-semibold text-sm">
                  Email Address <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="rounded-lg border-border bg-background h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground font-semibold text-sm">
                Phone Number{" "}
                <span className="text-muted-foreground font-normal text-xs">(optional)</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="rounded-lg border-border bg-background h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-foreground font-semibold text-sm">
                Project Description &amp; Requirements <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Describe the application, required skills, features, and timeline..."
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                className="rounded-lg border-border bg-background"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-foreground font-semibold text-sm">
                  Estimated Budget{" "}
                  <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                </Label>
                <Select
                  value={formData.budget}
                  onValueChange={(v) => setFormData({ ...formData, budget: v })}
                >
                  <SelectTrigger className="rounded-lg border-border bg-background h-11">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="<100">Under $100</SelectItem>
                    <SelectItem value="100-300">$100 – $300</SelectItem>
                    <SelectItem value="300-600">$300 – $600</SelectItem>
                    <SelectItem value="600-1000">$600 – $1,000</SelectItem>
                    <SelectItem value="1000-1500">$1,000 – $1,500</SelectItem>
                    <SelectItem value="1500+">$1,500+</SelectItem>
                    <SelectItem value="custom">Custom / Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-foreground font-semibold text-sm">
                  Preferred Role{" "}
                  <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                </Label>
                <Select
                  value={formData.role}
                  onValueChange={(v) => setFormData({ ...formData, role: v })}
                >
                  <SelectTrigger className="rounded-lg border-border bg-background h-11">
                    <SelectValue placeholder="Select specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fullstack">Full-Stack Developer</SelectItem>
                    <SelectItem value="frontend">Front-End Developer</SelectItem>
                    <SelectItem value="backend">Back-End Developer</SelectItem>
                    <SelectItem value="mobile">Mobile App Developer</SelectItem>
                    <SelectItem value="uiux">UI/UX Product Designer</SelectItem>
                    <SelectItem value="seo">SEO &amp; Meta Ads Specialist</SelectItem>
                    <SelectItem value="ai">AI / SaaS Developer</SelectItem>
                    <SelectItem value="other">Other / Multi-disciplinary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-foreground font-semibold text-sm">
                Desired Timeline{" "}
                <span className="text-muted-foreground font-normal text-xs">(optional)</span>
              </Label>
              <Select
                value={formData.timeline}
                onValueChange={(v) => setFormData({ ...formData, timeline: v })}
              >
                <SelectTrigger className="rounded-lg border-border bg-background h-11">
                  <SelectValue placeholder="When do you want to start?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="asap">Immediately (within 48 hours)</SelectItem>
                  <SelectItem value="1week">Within 1 week</SelectItem>
                  <SelectItem value="2weeks">Within 2 weeks</SelectItem>
                  <SelectItem value="1month">Within 1 month</SelectItem>
                  <SelectItem value="flexible">Flexible</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="projectLink"
                className="text-foreground font-semibold text-sm flex items-center gap-1.5"
              >
                <Link2 className="h-3.5 w-3.5 text-brand-steel" /> Project / Figma / GitHub Link{" "}
                <span className="text-muted-foreground font-normal text-xs">(optional)</span>
              </Label>
              <Input
                id="projectLink"
                type="url"
                placeholder="https://example.com or https://figma.com/..."
                value={formData.projectLink}
                onChange={(e) => setFormData({ ...formData, projectLink: e.target.value })}
                className="rounded-lg border-border bg-background h-11"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-foreground font-semibold text-sm flex items-center gap-1.5">
                <Paperclip className="h-3.5 w-3.5 text-brand-steel" /> Attach Brief / Specs{" "}
                <span className="text-muted-foreground font-normal text-xs">
                  (optional, max 10MB)
                </span>
              </Label>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.txt,.pptx,.xlsx"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    if (file.size > 10 * 1024 * 1024) {
                      toast({
                        title: "File too large",
                        description: "Maximum file size is 10MB.",
                        variant: "destructive",
                      });
                      return;
                    }
                    setAttachment(file);
                  }
                }}
              />
              {attachment ? (
                <div className="flex items-center gap-3 rounded-lg border border-border bg-brand-steel-light px-4 py-3">
                  <Paperclip className="h-4 w-4 text-brand-navy shrink-0" />
                  <span className="text-sm text-foreground truncate flex-1">
                    {attachment.name}
                  </span>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {(attachment.size / 1024 / 1024).toFixed(1)} MB
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setAttachment(null);
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full rounded-lg border border-dashed border-border hover:border-brand-navy bg-background px-4 py-4 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-2"
                >
                  <Paperclip className="h-4 w-4 text-brand-navy" />
                  <span>Click to attach file (PDF, DOCX, ZIP, Figma Export)</span>
                </button>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full rounded-lg h-12 text-sm sm:text-base font-semibold bg-brand-navy hover:bg-brand-navy-mid text-white"
              disabled={submitting}
            >
              {submitting ? "Submitting Request..." : "Submit Project Details"}{" "}
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </section>

      {/* Buyer FAQ Accordion */}
      <section className="py-16 md:py-24 bg-secondary border-t border-border">
        <div className="container px-4 mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Hiring FAQs
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Frequently Asked Questions About Hiring Developers
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {hireFaqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`hire-faq-${i}`}
                className="bg-background border border-border rounded-xl px-6 py-1 data-[state=open]:border-brand-navy/40 transition-colors"
              >
                <AccordionTrigger className="text-left text-sm sm:text-base font-bold text-foreground hover:text-brand-navy hover:no-underline gap-3 py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pb-4 pt-1">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default HireDeveloper;
