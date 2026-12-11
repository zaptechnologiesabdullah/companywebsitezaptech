import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { projects, categories, type ProjectData, type Category } from "@/data/portfolioData";
import ProjectModal from "@/components/portfolio/ProjectModal";
import Header from "@/components/Header";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const seoConfig = useMemo(() => {
    const origin = SITE_ORIGIN;
    const url = `${origin}/portfolio`;
    return {
      title: "Software Portfolio & Client Case Studies | Zap Technologies",
      description:
        "Browse 85+ delivered web platforms, mobile apps, SaaS products, and AI automation systems built by Zap Technologies for startups and enterprises worldwide.",
      keywords: [
        "software development portfolio",
        "web app case studies",
        "mobile app portfolio",
        "AI SaaS case studies",
        "Zap Technologies projects",
      ],
      canonical: url,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "website" as const,
      ogImage: `${origin}/logo.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": `${url}#collection`,
            name: "Zap Technologies Portfolio & Case Studies",
            description:
              "Delivered web platforms, mobile applications, and AI systems by Zap Technologies.",
            url,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((p, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: p.title,
                description: p.description,
              })),
            },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
              { "@type": "ListItem", position: 2, name: "Portfolio", item: url },
            ],
          },
        ],
      },
    };
  }, []);

  useSeoHead(seoConfig);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const openProject = (project: ProjectData) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-24 bg-brand-navy-dark text-white border-b border-white/10">
        <div className="container px-4 mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-brand-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
              Our Work &amp; Case Studies
            </span>
            <span className="h-px w-8 bg-brand-gold" />
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-white">
            Featured Products &amp; Client Solutions
          </h1>

          <p className="mt-6 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl mx-auto">
            Explore our delivered custom software, full-stack web applications, cross-platform mobile apps, and AI workflows built for measurable business impact.
          </p>
        </div>
      </section>

      {/* Category Tabs + Projects Grid */}
      <section className="py-16 sm:py-24 bg-secondary border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-12">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-brand-navy text-white"
                      : "bg-background text-muted-foreground border border-border hover:border-brand-navy/40 hover:text-foreground"
                  }`}
                >
                  {cat}
                  {cat !== "All" && (
                    <span
                      className={`ml-1.5 text-xs ${
                        isActive ? "text-brand-gold-light" : "text-muted-foreground"
                      }`}
                    >
                      ({projects.filter((p) => p.category === cat).length})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project, i) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={i}
                  onClick={() => openProject(project)}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center mt-14">
            <Button
              size="lg"
              className="rounded-lg px-8 h-12 text-sm sm:text-base font-semibold bg-brand-navy hover:bg-brand-navy-mid text-white gap-2"
              asChild
            >
              <Link to="/contact">
                <span>Start Your Next Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />

      <ProjectModal project={selectedProject} open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
};

const ProjectCard = ({
  project,
  index,
  onClick,
}: {
  project: ProjectData;
  index: number;
  onClick: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl border border-border bg-background hover:border-brand-navy/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
    >
      <div className="relative overflow-hidden aspect-[16/10] bg-secondary">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute top-3.5 left-3.5 z-10">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-brand-navy bg-background/95 backdrop-blur-sm px-2.5 py-1 rounded-md border border-border">
            {project.category}
          </span>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/95 via-brand-navy-dark/60 to-transparent p-5 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 text-white">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-gold-light mb-1">
            {project.category}
          </span>
          <h4 className="text-base font-bold text-white mb-1.5">{project.title}</h4>
          <p className="text-xs text-white/75 line-clamp-2 leading-relaxed mb-3">
            {project.description}
          </p>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-gold-light">
            <span>View Case Study</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      <div className="p-5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-bold text-foreground group-hover:text-brand-navy transition-colors truncate">
            {project.title}
          </h3>
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            {project.technologies.languages.slice(0, 3).join(" · ")}
          </p>
        </div>
        <div className="w-8 h-8 rounded-lg bg-brand-steel-light group-hover:bg-brand-navy group-hover:text-white flex items-center justify-center text-brand-navy transition-colors shrink-0">
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
};

export default Portfolio;
