import { useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutTeam from "@/components/about/AboutTeam";
import CTASection from "@/components/CTASection";
import { SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const TEAM_MEMBERS = [
  { name: "Abdullah Munaim", jobTitle: "CEO & Founder" },
  { name: "Muhammad Kamran Khan", jobTitle: "Marketing Manager" },
  { name: "Muhammad Hasnain", jobTitle: "Mobile App & Flutter Developer" },
  { name: "Muhammad Salman", jobTitle: "Front-End Developer" },
  { name: "Muhammad Faisal", jobTitle: "Backend Developer" },
  { name: "Muhammad Arsalan", jobTitle: "Front-End Developer & QA Tester" },
];

const Team = () => {
  const seoConfig = useMemo(() => {
    const origin = SITE_ORIGIN;
    const url = `${origin}/team`;
    return {
      title: "Meet Our Engineering & Leadership Team | Zap Technologies",
      description:
        "Meet the senior software engineers, Flutter mobile developers, full-stack builders, QA specialists, and growth leaders behind Zap Technologies.",
      keywords: [
        "Zap Technologies team",
        "software engineering team",
        "Flutter developers",
        "React Laravel backend engineers",
        "hire dedicated software team",
      ],
      canonical: url,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "website" as const,
      ogImage: `${origin}/logo.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "AboutPage",
            "@id": `${url}#team`,
            name: "Zap Technologies Engineering Team",
            url,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: TEAM_MEMBERS.map((member, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                item: {
                  "@type": "Person",
                  name: member.name,
                  jobTitle: member.jobTitle,
                  worksFor: {
                    "@type": "Organization",
                    name: "Zap Technologies",
                    url: origin,
                  },
                },
              })),
            },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
              { "@type": "ListItem", position: 2, name: "Team", item: url },
            ],
          },
        ],
      },
    };
  }, []);

  useSeoHead(seoConfig);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Executive Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-brand-navy-dark text-white border-b border-white/10">
        <div className="container px-4 mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-brand-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
              Our Team
            </span>
            <span className="h-px w-8 bg-brand-gold" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5">
            Meet the Engineers &amp; Builders
          </h1>
          <p className="text-white/75 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Senior developers, mobile specialists, and growth strategists dedicated to shipping reliable software for ambitious businesses.
          </p>
        </div>
      </section>

      <AboutTeam />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Team;
