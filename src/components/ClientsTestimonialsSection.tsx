import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Quote, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/data/clientData";
import { motion, AnimatePresence } from "framer-motion";

const ClientsTestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section className="py-20 sm:py-28 bg-secondary text-foreground border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-7 bg-brand-gold" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-dark">
                05 / Client Reviews
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-[1.12]">
              What Our Partners Say
            </h2>
          </div>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-md">
            Long-term relationships built on predictable delivery, responsive communication, and measurable product impact.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl border border-border bg-card p-8 sm:p-12 md:p-14 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <Quote className="h-9 w-9 text-brand-gold/60" aria-hidden="true" />
              <div className="flex items-center gap-1" aria-label={`${testimonials[current].rating} out of 5 stars`}>
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <blockquote className="text-lg sm:text-2xl leading-relaxed text-foreground font-medium tracking-tight mb-8">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </blockquote>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-border">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-navy text-brand-gold-light font-bold text-sm">
                      {testimonials[current].initials}
                    </div>
                    <div>
                      <p className="font-bold text-base text-foreground">
                        {testimonials[current].name}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                        {testimonials[current].role}
                      </p>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prev}
                      className="h-10 w-10 rounded-md border border-border bg-background text-foreground hover:bg-brand-navy hover:text-white hover:border-brand-navy transition-colors flex items-center justify-center"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      className="h-10 w-10 rounded-md border border-border bg-background text-foreground hover:bg-brand-navy hover:text-white hover:border-brand-navy transition-colors flex items-center justify-center"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  i === current
                    ? "w-8 bg-brand-navy"
                    : "w-2 bg-border hover:bg-brand-steel"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              size="lg"
              className="rounded-md px-7 h-12 text-sm sm:text-base font-semibold bg-brand-navy hover:bg-brand-navy-mid text-white gap-2"
              asChild
            >
              <Link to="/contact">
                <span>Work With Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsTestimonialsSection;
