import { Link } from "react-router-dom";
import { SearchCheck, PenLine, Rocket, ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import teamAbdullah from "@/assets/team-abdullah.png";

const processSteps = [
  {
    step: "01",
    icon: SearchCheck,
    title: "Discovery & Technical Scoping",
    description:
      "We clarify business objectives, user flows, and architecture upfront — delivering a transparent milestone roadmap before kickoff.",
  },
  {
    step: "02",
    icon: PenLine,
    title: "Design & Iterative Engineering",
    description:
      "Weekly sprints with clickable prototypes, live staging URLs, and clean, documented code you own 100%.",
  },
  {
    step: "03",
    icon: Rocket,
    title: "Launch, Optimization & Scale",
    description:
      "Smooth production deployment paired with QA verification, technical SEO, AI automation, and ongoing engineering support.",
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-background text-foreground border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-7 bg-brand-gold" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold-dark">
                How We Work
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground leading-[1.12] tracking-tight">
              A Clear Process Led by Senior Builders
            </h2>
          </div>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-md">
            Based in Multan, Pakistan. Engineered for ambitious founders, growing businesses, and enterprise teams worldwide.
          </p>
        </div>

        {/* Asymmetric Split: Founder Portrait + 3-Step Delivery Process */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Clean Framed Founder Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl overflow-hidden border border-border bg-card shadow-sm max-w-[420px] mx-auto lg:mx-0">
              <div className="aspect-[4/4.3] overflow-hidden bg-brand-steel-light">
                <img
                  src={teamAbdullah}
                  alt="Abdullah Munaim — CEO & Founder, Zap Technologies"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 sm:p-6 border-t border-border bg-card flex items-center justify-between gap-4">
                <div>
                  <p className="text-base font-bold text-foreground">Abdullah Munaim</p>
                  <p className="text-xs font-medium text-muted-foreground mt-0.5">
                    CEO &amp; Founder · Zap Technologies
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-gold-soft border border-brand-gold/30 px-2.5 py-1 text-xs font-semibold text-brand-gold-dark shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Direct Access
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: 3-Step Process */}
          <div className="lg:col-span-7 space-y-5">
            {processSteps.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  className="flex items-start gap-5 rounded-xl border border-border bg-secondary/50 p-6 hover:border-brand-navy/35 transition-colors"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-brand-gold-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold-dark">
                        Step {Number(item.step)}
                      </span>
                      <h3 className="text-lg font-bold text-foreground">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <Button
                size="lg"
                className="rounded-md px-6 h-11 text-sm font-semibold bg-brand-navy hover:bg-brand-navy-mid text-white gap-2"
                asChild
              >
                <Link to="/about">
                  <span>About Our Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-md px-6 h-11 text-sm font-semibold border-border text-foreground hover:border-brand-navy"
                asChild
              >
                <Link to="/hire">Hire Dedicated Developers</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Tasteful 1-on-1 Mentorship Callout Strip */}
        <div className="mt-14 rounded-2xl border border-border bg-brand-navy-dark text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-navy border border-white/15 text-brand-gold-light mt-0.5">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold-light mb-1.5">
                1-on-1 Mentorship Program
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                Learn directly from senior Zap Technologies engineers
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Get honest, practical reviews of your real work, spot what is holding you back, and build expert-level skills across Web, Mobile, AI, UI/UX, and SEO. Application-based.
              </p>
            </div>
          </div>

          <Button
            size="lg"
            className="rounded-md px-6 h-11 text-sm font-semibold bg-brand-gold hover:bg-brand-gold-light text-brand-navy-dark shrink-0 gap-2 group"
            asChild
          >
            <Link to="/mentorship">
              <span>Explore Mentorship</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
