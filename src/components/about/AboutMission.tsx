import { motion } from "framer-motion";
import { Target, Eye, CheckCircle2 } from "lucide-react";
import teamAbdullah from "@/assets/team-abdullah.png";

const AboutMission = () => {
  return (
    <section id="mission" className="py-20 sm:py-28 bg-secondary border-b border-border">
      <div className="container px-4 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Founder Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-2xl overflow-hidden border border-border shadow-md bg-brand-steel-light">
              <img
                src={teamAbdullah}
                alt="Abdullah Munaim - CEO & Founder, Zap Technologies"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />

              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-background/95 backdrop-blur-sm border border-border shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-foreground">Abdullah Munaim</h4>
                    <p className="text-xs font-semibold text-brand-gold-dark">
                      CEO &amp; Founder, Zap Technologies
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-brand-steel-light flex items-center justify-center text-brand-navy shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Story, Mission & Vision */}
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Our Story &amp; Mission
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground mb-5 tracking-tight leading-tight">
              A Software Partner Focused on Business Outcomes
            </h2>

            <p className="text-muted-foreground text-base leading-relaxed mb-8">
              Founded with a commitment to engineering discipline and transparent delivery, Zap Technologies partners with startups and enterprises worldwide. We pair senior technical execution with clear product thinking to ship software, web platforms, and mobile apps that perform reliably in production.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 rounded-xl border border-border bg-background p-5 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-steel-light text-brand-navy">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-base sm:text-lg mb-1">Our Mission</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    To deliver reliable, scalable, and cleanly engineered digital products that help founders and enterprises move faster and compete effectively.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-xl border border-border bg-background p-5 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-gold-soft text-brand-gold-dark">
                  <Eye className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-base sm:text-lg mb-1">Our Vision</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    To be a trusted long-term engineering partner recognized for clean code quality, predictable delivery, and measurable client ROI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMission;
