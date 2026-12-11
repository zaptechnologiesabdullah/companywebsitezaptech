import { useMemo } from "react";
import { MotionConfig } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import AboutSection from "@/components/AboutSection";
import ClientsTestimonialsSection from "@/components/ClientsTestimonialsSection";
import HomeFAQSection from "@/components/HomeFAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { servicePages } from "@/data/serviceDetailData";
import { SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const HOME_FAQS = [
  {
    q: "Which services does Zap Technologies offer?",
    a: "We offer end-to-end digital engineering across Web Development, Mobile App Development (iOS & Android), UI/UX Design, AI-Based Apps & SaaS, Digital Marketing, Technical SEO, Website Maintenance, and Brand & Graphic Design. You can engage us for a single discipline or a full-cycle product build.",
  },
  {
    q: "How much will my website or app project cost?",
    a: "Pricing depends on your goals, technical scope, and integrations. After a free discovery consultation, we provide a transparent, itemized proposal and milestone breakdown so you can move forward with complete clarity.",
  },
  {
    q: "How long does it take to launch a typical project?",
    a: "Most marketing websites and MVPs ship within 2–4 weeks, while full-scale custom SaaS platforms and mobile apps typically take 4–12 weeks depending on complexity. We agree on exact milestones before kickoff.",
  },
  {
    q: "Do you work with international and remote clients?",
    a: "Yes. From our studio in Multan, Pakistan, we partner with founders, startups, and enterprise teams worldwide across time zones using structured weekly sprints, live staging previews, and direct communication.",
  },
  {
    q: "Can I hire dedicated developers from your team?",
    a: "Absolutely. Alongside fixed-scope project delivery, you can hire dedicated React, Next.js, Laravel, Flutter, or AI engineers through our Hire a Developer program to seamlessly extend your in-house team.",
  },
  {
    q: "What kind of post-launch support do you provide?",
    a: "We stay with you long after launch with proactive uptime monitoring, security patching, performance optimization, SEO iteration, and feature scaling — backed by responsive ongoing support.",
  },
];

const Index = () => {
  const seoConfig = useMemo(() => {
    const origin = SITE_ORIGIN;
    return {
      title: "Zap Technologies | Custom Web, Mobile, AI SaaS & Dedicated Software Teams",
      description:
        "Zap Technologies is a full-cycle software engineering studio delivering custom web platforms, iOS & Android mobile apps, AI-powered SaaS, UI/UX design, technical SEO, and vetted dedicated developers worldwide.",
      keywords: [
        "Zap Technologies",
        "hire a software developer",
        "hire a software team",
        "custom web development agency",
        "mobile app development company",
        "AI SaaS development",
        "React Next.js Laravel Flutter developers",
      ],
      canonical: `${origin}/`,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "website" as const,
      ogImage: `${origin}/logo.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${origin}/#organization`,
            name: "Zap Technologies",
            url: origin,
            logo: `${origin}/logo.png`,
            email: "zaptechnologies.online@gmail.com",
            telephone: "+92-301-4174921",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Multan",
              addressRegion: "Punjab",
              addressCountry: "PK",
            },
            areaServed: "Worldwide",
          },
          {
            "@type": "WebSite",
            "@id": `${origin}/#website`,
            url: origin,
            name: "Zap Technologies",
            publisher: { "@id": `${origin}/#organization` },
          },
          {
            "@type": "ItemList",
            "@id": `${origin}/#services-list`,
            name: "Zap Technologies Software & Digital Services",
            itemListElement: servicePages.map((s, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: s.title,
              url: `${origin}/services/${s.slug}`,
            })),
          },
          {
            "@type": "FAQPage",
            "@id": `${origin}/#faq`,
            mainEntity: HOME_FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.a,
              },
            })),
          },
        ],
      },
    };
  }, []);

  useSeoHead(seoConfig);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <HeroSection />
          <ServicesSection />
          <PortfolioSection />
          <WhyChooseUsSection />
          <AboutSection />
          <ClientsTestimonialsSection />
          <HomeFAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default Index;
