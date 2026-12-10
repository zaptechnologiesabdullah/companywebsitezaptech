import { motion } from "framer-motion";
import { Users, Cpu, Trophy, LifeBuoy } from "lucide-react";

const usps = [
  {
    num: "01",
    icon: Users,
    title: "Business-First Discovery",
    description:
      "We map your operational bottlenecks and revenue goals before writing a single line of code, ensuring every sprint drives measurable ROI.",
  },
  {
    num: "02",
    icon: Cpu,
    title: "Production-Grade Architecture",
    description:
      "Our engineers build with modern React, Laravel, Flutter, cloud infrastructure, and practical AI — engineered for speed, security, and maintainability.",
  },
  {
    num: "03",
    icon: Trophy,
    title: "Proven Delivery Record",
    description:
      "With 85+ shipped products across 12+ industries, we execute with structured weekly milestones, live staging builds, and zero guesswork.",
  },
  {
    num: "04",
    icon: LifeBuoy,
    title: "Long-Term Engineering Support",
    description:
      "From launch readiness to uptime monitoring, security patching, and feature scaling, our team stays accountable long after deployment.",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="py-20 sm:py-28 bg-brand-navy-dark text-white border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-7 bg-brand-gold-light" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light">
                03 / Why Zap Technologies
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
              Built for Teams That Value Execution
            </h2>
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-md">
            We operate as an accountable engineering partner — delivering clean code, clear communication, and software that holds up in production.
          </p>
        </div>

        {/* 4-Card Architectural Dark Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {usps.map((usp, i) => {
            const Icon = usp.icon;
            return (
              <motion.div
                key={usp.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="flex flex-col sm:flex-row gap-5 rounded-xl border border-white/10 bg-white/[0.03] p-6 sm:p-7 transition-colors hover:border-brand-gold/50 hover:bg-white/[0.05]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-navy border border-white/15 text-brand-gold-light">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="font-mono text-xs font-bold text-brand-gold-light">
                      {usp.num}
                    </span>
                    <h3 className="font-bold text-white text-lg sm:text-xl">
                      {usp.title}
                    </h3>
                  </div>
                  <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
                    {usp.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
