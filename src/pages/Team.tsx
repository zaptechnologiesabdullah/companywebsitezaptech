import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutTeam from "@/components/about/AboutTeam";
import CTASection from "@/components/CTASection";

const Team = () => {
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
