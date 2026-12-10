import Header from "@/components/Header";
import ServicesSection from "@/components/ServicesSection";
import ServiceDetails from "@/components/ServiceDetails";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Services = () => {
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
