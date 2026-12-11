import { useMemo } from "react";
import Header from "@/components/Header";
import ServicesSection from "@/components/ServicesSection";
import ServiceDetails from "@/components/ServiceDetails";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { servicePages } from "@/data/serviceDetailData";
import { SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const Services = () => {
  const seoConfig = useMemo(() => {
    const origin = SITE_ORIGIN;
    const url = `${origin}/services`;
    return {
      title: "Software Engineering, Web, Mobile & AI Services | Zap Technologies",
      description:
        "Explore Zap Technologies' 9 core services: custom web development, iOS & Android mobile apps, UI/UX design, AI apps & SaaS, technical SEO/AEO/GEO, digital marketing, maintenance, and graphic design.",
      keywords: [
        "custom software development services",
        "web development agency",
        "mobile app development",
        "AI app development",
        "AI SaaS development",
        "UI/UX design",
        "SEO and digital marketing",
      ],
      canonical: url,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "website" as const,
      ogImage: `${origin}/logo.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: "Zap Technologies Software Engineering & Digital Services",
            provider: {
              "@type": "Organization",
              name: "Zap Technologies",
              url: origin,
            },
            areaServed: "Worldwide",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Zap Technologies Service Catalog",
              itemListElement: servicePages.map((s) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: s.title,
                  description: s.heroIntro,
                  url: `${origin}/services/${s.slug}`,
                },
              })),
            },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
              { "@type": "ListItem", position: 2, name: "Services", item: url },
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
      <div className="pt-20">
        <ServicesSection />
      </div>
      <ServiceDetails />
      <WhyChooseUsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Services;
