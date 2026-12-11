import { useState, useMemo } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  ChevronRight,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { servicePages } from "@/data/serviceDetailData";
import { SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const processSteps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    desc: "We analyze your business objectives, target users, and technical requirements to define a clear delivery roadmap.",
  },
  {
    num: "02",
    title: "UI/UX & Architecture",
    desc: "Designing intuitive user flows, interactive prototypes, and a maintainable software architecture.",
  },
  {
    num: "03",
    title: "Agile Engineering",
    desc: "Shipping clean, production-grade code in structured sprints with weekly demos and transparent progress.",
  },
  {
    num: "04",
    title: "QA & Production Launch",
    desc: "Cross-device testing, security validation, zero-downtime deployment, and ongoing post-launch support.",
  },
];

const ServiceDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = servicePages.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const seoConfig = useMemo(() => {
    if (!service) return null;
    const origin = SITE_ORIGIN;
    const url = `${origin}/services/${service.slug}`;
    const techKeywords = service.technologies.flatMap((t) => t.items).slice(0, 8);
    const graph: Record<string, unknown>[] = [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        serviceType: service.title,
        description: service.heroIntro,
        url,
        provider: {
          "@type": "Organization",
          name: "Zap Technologies",
          url: origin,
        },
        areaServed: "Worldwide",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${origin}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: url },
        ],
      },
    ];

    if (service.faqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      });
    }

    return {
      title: `${service.seoTitle} | Zap Technologies`,
      description: service.heroIntro,
      keywords: [service.title, "Zap Technologies", ...techKeywords],
      canonical: url,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "website" as const,
      ogImage: `${origin}/logo.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": graph,
      },
    };
  }, [service]);

  useSeoHead(seoConfig);

  if (!service) return <Navigate to="/services" replace />;

  const otherServices = servicePages.filter((s) => s.slug !== slug).slice(0, 4);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 bg-brand-navy-dark text-white border-b border-white/10">
        <div className="container px-4 mx-auto max-w-6xl">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm text-white/60 mb-8 flex-wrap"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <Link to="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-brand-gold-light font-semibold">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 mb-5">
                <span className="w-7 h-7 rounded-md bg-white/10 border border-white/15 text-brand-gold-light flex items-center justify-center">
                  <service.icon className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
                  {service.title}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.12] mb-5">
                {service.seoTitle}
              </h1>

              <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                {service.heroIntro}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Button
                  size="lg"
                  className="rounded-lg px-7 h-12 text-sm sm:text-base font-semibold bg-brand-gold hover:bg-brand-gold/90 text-brand-navy-dark border-none"
                  asChild
                >
                  <Link to="/contact" className="flex items-center justify-center gap-2">
                    <span>Book a Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-lg px-7 h-12 text-sm sm:text-base font-medium bg-transparent text-white hover:bg-white/10 hover:text-white border-white/25"
                  asChild
                >
                  <Link to="/pricing">View Pricing &amp; Plans</Link>
                </Button>
              </div>

              {/* Trust Strip */}
              <div className="mt-9 pt-7 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs sm:text-sm font-medium text-white/75">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-brand-gold-light" />
                  Production-Grade Security
                </span>
                <span className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-brand-gold-light" />
                  Milestone-Driven Delivery
                </span>
                <span className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-brand-gold-light fill-brand-gold-light" />
                  5.0 Client Rating
                </span>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-brand-navy aspect-[4/3] lg:aspect-[5/4] shadow-xl">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container px-4 mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Scope of Delivery
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              What We Offer in {service.title}
            </h2>
          </div>

          <div className="bg-secondary rounded-2xl p-7 sm:p-10 border border-border">
            <p className="text-foreground/90 leading-relaxed text-base sm:text-lg">
              {service.whatWeOffer}
            </p>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 md:py-24 bg-secondary border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Buyer Outcomes
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Why Choose Our {service.title}
            </h2>
            <p className="text-muted-foreground mt-3 text-base">
              Engineered for reliability, speed, and long-term maintainability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-background rounded-2xl border border-border p-7 hover:border-brand-navy/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-steel-light text-brand-navy flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{b.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Technology Stack
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Technologies &amp; Tools We Use
            </h2>
            <p className="text-muted-foreground mt-3 text-base">
              Proven frameworks, cloud infrastructure, and industry-standard engineering tools.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.technologies.map((tech, i) => (
              <motion.div
                key={tech.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-secondary/60 rounded-2xl border border-border p-6"
              >
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
                  <div className="w-2 h-2 rounded-full bg-brand-gold" />
                  <h3 className="font-bold text-foreground text-xs uppercase tracking-wider">
                    {tech.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="bg-background border-border text-foreground text-xs font-medium py-1 px-2.5 rounded-md"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Roadmap */}
      <section className="py-16 md:py-24 bg-brand-navy-dark text-white">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
              How We Work
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Our 4-Step Delivery Process
            </h2>
            <p className="text-white/70 mt-3 text-base">
              Structured, transparent, and predictable from discovery through launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-white/5 rounded-2xl p-6 border border-white/10"
              >
                <div className="text-2xl font-bold text-brand-gold-light font-mono mb-3">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      {service.caseStudies.length > 0 && (
        <section className="py-16 md:py-24 bg-background border-b border-border">
          <div className="container px-4 mx-auto max-w-5xl">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
                Client Results
              </span>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                Selected Case Studies
              </h2>
              <p className="text-muted-foreground mt-3 text-base">
                Real-world engagements delivered for measurable growth.
              </p>
            </div>

            <div className="space-y-8">
              {service.caseStudies.map((cs) => (
                <div
                  key={cs.title}
                  className="bg-background rounded-2xl border border-border overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-5 relative min-h-[240px]">
                      <img
                        src={cs.image}
                        alt={cs.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-brand-navy text-white text-xs font-semibold px-3 py-1 rounded-md">
                          {cs.client}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-4">{cs.title}</h3>

                        <div className="space-y-4 mb-6">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark mb-1">
                              The Challenge
                            </p>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {cs.challenge}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark mb-1">
                              Our Solution
                            </p>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {cs.solution}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                          Key Outcomes
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {cs.results.map((r) => (
                            <span
                              key={r}
                              className="inline-flex items-center gap-1.5 bg-brand-steel-light text-brand-navy border border-border text-xs font-semibold px-3 py-1.5 rounded-md"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold-dark" />
                              {r}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {service.faqs.length > 0 && (
        <section className="py-16 md:py-24 bg-secondary border-b border-border">
          <div className="container px-4 mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
                Common Questions
              </span>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {service.faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-background rounded-xl border border-border overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-bold text-foreground text-sm sm:text-base gap-4"
                  >
                    <span>{faq.q}</span>
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        openFaq === i
                          ? "bg-brand-navy text-white"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {openFaq === i ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </button>
                  {openFaq === i && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-muted-foreground text-sm leading-relaxed border-t border-border pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Services */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
                Explore More
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1.5">
                Other Services We Deliver
              </h2>
            </div>
            <Button variant="outline" className="rounded-lg border-border" asChild>
              <Link to="/services" className="flex items-center gap-1.5">
                View All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                className="group bg-secondary/60 rounded-2xl p-6 border border-border hover:bg-background hover:border-brand-navy/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-brand-steel-light text-brand-navy flex items-center justify-center mb-4 group-hover:bg-brand-navy group-hover:text-white transition-colors">
                    <other.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-foreground text-base mb-2 group-hover:text-brand-navy transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">
                    {other.heroIntro}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs font-semibold text-brand-navy">
                  <span>Learn More</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default ServiceDetailPage;
