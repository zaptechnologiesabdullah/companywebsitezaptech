import { motion } from "framer-motion";
import { Lightbulb, Handshake, ShieldCheck, Zap } from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Pragmatic Innovation",
    description:
      "We adopt proven modern architectures and practical AI tooling that solve real bottlenecks rather than chasing hype.",
  },
  {
    icon: Handshake,
    title: "Complete Transparency",
    description:
      "Clear milestone plans, direct communication, and honest estimates form the foundation of every client relationship.",
  },
  {
    icon: ShieldCheck,
    title: "Engineering Rigor",
    description:
      "Every feature, interface, and deployment goes through thorough code review, QA validation, and security checks.",
  },
  {
    icon: Zap,
    title: "Focused Execution",
    description:
      "Structured sprints and responsive teams keep projects moving on schedule from discovery through production launch.",
  },
];

const AboutValues = () => {
  return (
    <section className="py-20 sm:py-28 bg-background border-b border-border">
      <div className="container px-4 mx-auto max-w-6xl">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
            What Guides Us
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Our Core Company Values
          </h2>

          <p className="text-muted-foreground text-base leading-relaxed mt-3">
            The operating principles behind how we architect software, communicate with clients, and ship on time.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="rounded-2xl border border-border bg-background p-7 hover:border-brand-navy/40 hover:shadow-sm transition-all"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-steel-light text-brand-navy">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutValues;
