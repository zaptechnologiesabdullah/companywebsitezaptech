import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";

const faqs = [
  {
    num: "01",
    question: "Which services does Zap Technologies offer?",
    answer:
      "We offer end-to-end digital engineering across Web Development, Mobile App Development (iOS & Android), UI/UX Design, AI-Based Apps & SaaS, Digital Marketing, Technical SEO, Website Maintenance, and Brand & Graphic Design. You can engage us for a single discipline or a full-cycle product build.",
  },
  {
    num: "02",
    question: "How much will my website or app project cost?",
    answer:
      "Pricing depends on your goals, technical scope, and integrations. After a free discovery consultation, we provide a transparent, itemized proposal and milestone breakdown so you can move forward with complete clarity.",
  },
  {
    num: "03",
    question: "How long does it take to launch a typical project?",
    answer:
      "Most marketing websites and MVPs ship within 2–4 weeks, while full-scale custom SaaS platforms and mobile apps typically take 4–12 weeks depending on complexity. We agree on exact milestones before kickoff.",
  },
  {
    num: "04",
    question: "Do you work with international and remote clients?",
    answer:
      "Yes. From our studio in Multan, Pakistan, we partner with founders, startups, and enterprise teams worldwide across time zones using structured weekly sprints, live staging previews, and direct communication.",
  },
  {
    num: "05",
    question: "Can I hire dedicated developers from your team?",
    answer:
      "Absolutely. Alongside fixed-scope project delivery, you can hire dedicated React, Next.js, Laravel, Flutter, or AI engineers through our Hire a Developer program to seamlessly extend your in-house team.",
  },
  {
    num: "06",
    question: "What kind of post-launch support do you provide?",
    answer:
      "We stay with you long after launch with proactive uptime monitoring, security patching, performance optimization, SEO iteration, and feature scaling — backed by responsive ongoing support.",
  },
];

const HomeFAQSection = () => {
  return (
    <section
      id="faq"
      className="py-20 sm:py-28 bg-background text-foreground relative overflow-x-clip border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-7 bg-brand-gold" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-dark">
                06 / Common Questions
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-[1.12] mb-5">
              Straight Answers Before We Build
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8 max-w-md">
              Practical details on scope, timelines, pricing, and how we collaborate with your team.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-gold-dark transition-colors group"
            >
              <span>Have a specific question? Let&apos;s talk</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7">
            <Accordion type="single" collapsible defaultValue="item-0" className="space-y-3">
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={faq.num}
                  value={`item-${idx}`}
                  className="rounded-xl border border-border bg-card px-6 py-1 transition-colors data-[state=open]:border-brand-navy/40 data-[state=open]:bg-secondary/40"
                >
                  <AccordionTrigger className="py-5 text-left hover:no-underline group">
                    <span className="flex items-start gap-4 pr-4">
                      <span className="font-mono text-xs font-bold text-brand-gold-dark mt-1 shrink-0">
                        {faq.num}
                      </span>
                      <span className="text-base sm:text-lg font-bold text-foreground group-hover:text-brand-navy transition-colors leading-snug">
                        {faq.question}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-9 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeFAQSection;
