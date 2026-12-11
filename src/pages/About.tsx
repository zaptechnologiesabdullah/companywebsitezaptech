import { useMemo } from "react";
import Header from "@/components/Header";
import AboutHero from "@/components/about/AboutHero";
import AboutMission from "@/components/about/AboutMission";
import AboutValues from "@/components/about/AboutValues";
import AboutTeam from "@/components/about/AboutTeam";
import AboutJourney from "@/components/about/AboutJourney";
import AboutAchievements from "@/components/about/AboutAchievements";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const About = () => {
  const seoConfig = useMemo(() => {
    const origin = SITE_ORIGIN;
    const url = `${origin}/about`;
    return {
      title: "About Zap Technologies | Software Engineering & AI Studio",
      description:
        "Learn about Zap Technologies — founded by Abdullah Munaim in Multan, Pakistan, serving 150+ global clients with 85+ shipped web, mobile, and AI software products.",
      keywords: [
        "about Zap Technologies",
        "Abdullah Munaim Zap Technologies",
        "software development company Multan Pakistan",
        "remote engineering studio",
        "custom software agency",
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
            "@id": `${url}#about`,
            name: "About Zap Technologies",
            url,
            mainEntity: {
              "@type": "Organization",
              name: "Zap Technologies",
              url: origin,
              logo: `${origin}/logo.png`,
              foundingDate: "2024",
              founder: {
                "@type": "Person",
                name: "Abdullah Munaim",
                jobTitle: "CEO & Founder",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Multan",
                addressRegion: "Punjab",
                addressCountry: "PK",
              },
            },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
              { "@type": "ListItem", position: 2, name: "About", item: url },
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
      <AboutHero />
      <AboutMission />
      <AboutValues />
      <AboutTeam />
      <AboutJourney />
      <AboutAchievements />
      <CTASection />
      <Footer />
    </div>
  );
};

export default About;
