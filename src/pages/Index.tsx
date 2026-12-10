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

const Index = () => {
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
