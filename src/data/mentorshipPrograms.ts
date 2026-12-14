export type MentorshipProgramSlug =
  | "full-stack-web-development"
  | "mobile-app-development"
  | "ui-ux-design"
  | "ai-automation"
  | "ai-app-saas-engineering"
  | "seo-aeo-geo"
  | "digital-marketing"
  | "graphic-brand-design"
  | "freelancing-service-business"
  | "career-job-readiness";

export type MentorshipLevel = "beginner" | "intermediate" | "advanced";
export type MentorshipFormat = "online" | "in_person_multan" | "hybrid";
export type MentorshipStatus = "new" | "contacted" | "accepted" | "waitlisted" | "rejected";

export interface MentorshipProgram {
  slug: MentorshipProgramSlug;
  title: string;
  shortTitle: string;
  description: string;
  whatYouWorkOn: string[];
  whoItsFor: string;
}

export const MENTORSHIP_PROGRAMS: MentorshipProgram[] = [
  {
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development (React, Next.js, Laravel)",
    shortTitle: "Full-Stack Web Development",
    description:
      "Build production-grade web applications end-to-end with clean React/Next.js frontends, Laravel APIs, and relational databases.",
    whatYouWorkOn: [
      "Component architecture, TypeScript, and state management",
      "REST API design, authentication, and database modeling in Laravel",
      "Deployment, debugging, and senior-level pull request reviews",
    ],
    whoItsFor: "Students, junior developers, and self-taught builders ready for real production standards.",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development (Flutter, React Native)",
    shortTitle: "Mobile App Development",
    description:
      "Ship responsive cross-platform iOS and Android apps with clean architecture, smooth navigation, and reliable API integrations.",
    whatYouWorkOn: [
      "Flutter or React Native app architecture and state management",
      "REST API integration, offline handling, and responsive layouts",
      "Store readiness, performance profiling, and real code audits",
    ],
    whoItsFor: "Aspiring and practicing mobile developers who want senior review on real app builds.",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX & Product Design",
    shortTitle: "UI/UX & Product Design",
    description:
      "Design clear, conversion-focused web and mobile interfaces in Figma with structured design systems and developer-ready handoffs.",
    whatYouWorkOn: [
      "Information architecture, user flows, and wireframing",
      "Typography, spacing, contrast, and reusable Figma component systems",
      "Critiques on real product screens and developer handoff clarity",
    ],
    whoItsFor: "Designers moving from generic templates to cohesive, agency-grade product design.",
  },
  {
    slug: "ai-automation",
    title: "AI Automation & Workflow Agents (n8n, Zapier/Make, LLM agents)",
    shortTitle: "AI Automation & Workflow Agents",
    description:
      "Design and deploy reliable business automations and multi-step AI agents using n8n, Zapier, Make, webhooks, and LLM APIs.",
    whatYouWorkOn: [
      "End-to-end workflow orchestration in n8n, Make, and Zapier",
      "Structured LLM prompting, webhook pipelines, and error recovery",
      "Packaging automations for real client operations and agencies",
    ],
    whoItsFor: "Builders, freelancers, and operators looking to deliver practical AI automation for businesses.",
  },
  {
    slug: "ai-app-saas-engineering",
    title: "AI App & SaaS Engineering (LLMs, RAG, multi-tenant SaaS)",
    shortTitle: "AI App & SaaS Engineering",
    description:
      "Architect and ship scalable AI-powered SaaS products combining LLM APIs, retrieval-augmented generation (RAG), and multi-tenant backends.",
    whatYouWorkOn: [
      "Multi-tenant SaaS architecture, auth, billing, and role permissions",
      "RAG pipelines, vector search, evaluation, and latency/cost control",
      "Turning AI prototypes into maintainable production software",
    ],
    whoItsFor: "Developers and technical founders building AI SaaS products or client platforms.",
  },
  {
    slug: "seo-aeo-geo",
    title: "SEO, AEO & GEO (Google + AI search visibility)",
    shortTitle: "SEO, AEO & GEO",
    description:
      "Master technical SEO, structured data, and answer-first content strategy to rank on Google and earn citations across ChatGPT, Gemini, and Perplexity.",
    whatYouWorkOn: [
      "Technical SEO audits, sitemaps, crawlability, and Schema.org JSON-LD",
      "Keyword research, topical clustering, and answer-first content briefs",
      "GEO/AEO optimization for Google AI Overviews and LLM search engines",
    ],
    whoItsFor: "Marketers, agency specialists, and founders who want measurable organic search skills.",
  },
  {
    slug: "digital-marketing",
    title: "Performance Digital Marketing (Meta & Google Ads)",
    shortTitle: "Performance Digital Marketing",
    description:
      "Plan, launch, and optimize ROI-focused paid acquisition campaigns across Meta and Google Ads with clean tracking and reporting.",
    whatYouWorkOn: [
      "Campaign architecture, audience targeting, and offer positioning",
      "Conversion tracking, pixel setup, and landing page alignment",
      "Live account audits to diagnose wasted spend and scale winners",
    ],
    whoItsFor: "Digital marketers, business owners, and freelancers managing or launching paid ads.",
  },
  {
    slug: "graphic-brand-design",
    title: "Graphic & Brand Identity Design",
    shortTitle: "Graphic & Brand Identity Design",
    description:
      "Develop cohesive visual identities, brand guidelines, and marketing assets that look intentional across web, social, and print.",
    whatYouWorkOn: [
      "Logo systems, color palettes, typography pairings, and brand guides",
      "High-clarity social media, pitch deck, and marketing collateral",
      "Direct senior critiques to sharpen composition and visual hierarchy",
    ],
    whoItsFor: "Graphic designers wanting structured feedback to elevate their portfolio and client work.",
  },
  {
    slug: "freelancing-service-business",
    title: "Freelancing & Service-Business Skills (client acquisition, proposals, delivery)",
    shortTitle: "Freelancing & Service-Business Skills",
    description:
      "Build a dependable client pipeline with sharper positioning, clear scoping, winning proposals, and structured project delivery.",
    whatYouWorkOn: [
      "Offer positioning, profile/portfolio refinement, and outreach systems",
      "Discovery calls, scope definition, milestone pricing, and proposals",
      "Client communication, retention, and avoiding scope creep",
    ],
    whoItsFor: "Freelancers and early agency owners ready to win better clients and deliver consistently.",
  },
  {
    slug: "career-job-readiness",
    title: "Career & Job Readiness (portfolio, CV, interview prep)",
    shortTitle: "Career & Job Readiness",
    description:
      "Prepare for local and remote tech roles with a standout portfolio, sharp CV, realistic mock interviews, and honest skill-gap feedback.",
    whatYouWorkOn: [
      "Portfolio project selection, case-study framing, and GitHub polish",
      "ATS-friendly CV and LinkedIn profile review with direct rewrites",
      "Technical and behavioral mock interviews with actionable feedback",
    ],
    whoItsFor: "Graduates, junior engineers, and career switchers preparing for software and digital roles.",
  },
];

export const PROGRAM_TITLE_MAP: Record<string, string> = Object.fromEntries(
  MENTORSHIP_PROGRAMS.map((p) => [p.slug, p.title])
);

export function getProgramTitle(slug: string): string {
  return PROGRAM_TITLE_MAP[slug] || slug;
}

export const LEVEL_LABELS: Record<MentorshipLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export const FORMAT_LABELS: Record<MentorshipFormat, string> = {
  online: "Online (Remote 1:1)",
  in_person_multan: "In-Person (Multan Studio)",
  hybrid: "Hybrid (Online + Multan)",
};

export const STATUS_LABELS: Record<MentorshipStatus, string> = {
  new: "New",
  contacted: "Contacted",
  accepted: "Accepted",
  waitlisted: "Waitlisted",
  rejected: "Rejected",
};
