import { motion } from "framer-motion";

const milestones = [
  {
    year: "2024",
    title: "Zap Technologies Founded",
    description:
      "Established with a clear focus on dependable custom software, scalable web architectures, and conversion-focused digital products.",
  },
  {
    year: "2024",
    title: "First 25+ Global Clients",
    description:
      "Expanded client partnerships across the USA, UK, and UAE with consistent on-schedule project delivery.",
  },
  {
    year: "2025",
    title: "80+ Projects Delivered",
    description:
      "Reached 80+ shipped software systems spanning custom web applications, e-commerce platforms, and cross-platform mobile apps.",
  },
  {
    year: "2025",
    title: "Engineering Team Expansion",
    description:
      "Grew our in-house specialists across Full-Stack, Flutter, UI/UX design, QA testing, and performance marketing.",
  },
  {
    year: "2026",
    title: "AI & SaaS Solutions Division",
    description:
      "Launched our dedicated AI automation, multi-agent workflow, and proprietary SaaS engineering division.",
  },
];

const AboutJourney = () => {
  return (
    <section className="py-20 sm:py-28 bg-background border-b border-border">
      <div className="container px-4 mx-auto max-w-5xl">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
            Our Track Record
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Our Journey of Growth
          </h2>

          <p className="text-muted-foreground text-base leading-relaxed mt-3">
            Key milestones from our founding to delivering production software for global clients.
          </p>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical rule */}
          <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-px bg-border sm:-translate-x-px" />

          <div className="space-y-8 sm:space-y-10">
            {milestones.map((milestone, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={milestone.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`relative flex items-start gap-6 sm:gap-0 ${
                    isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`flex-1 ${
                      isLeft ? "sm:pr-10 sm:text-right" : "sm:pl-10 sm:text-left"
                    } pl-12 sm:pl-0`}
                  >
                    <div className="rounded-xl border border-border bg-secondary/50 p-6 hover:border-brand-navy/40 transition-colors">
                      <span className="inline-block text-xs font-bold text-brand-gold-dark bg-brand-gold-soft px-2.5 py-0.5 rounded border border-brand-gold/30 mb-2">
                        {milestone.year}
                      </span>
                      <h3 className="font-bold text-foreground text-base sm:text-lg mb-1.5">
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="absolute left-5 sm:left-1/2 -translate-x-1/2 top-6 flex h-4 w-4 items-center justify-center">
                    <div className="h-3.5 w-3.5 rounded-full border-2 border-background bg-brand-navy ring-2 ring-brand-gold/60" />
                  </div>

                  <div className="hidden sm:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutJourney;
