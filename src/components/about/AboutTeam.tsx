import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, Quote, BadgeCheck } from "lucide-react";
import teamAbdullah from "@/assets/team-abdullah.png";
import teamKamran from "@/assets/team-kamran.png";
import teamHasnain from "@/assets/team-hasnain.png";
import teamSalman from "@/assets/team-salman.png";
import teamFaisal from "@/assets/team-faisal.jpeg";
import teamArslan from "@/assets/team-arslan.jpeg";

const team = [
  {
    name: "Abdullah Munaim",
    role: "CEO & Founder",
    initials: "AM",
    photo: teamAbdullah,
    bio: "Abdullah leads Zap Technologies with a focus on client outcomes, scalable software architecture, and dependable delivery across web, mobile, and AI engagements.",
    isFounder: true,
  },
  {
    name: "Muhammad Kamran Khan",
    role: "Marketing Manager",
    initials: "MK",
    photo: teamKamran,
    bio: "Kamran drives brand positioning and digital growth strategies at Zap Technologies, helping clients translate strong engineering into measurable market demand.",
    isFounder: false,
  },
  {
    name: "Muhammad Hasnain",
    role: "Mobile App & Flutter Developer",
    initials: "MH",
    photo: teamHasnain,
    bio: "Hasnain specializes in cross-platform mobile applications using Flutter and Dart, focusing on smooth performance and clean UX across iOS and Android.",
    isFounder: false,
  },
  {
    name: "Muhammad Salman",
    role: "Front-End Developer",
    initials: "MS",
    photo: teamSalman,
    bio: "Salman builds responsive, accessible web interfaces with modern React and TypeScript, translating product designs into fast, maintainable production code.",
    isFounder: false,
  },
  {
    name: "Muhammad Faisal",
    role: "Backend Developer",
    initials: "FA",
    photo: teamFaisal,
    bio: "Faisal architects scalable APIs, relational databases, and AI-powered SaaS backends built for security, reliability, and high throughput.",
    isFounder: false,
  },
  {
    name: "Muhammad Arsalan",
    role: "Front-End Developer & QA Tester",
    initials: "AR",
    photo: teamArslan,
    bio: "Arsalan pairs front-end implementation with systematic QA testing to ensure every release is responsive, reliable, and ready for production.",
    isFounder: false,
  },
];

const BIO_LIMIT = 125;

const TeamCard = ({ member, index }: { member: (typeof team)[0]; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const needsTruncation = member.bio.length > BIO_LIMIT;
  const displayBio =
    expanded || !needsTruncation ? member.bio : member.bio.slice(0, BIO_LIMIT) + "…";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="text-center rounded-2xl border border-border bg-background p-7 hover:border-brand-navy/40 hover:shadow-sm transition-all flex flex-col justify-between"
    >
      <div>
        <div
          className={`relative mx-auto mb-5 w-24 h-24 rounded-full p-0.5 ${
            member.isFounder ? "bg-brand-gold" : "bg-brand-navy/25"
          }`}
        >
          {member.photo ? (
            <img
              src={member.photo}
              alt={member.name}
              loading="lazy"
              className="w-full h-full rounded-full object-cover object-top bg-secondary"
            />
          ) : (
            <div className="w-full h-full rounded-full bg-brand-navy text-white flex items-center justify-center text-xl font-bold">
              {member.initials}
            </div>
          )}
        </div>

        <h3 className="font-bold text-foreground text-lg mb-1.5 flex items-center justify-center gap-1.5">
          <span>{member.name}</span>
          {member.isFounder && (
            <BadgeCheck className="w-4 h-4 text-brand-gold-dark shrink-0" />
          )}
        </h3>

        <p
          className={`text-xs font-semibold px-3 py-1 rounded-md inline-block mb-4 ${
            member.isFounder
              ? "bg-brand-gold-soft text-brand-gold-dark border border-brand-gold/30"
              : "bg-brand-steel-light text-brand-navy"
          }`}
        >
          {member.role}
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed mb-3">{displayBio}</p>

        {needsTruncation && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-brand-navy font-semibold hover:underline inline-flex items-center gap-1"
          >
            {expanded ? (
              <>
                See Less <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                See More <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        )}
      </div>
    </motion.div>
  );
};

const AboutTeam = () => {
  return (
    <section className="py-20 sm:py-28 bg-secondary border-b border-border">
      <div className="container px-4 mx-auto max-w-6xl">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
            Leadership &amp; Engineering
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            The Team Behind Every Delivery
          </h2>

          <p className="text-muted-foreground mt-3 text-base leading-relaxed">
            A dedicated engineering, mobile, QA, and growth team focused on building dependable software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>

        {/* Founder Quote */}
        <div className="mt-16 max-w-3xl mx-auto text-center rounded-2xl border border-border bg-background p-8 sm:p-10">
          <Quote className="w-8 h-8 text-brand-gold mx-auto mb-4" />
          <blockquote className="text-lg sm:text-xl text-foreground font-medium leading-relaxed mb-4">
            "Every line of code we write and every product we ship reflects our shared commitment to measurable client success."
          </blockquote>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-gold-dark">
            — Abdullah Munaim, CEO &amp; Founder
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;
