import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, categories, type ProjectData, type Category } from "@/data/portfolioData";
import ProjectModal from "@/components/portfolio/ProjectModal";

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const displayedProjects = filteredProjects.slice(0, 6);

  const openProject = (project: ProjectData) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <section
      id="work"
      className="py-20 sm:py-28 bg-secondary text-foreground border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-7 bg-brand-gold" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-dark">
                02 / Selected Work
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-[1.12]">
              Production Case Studies
            </h2>
          </div>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-md">
            Explore shipped mobile apps, SaaS platforms, and enterprise systems built for real business outcomes.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="Filter projects by category">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors border ${
                  isSelected
                    ? "bg-brand-navy text-white border-brand-navy"
                    : "bg-background text-muted-foreground border-border hover:border-brand-navy/40 hover:text-foreground"
                }`}
              >
                {cat}
                {cat !== "All" && (
                  <span
                    className={`ml-1.5 text-xs ${
                      isSelected ? "text-brand-gold-light" : "text-muted-foreground/80"
                    }`}
                  >
                    ({projects.filter((p) => p.category === cat).length})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Structured Case Study Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayedProjects.map((project, i) => {
              const numLabel = String(i + 1).padStart(2, "0");

              return (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => openProject(project)}
                  className="group text-left flex flex-col rounded-xl border border-border bg-card overflow-hidden transition-all duration-200 hover:border-brand-navy/45 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {/* Image Frame */}
                  <div className="relative overflow-hidden bg-brand-steel-light aspect-[16/10] w-full border-b border-border">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-md bg-brand-navy-dark/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-gold-light">
                      {project.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs font-semibold text-brand-gold-dark">
                          {numLabel}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-brand-steel group-hover:text-brand-navy group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-brand-navy transition-colors leading-snug mb-2.5">
                        {project.title}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-5">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border/80 flex flex-wrap gap-1.5">
                      {project.technologies.languages.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-brand-steel-light px-2.5 py-0.5 text-[11px] font-semibold text-brand-navy"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-14">
          <Button
            size="lg"
            className="w-full sm:w-auto rounded-md px-7 h-12 text-sm sm:text-base font-semibold bg-brand-navy hover:bg-brand-navy-mid text-white"
            asChild
          >
            <Link to="/portfolio">Browse Full Portfolio</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto rounded-md px-7 h-12 text-sm sm:text-base font-semibold border-border bg-background text-foreground hover:border-brand-navy"
            asChild
          >
            <Link to="/contact" className="inline-flex items-center justify-center gap-2">
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <ProjectModal project={selectedProject} open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  );
};

export default PortfolioSection;
