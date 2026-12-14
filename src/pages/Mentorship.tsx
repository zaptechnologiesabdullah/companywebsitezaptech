import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  UserCheck,
  Code2,
  TrendingUp,
  Send,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
import {
  MENTORSHIP_PROGRAMS,
  LEVEL_LABELS,
  FORMAT_LABELS,
  type MentorshipFormat,
  type MentorshipLevel,
  type MentorshipProgramSlug,
} from "@/data/mentorshipPrograms";
import {
  submitMentorshipApplication,
  MentorshipApiError,
} from "@/lib/mentorshipApi";
import { SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const HOW_IT_WORKS = [
  {
    step: "Step 1",
    icon: ClipboardCheck,
    title: "Submit Your Application",
    desc: "Share your chosen track, current skill level, goals, and what is currently holding your work back.",
  },
  {
    step: "Step 2",
    icon: UserCheck,
    title: "Screening Call & Mentor Match",
    desc: "We hold a short screening call to understand your background, share fees and schedule, and pair you with a senior Zap Technologies engineer or founder Abdullah Munaim.",
  },
  {
    step: "Step 3",
    icon: Code2,
    title: "1:1 Work Reviews & Direct Critique",
    desc: "Every week, your mentor inspects your actual code, Figma files, automations, or campaigns—showing you exactly what is wrong and how professionals fix it.",
  },
  {
    step: "Step 4",
    icon: TrendingUp,
    title: "Production-Ready Execution",
    desc: "Build real portfolio-grade deliverables, sharpen your engineering or business judgment, and reach independent expert execution.",
  },
];

const WHAT_YOU_GET = [
  "Direct 1-on-1 sessions with a senior Zap Technologies practitioner—never pre-recorded video courses.",
  "Line-by-line reviews of your actual repositories, UI designs, automations, or live ad/SEO setups.",
  "Honest, specific feedback on mistakes, blind spots, and bad habits before they cost you clients or jobs.",
  "A structured personal roadmap matched to your current level (beginner, intermediate, or advanced).",
  "Flexible online remote sessions worldwide or in-person / hybrid sessions at our Multan studio.",
];

const WHO_ITS_FOR = [
  "Students and self-taught developers stuck in tutorial loops who want real production habits.",
  "Junior engineers and designers aiming to reach senior-level code quality and architecture.",
  "Freelancers who know the basics but struggle with delivery standards, proposals, or client retention.",
  "Technical founders and builders shipping AI agents, SaaS MVPs, or web/mobile products.",
];

const MENTORSHIP_FAQS = [
  {
    q: "How is Zap Technologies Mentorship different from a regular course?",
    a: "Instead of generic recorded lectures, you work 1-on-1 with a senior Zap Technologies engineer who reviews your actual code, designs, automations, or campaigns, explains exactly what you are doing wrong, and guides you through fixing it to production standards.",
  },
  {
    q: "Who will be my mentor?",
    a: "Mentorship is led by Founder & CEO Abdullah Munaim and senior Zap Technologies engineers practicing daily across web, mobile, UI/UX, AI automation, SaaS, SEO/GEO, and digital marketing.",
  },
  {
    q: "What are the fees and schedule?",
    a: "Mentorship is application-based — fees, schedule, and mentor matching are shared after a short screening call once we understand your chosen track, level, and goals.",
  },
  {
    q: "Can I join remotely or in person?",
    a: "Yes. You can choose fully online 1-on-1 sessions from anywhere in the world, in-person sessions at our Multan studio, or a hybrid arrangement.",
  },
  {
    q: "Do I need prior experience before applying?",
    a: "We accept motivated applicants across beginner, intermediate, and advanced levels. Your mentor tailors assignments and reviews to your starting point and target outcome.",
  },
  {
    q: "How soon will I hear back after applying?",
    a: "Our team reviews every application manually and reaches out via WhatsApp or email to schedule your short screening call.",
  },
];

interface FormState {
  full_name: string;
  email: string;
  phone: string;
  city_country: string;
  program: MentorshipProgramSlug | "";
  current_level: MentorshipLevel | "";
  current_role: string;
  goals: string;
  background: string;
  preferred_format: MentorshipFormat | "";
  availability: string;
  portfolio_url: string;
  linkedin_url: string;
  heard_from: string;
}

const initialFormState: FormState = {
  full_name: "",
  email: "",
  phone: "",
  city_country: "",
  program: "",
  current_level: "",
  current_role: "",
  goals: "",
  background: "",
  preferred_format: "",
  availability: "",
  portfolio_url: "",
  linkedin_url: "",
  heard_from: "",
};

const Mentorship = () => {
  const { toast } = useToast();
  const [form, setForm] = useState<FormState>(initialFormState);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<number | null>(null);

  const seoConfig = useMemo(() => {
    const origin = SITE_ORIGIN;
    const url = `${origin}/mentorship`;
    return {
      title: "1-on-1 Software & AI Mentorship Program | Zap Technologies",
      description:
        "Work 1-on-1 with a senior Zap Technologies engineer who reviews your real work, points out what you're doing wrong, and guides you to expert level across web, mobile, UI/UX, AI automation, SEO, and freelancing.",
      keywords: [
        "software mentorship Multan",
        "1-on-1 developer mentorship",
        "AI automation mentorship",
        "full-stack web development mentor",
        "Flutter mobile app mentorship",
        "UI/UX design mentorship",
        "Zap Technologies mentorship program",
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
            name: "Zap Technologies 1-on-1 Mentorship Program",
            serviceType: "1-on-1 Software Engineering, AI & Digital Career Mentorship",
            description:
              "Application-based 1-on-1 mentorship with senior Zap Technologies engineers covering direct work reviews, technical feedback, and production-level guidance across 10 tracks.",
            url,
            provider: {
              "@type": "Organization",
              name: "Zap Technologies",
              url: origin,
            },
            areaServed: ["Multan, Pakistan", "Worldwide"],
          },
          {
            "@type": "ItemList",
            "@id": `${url}#programs`,
            name: "Zap Technologies Mentorship Tracks",
            itemListElement: MENTORSHIP_PROGRAMS.map((p, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: p.title,
              description: p.description,
            })),
          },
          {
            "@type": "FAQPage",
            mainEntity: MENTORSHIP_FAQS.map((faq) => ({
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
              { "@type": "ListItem", position: 2, name: "Mentorship", item: url },
            ],
          },
        ],
      },
    };
  }, []);

  useSeoHead(seoConfig);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectProgramAndApply = (slug: MentorshipProgramSlug) => {
    setForm((prev) => ({ ...prev, program: slug }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.program;
      return next;
    });
    setSubmittedId(null);
    scrollToSection("apply");
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (!form.full_name.trim()) errors.full_name = "Full name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) errors.phone = "WhatsApp / phone number is required.";
    if (!form.city_country.trim()) errors.city_country = "City & country are required.";
    if (!form.program) errors.program = "Please choose a mentorship track.";
    if (!form.current_level) errors.current_level = "Please select your current level.";
    if (!form.preferred_format) errors.preferred_format = "Please select your preferred format.";
    if (!form.goals.trim()) errors.goals = "Please describe what you want to achieve.";
    if (form.portfolio_url.trim() && !/^https?:\/\/.+/i.test(form.portfolio_url.trim())) {
      errors.portfolio_url = "Portfolio URL must start with http:// or https://.";
    }
    if (form.linkedin_url.trim() && !/^https?:\/\/.+/i.test(form.linkedin_url.trim())) {
      errors.linkedin_url = "LinkedIn URL must start with http:// or https://.";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setFormError("Please fix the highlighted fields below before submitting.");
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});
    try {
      const res = await submitMentorshipApplication({
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city_country: form.city_country.trim(),
        program: form.program as MentorshipProgramSlug,
        current_level: form.current_level as MentorshipLevel,
        current_role: form.current_role.trim() || null,
        goals: form.goals.trim(),
        background: form.background.trim() || null,
        preferred_format: form.preferred_format as MentorshipFormat,
        availability: form.availability.trim() || null,
        portfolio_url: form.portfolio_url.trim() || null,
        linkedin_url: form.linkedin_url.trim() || null,
        heard_from: form.heard_from.trim() || null,
      });

      setSubmittedId(res.data.id);
      setForm(initialFormState);
      toast({
        title: "Application submitted",
        description:
          res.message || "We've received your mentorship application and will reach out soon.",
      });
    } catch (err) {
      if (err instanceof MentorshipApiError && err.errors) {
        const mapped: Record<string, string> = {};
        for (const [key, messages] of Object.entries(err.errors)) {
          if (messages[0]) mapped[key] = messages[0];
        }
        setFieldErrors(mapped);
      }
      const message =
        err instanceof Error
          ? err.message
          : "Could not submit your application right now. Please try again.";
      setFormError(message);
      toast({
        title: "Submission failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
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
              Zap Technologies Mentorship
            </span>
            <span className="h-px w-8 bg-brand-gold" />
          </div>

          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-white">
            1-on-1 Mentorship With a Senior Zap Technologies Expert
          </h1>

          <p className="mt-6 text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Stop guessing in isolation. Work directly with a senior practitioner who reviews your real work, tells you honestly what you&apos;re doing wrong, and guides you step by step to expert-level execution.
          </p>

          <p className="mt-4 text-xs sm:text-sm text-brand-gold-light font-medium">
            Application-based — fees, schedule and mentor matching are shared after a short screening call.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="rounded-lg px-8 h-12 text-sm sm:text-base font-semibold bg-brand-gold hover:bg-brand-gold/90 text-brand-navy-dark border-none"
              onClick={() => scrollToSection("apply")}
            >
              <span>Apply for Mentorship</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-lg px-8 h-12 text-sm sm:text-base font-medium bg-transparent text-white hover:bg-white/10 hover:text-white border-white/25"
              onClick={() => scrollToSection("programs")}
            >
              Explore 10 Mentorship Tracks
            </Button>
          </div>
        </div>
      </section>

      {/* How 1:1 Mentorship Works */}
      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              How It Works
            </span>
            <h2 className="font-display mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Structured 1-on-1 Guidance From Day One
            </h2>
            <p className="text-muted-foreground mt-3 text-base">
              Led by Founder &amp; CEO Abdullah Munaim and senior Zap Technologies engineers who ship production work every week.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-2xl border border-border bg-secondary/40 p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-brand-steel-light text-brand-navy flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold-dark">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10 Mentorship Program Cards */}
      <section id="programs" className="py-16 md:py-24 bg-secondary border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Mentorship Tracks
            </span>
            <h2 className="font-display mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Choose Your Mentorship Program
            </h2>
            <p className="text-muted-foreground mt-3 text-base">
              Ten focused tracks aligned with modern engineering, AI, design, growth, and career skills. Select a track to prefill your application.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MENTORSHIP_PROGRAMS.map((program, idx) => (
              <motion.div
                key={program.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.04 }}
                className="rounded-2xl border border-border bg-background p-7 hover:border-brand-navy/40 hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2 leading-snug">
                    {program.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {program.description}
                  </p>

                  <div className="space-y-2 mb-5 pt-4 border-t border-border">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy">
                      What You&apos;ll Work On
                    </p>
                    {program.whatYouWorkOn.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-gold-dark shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-muted-foreground bg-secondary/70 border border-border rounded-lg px-3.5 py-2.5 mb-6">
                    <span className="font-semibold text-foreground">Who it&apos;s for: </span>
                    {program.whoItsFor}
                  </p>
                </div>

                <Button
                  type="button"
                  onClick={() => handleSelectProgramAndApply(program.slug)}
                  className="w-full sm:w-fit rounded-lg bg-brand-navy hover:bg-brand-navy-mid text-white font-semibold gap-2"
                >
                  <span>Apply for this Track</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get & Who It's For */}
      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-border bg-secondary/40 p-7 sm:p-9">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
                Inside the Program
              </span>
              <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold text-foreground mb-5">
                What You Get
              </h2>
              <ul className="space-y-3.5">
                {WHAT_YOU_GET.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-foreground/90 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-brand-navy shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-brand-navy-dark text-white p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
                  Built For Action
                </span>
                <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold text-white mb-5">
                  Who It&apos;s For
                </h2>
                <ul className="space-y-3.5">
                  {WHO_ITS_FOR.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-white/85 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-brand-gold-light shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="text-xs sm:text-sm text-brand-gold-light font-medium leading-relaxed">
                  Application-based — fees, schedule and mentor matching are shared after a short screening call.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="py-16 md:py-24 bg-secondary border-b border-border scroll-mt-24">
        <div className="container px-4 mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Apply Now
            </span>
            <h2 className="font-display mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Mentorship Application
            </h2>
            <p className="text-muted-foreground mt-3 text-base max-w-xl mx-auto">
              Tell us where you are today and what you want to master. Application-based — fees, schedule and mentor matching are shared after a short screening call.
            </p>
          </div>

          {submittedId !== null ? (
            <div className="rounded-2xl border border-brand-gold/40 bg-background p-8 sm:p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-gold-soft text-brand-gold-dark flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Application Received
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
                Thank you for applying to the Zap Technologies Mentorship Program (Reference #{submittedId}). Our team will review your goals and reach out via WhatsApp or email to schedule your short screening call.
              </p>
              <div className="pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSubmittedId(null)}
                  className="rounded-lg border-border"
                >
                  Submit Another Application
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border bg-background p-6 sm:p-10 space-y-5"
            >
              {formError && (
                <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="full_name" className="text-sm font-semibold text-foreground">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="full_name"
                    value={form.full_name}
                    onChange={(e) => updateField("full_name", e.target.value)}
                    placeholder="Your full name"
                    maxLength={120}
                    required
                    className="rounded-lg border-border h-11"
                  />
                  {fieldErrors.full_name && (
                    <p className="text-xs text-destructive">{fieldErrors.full_name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="rounded-lg border-border h-11"
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-destructive">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-sm font-semibold text-foreground">
                    WhatsApp / Phone Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+92 300 0000000"
                    maxLength={30}
                    required
                    className="rounded-lg border-border h-11"
                  />
                  {fieldErrors.phone && (
                    <p className="text-xs text-destructive">{fieldErrors.phone}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="city_country" className="text-sm font-semibold text-foreground">
                    City &amp; Country <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="city_country"
                    value={form.city_country}
                    onChange={(e) => updateField("city_country", e.target.value)}
                    placeholder="e.g. Multan, Pakistan"
                    maxLength={120}
                    required
                    className="rounded-lg border-border h-11"
                  />
                  {fieldErrors.city_country && (
                    <p className="text-xs text-destructive">{fieldErrors.city_country}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="program" className="text-sm font-semibold text-foreground">
                  Mentorship Track <span className="text-destructive">*</span>
                </Label>
                <select
                  id="program"
                  value={form.program}
                  onChange={(e) =>
                    updateField("program", e.target.value as MentorshipProgramSlug | "")
                  }
                  required
                  className="flex h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-brand-navy"
                >
                  <option value="">Select a mentorship program</option>
                  {MENTORSHIP_PROGRAMS.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.title}
                    </option>
                  ))}
                </select>
                {fieldErrors.program && (
                  <p className="text-xs text-destructive">{fieldErrors.program}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="current_level" className="text-sm font-semibold text-foreground">
                    Current Skill Level <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="current_level"
                    value={form.current_level}
                    onChange={(e) =>
                      updateField("current_level", e.target.value as MentorshipLevel | "")
                    }
                    required
                    className="flex h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-brand-navy"
                  >
                    <option value="">Select your level</option>
                    {(Object.keys(LEVEL_LABELS) as MentorshipLevel[]).map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {LEVEL_LABELS[lvl]}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.current_level && (
                    <p className="text-xs text-destructive">{fieldErrors.current_level}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="preferred_format"
                    className="text-sm font-semibold text-foreground"
                  >
                    Preferred Format <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="preferred_format"
                    value={form.preferred_format}
                    onChange={(e) =>
                      updateField("preferred_format", e.target.value as MentorshipFormat | "")
                    }
                    required
                    className="flex h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-brand-navy"
                  >
                    <option value="">Select session format</option>
                    {(Object.keys(FORMAT_LABELS) as MentorshipFormat[]).map((fmt) => (
                      <option key={fmt} value={fmt}>
                        {FORMAT_LABELS[fmt]}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.preferred_format && (
                    <p className="text-xs text-destructive">{fieldErrors.preferred_format}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="current_role" className="text-sm font-semibold text-foreground">
                    Current Role{" "}
                    <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                  </Label>
                  <Input
                    id="current_role"
                    value={form.current_role}
                    onChange={(e) => updateField("current_role", e.target.value)}
                    placeholder="e.g. CS Student, Junior Dev, Freelancer"
                    maxLength={120}
                    className="rounded-lg border-border h-11"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="availability" className="text-sm font-semibold text-foreground">
                    Weekly Availability{" "}
                    <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                  </Label>
                  <Input
                    id="availability"
                    value={form.availability}
                    onChange={(e) => updateField("availability", e.target.value)}
                    placeholder="e.g. Weekdays after 6 PM PKT, 10 hrs/week"
                    maxLength={255}
                    className="rounded-lg border-border h-11"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="goals" className="text-sm font-semibold text-foreground">
                  What Do You Want to Achieve? <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="goals"
                  rows={4}
                  value={form.goals}
                  onChange={(e) => updateField("goals", e.target.value)}
                  placeholder="Describe your concrete goal (e.g. ship a production SaaS, land a remote role, fix gaps in my React/Laravel code, win freelance clients)..."
                  maxLength={2000}
                  required
                  className="rounded-lg border-border"
                />
                {fieldErrors.goals && (
                  <p className="text-xs text-destructive">{fieldErrors.goals}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="background" className="text-sm font-semibold text-foreground">
                  Current Skills &amp; What&apos;s Blocking You{" "}
                  <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                </Label>
                <Textarea
                  id="background"
                  rows={3}
                  value={form.background}
                  onChange={(e) => updateField("background", e.target.value)}
                  placeholder="Briefly share what you already know, projects you've tried, and where you get stuck..."
                  maxLength={2000}
                  className="rounded-lg border-border"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="portfolio_url" className="text-sm font-semibold text-foreground">
                    GitHub / Portfolio URL{" "}
                    <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                  </Label>
                  <Input
                    id="portfolio_url"
                    type="url"
                    value={form.portfolio_url}
                    onChange={(e) => updateField("portfolio_url", e.target.value)}
                    placeholder="https://github.com/username"
                    className="rounded-lg border-border h-11"
                  />
                  {fieldErrors.portfolio_url && (
                    <p className="text-xs text-destructive">{fieldErrors.portfolio_url}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="linkedin_url" className="text-sm font-semibold text-foreground">
                    LinkedIn URL{" "}
                    <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                  </Label>
                  <Input
                    id="linkedin_url"
                    type="url"
                    value={form.linkedin_url}
                    onChange={(e) => updateField("linkedin_url", e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    className="rounded-lg border-border h-11"
                  />
                  {fieldErrors.linkedin_url && (
                    <p className="text-xs text-destructive">{fieldErrors.linkedin_url}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="heard_from" className="text-sm font-semibold text-foreground">
                  How Did You Hear About Us?{" "}
                  <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                </Label>
                <Input
                  id="heard_from"
                  value={form.heard_from}
                  onChange={(e) => updateField("heard_from", e.target.value)}
                  placeholder="e.g. Google Search, LinkedIn, Friend, Instagram"
                  maxLength={120}
                  className="rounded-lg border-border h-11"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto rounded-lg px-9 h-12 text-sm sm:text-base font-semibold bg-brand-navy hover:bg-brand-navy-mid text-white gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Application...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Mentorship Application</span>
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container px-4 mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {MENTORSHIP_FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`mentorship-faq-${i}`}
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

export default Mentorship;
