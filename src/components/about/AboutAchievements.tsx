import { motion } from "framer-motion";
import { Star, BadgeCheck, Quote, Users, Rocket } from "lucide-react";

const achievements = [
  {
    icon: Rocket,
    title: "Founded in 2024",
    description: "Built from day one to ship production software for global teams.",
  },
  {
    icon: Star,
    title: "80+ Projects Shipped",
    description: "Delivered across web platforms, mobile apps, and AI workflows.",
  },
  {
    icon: Users,
    title: "Dedicated Specialists",
    description: "Cross-functional engineers, UI/UX designers, and QA testers.",
  },
  {
    icon: BadgeCheck,
    title: "5.0 Client Rating",
    description: "Consistent client satisfaction for communication and delivery speed.",
  },
];

const testimonials = [
  {
    quote:
      "Zap Technologies built us a scalable platform that completely transformed our operational efficiency. Highly skilled and reliable team.",
    name: "Ahmed Raza",
    role: "Founder, Raza Enterprises",
    rating: 5,
  },
  {
    quote:
      "The web and mobile solutions developed by Zap helped us double our lead conversion within weeks. Their attention to detail is outstanding.",
    name: "Usman Ali",
    role: "Director, Ali Digital Store",
    rating: 5,
  },
];

const AboutAchievements = () => {
  return (
    <section className="py-20 sm:py-28 bg-secondary border-b border-border">
      <div className="container px-4 mx-auto max-w-6xl">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
            Proven Delivery
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Milestones &amp; Client Feedback
          </h2>

          <p className="text-muted-foreground text-base leading-relaxed mt-3">
            Real outcomes and direct feedback from founders and business leaders we partner with.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {achievements.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="text-center rounded-2xl border border-border bg-background p-7"
              >
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-steel-light text-brand-navy">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-base mb-1.5">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-background p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Quote className="h-7 w-7 text-brand-gold" />
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, r) => (
                      <Star key={r} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                </div>
                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-navy text-white font-bold text-sm flex items-center justify-center">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs font-medium text-brand-steel">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutAchievements;
