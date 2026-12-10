import { ExternalLink, ArrowRight, Code, AlertTriangle, CheckCircle2, Lightbulb, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { ProjectData } from "@/data/portfolioData";

interface ProjectModalProps {
  project: ProjectData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProjectModal = ({ project, open, onOpenChange }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-3xl max-h-[90vh] overflow-y-auto p-0 gap-0 rounded-3xl border border-slate-200/90 bg-white text-slate-900 shadow-2xl">
        {/* Header Image */}
        <div className="relative aspect-[16/10] sm:aspect-video overflow-hidden rounded-t-3xl bg-slate-900">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover filter brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-10 sm:bottom-6 sm:left-8 sm:right-8">
            <span className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-purple-200 bg-purple-900/70 backdrop-blur-md px-3 py-1 rounded-full mb-2 border border-purple-400/30">
              {project.category}
            </span>
            <DialogTitle className="text-lg sm:text-2xl md:text-3xl font-extrabold text-white leading-tight">
              {project.title}
            </DialogTitle>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Description */}
          <div>
            <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-2">Project Overview</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{project.fullDescription}</p>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-3 flex items-center gap-2">
              <Code className="h-4 w-4 text-purple-600" />
              <span>Technologies & Stack</span>
            </h3>
            <div className="space-y-3">
              {project.technologies.languages.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Languages & Frameworks</p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.technologies.languages.map((lang) => (
                      <span key={lang} className="text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200/80 px-3 py-1 rounded-full">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {project.technologies.tools.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Tools & Cloud Services</p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.technologies.tools.map((tool) => (
                      <span key={tool} className="text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1 rounded-full">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm">The Challenge</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{project.challenge}</p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="h-4 w-4 text-emerald-600 shrink-0" />
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Our Solution</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{project.solution}</p>
            </div>
          </div>

          {/* Results */}
          <div>
            <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-purple-600" />
              <span>Results & Business Impact</span>
            </h3>
            <div className="space-y-2">
              {project.results.map((result) => (
                <div key={result} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-600 font-medium">{result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
            {project.projectLink && (
              <Button 
                variant="outline"
                size="lg" 
                className="rounded-full text-xs sm:text-sm w-full sm:w-auto border-slate-200 text-slate-800 hover:bg-slate-50" 
                asChild
              >
                <a href={project.projectLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <ExternalLink className="h-4 w-4" />
                  <span>Visit Live Project</span>
                </a>
              </Button>
            )}
            <Button 
              size="lg" 
              className="rounded-full text-xs sm:text-sm w-full sm:w-auto bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-md shadow-purple-500/25 border-none" 
              asChild
            >
              <a href="/contact" className="flex items-center gap-2">
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectModal;
