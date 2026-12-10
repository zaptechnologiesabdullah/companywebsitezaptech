import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const AboutHero = () => {
  return (
    <section className="pt-32 pb-20 sm:pt-40 sm:pb-24 bg-brand-navy-dark text-white border-b border-white/10">
      <div className="container px-4 mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="h-px w-8 bg-brand-gold" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
            About Zap Technologies
          </span>
          <span className="h-px w-8 bg-brand-gold" />
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-white">
          Engineering Digital Products Built for Long-Term Growth
        </h1>

        <p className="mt-6 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl mx-auto">
          We combine disciplined software engineering with pragmatic product strategy to build web platforms, mobile apps, and AI systems that drive measurable business outcomes.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="rounded-lg px-8 h-12 text-sm sm:text-base font-semibold bg-brand-gold hover:bg-brand-gold/90 text-brand-navy-dark border-none"
          >
            <a href="#mission" className="flex items-center gap-2">
              <span>Our Story &amp; Mission</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-lg px-8 h-12 text-sm sm:text-base font-medium bg-transparent text-white hover:bg-white/10 hover:text-white border-white/25"
          >
            <Link to="/portfolio">Explore Our Work</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
