import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const SITE_ORIGIN = "https://zaptechnologies.online";
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/logo.png`;

const ORGANIZATION_NODE = {
  "@type": "Organization",
  "@id": `${SITE_ORIGIN}/#organization`,
  name: "Zap Technologies",
  url: SITE_ORIGIN,
  logo: {
    "@type": "ImageObject",
    url: DEFAULT_OG_IMAGE,
  },
  email: "zaptechnologies.online@gmail.com",
  telephone: "+92-301-4174921",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Multan",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  areaServed: "Worldwide",
  sameAs: [
    "https://techbehemoths.com/company/zap-technologies-studio",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+92-301-4174921",
    email: "zaptechnologies.online@gmail.com",
    contactType: "customer service",
    availableLanguage: ["English", "Urdu"],
  },
};

const LOCAL_BUSINESS_NODE = {
  "@type": "LocalBusiness",
  "@id": `${SITE_ORIGIN}/#localbusiness`,
  name: "Zap Technologies",
  description:
    "Full-stack software engineering, dedicated remote developers, custom web & mobile app development, UI/UX design, AI-powered SaaS products, and SEO/AEO/GEO growth studio.",
  url: SITE_ORIGIN,
  image: DEFAULT_OG_IMAGE,
  telephone: "+92-301-4174921",
  email: "zaptechnologies.online@gmail.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Multan",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  parentOrganization: { "@id": `${SITE_ORIGIN}/#organization` },
};

const WEBSITE_NODE = {
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}/#website`,
  name: "Zap Technologies",
  url: SITE_ORIGIN,
  inLanguage: "en",
  publisher: { "@id": `${SITE_ORIGIN}/#organization` },
};

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function breadcrumbNode(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function faqNode(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

function renderNavAndFooter(bodyHtml) {
  return `<noscript data-prerender="seo-snapshot">
  <header>
    <nav aria-label="Primary Navigation">
      <a href="/">Zap Technologies</a>
      <a href="/hire">Hire Developers</a>
      <a href="/mentorship">Mentorship</a>
      <a href="/services">Services</a>
      <a href="/products">Products</a>
      <a href="/portfolio">Portfolio</a>
      <a href="/pricing">Pricing</a>
      <a href="/blog">Blog</a>
      <a href="/about">About</a>
      <a href="/team">Team</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>
  <main>
${bodyHtml}
  </main>
  <footer>
    <p>Zap Technologies — Custom Web, Mobile, AI SaaS &amp; Dedicated Software Engineering Studio. Multan, Pakistan (Worldwide Delivery). Email: zaptechnologies.online@gmail.com | Phone: +92 3014174921</p>
    <nav aria-label="Legal">
      <a href="/privacy-policy">Privacy Policy</a>
      <a href="/terms-conditions">Terms &amp; Conditions</a>
      <a href="/cookie-policy">Cookie Policy</a>
      <a href="/llms.txt">LLMs.txt</a>
    </nav>
    <a href="https://techbehemoths.com/company/zap-technologies-studio" target="_blank" rel="noopener" data-techbehemoths-verification><img src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg" alt="TechBehemoths Verification" /></a>
  </footer>
</noscript>`;
}

function renderFaqSection(faqs) {
  if (!faqs || faqs.length === 0) return "";
  const items = faqs
    .map(
      (f) =>
        `      <dt>${escapeHtml(f.question)}</dt>\n      <dd>${escapeHtml(f.answer)}</dd>`
    )
    .join("\n");
  return `    <section>
      <h2>Frequently Asked Questions</h2>
      <dl>
${items}
      </dl>
    </section>`;
}

function markdownToSimpleHtml(md) {
  if (!md) return "";
  const blocks = md.split(/\n\n+/);
  const out = [];
  for (const raw of blocks) {
    const block = raw.trim();
    if (!block) continue;
    if (block.startsWith("### ")) {
      out.push(`      <h3>${escapeHtml(block.slice(4))}</h3>`);
    } else if (block.startsWith("## ")) {
      out.push(`      <h2>${escapeHtml(block.slice(3))}</h2>`);
    } else if (block.startsWith("|")) {
      const rows = block
        .split("\n")
        .map((r) => r.trim())
        .filter((r) => r.startsWith("|") && !/^\|[\s\-:|]+\|$/.test(r));
      if (rows.length > 0) {
        const toCells = (row, tag) =>
          row
            .slice(1, -1)
            .split("|")
            .map((c) => `<${tag}>${escapeHtml(c.trim().replace(/\*\*/g, ""))}</${tag}>`)
            .join("");
        const [head, ...bodyRows] = rows;
        const thead = `<thead><tr>${toCells(head, "th")}</tr></thead>`;
        const tbody = `<tbody>${bodyRows.map((r) => `<tr>${toCells(r, "td")}</tr>`).join("")}</tbody>`;
        out.push(`      <table>${thead}${tbody}</table>`);
      }
    } else if (block.startsWith("- ") || /^\d+\.\s/.test(block)) {
      const isOrdered = /^\d+\.\s/.test(block);
      const tag = isOrdered ? "ol" : "ul";
      const items = block
        .split("\n")
        .map((line) => line.replace(/^(-|\d+\.)\s+/, "").replace(/\*\*/g, ""))
        .map((line) => `<li>${escapeHtml(line)}</li>`)
        .join("");
      out.push(`      <${tag}>${items}</${tag}>`);
    } else {
      const clean = block
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
        .replace(/\*\*/g, "");
      out.push(`      <p>${escapeHtml(clean)}</p>`);
    }
  }
  return out.join("\n");
}

const SERVICES = [
  {
    slug: "web-development",
    title: "Web Development",
    seoTitle: "Custom Web Development Services",
    keywords: "custom web development, React development, Next.js agency, Laravel development, e-commerce websites, Zap Technologies",
    description:
      "Custom, high-performance React, Next.js, TypeScript, and Laravel web development services built for speed, Core Web Vitals, SEO, and business scale.",
    summary:
      "Zap Technologies designs and engineers custom business websites, e-commerce platforms, and scalable web applications using React.js, Next.js, TypeScript, Laravel, and Node.js. Packages start from $100 with 3–20 day delivery.",
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Laravel", "Node.js", "PostgreSQL", "AWS"],
    faqs: [
      {
        question: "How long does a typical web development project take?",
        answer: "A starter or business website takes 3–10 days, while complex custom web applications and e-commerce platforms take 2–6 weeks with weekly milestone previews.",
      },
      {
        question: "What is included in web development pricing?",
        answer: "Pricing covers UI/UX design, full-stack development, responsive mobile testing, foundational SEO, QA, and deployment. Ongoing maintenance is available separately.",
      },
      {
        question: "Can you redesign my existing website without losing SEO?",
        answer: "Yes. We preserve high-ranking URLs, configure 301 redirects, migrate content cleanly, and upgrade Core Web Vitals.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    seoTitle: "Custom Mobile App Development Services",
    keywords: "mobile app development, Flutter app development, React Native agency, iOS Android app development, cross-platform apps",
    description:
      "End-to-end iOS and Android mobile app development using Flutter, React Native, Swift, and Kotlin—from MVP to App Store and Google Play launch.",
    summary:
      "Zap Technologies builds native iOS/Android and cross-platform Flutter and React Native mobile apps with offline sync, push notifications, payment gateways, and full App Store & Google Play submission.",
    stack: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Laravel API", "GraphQL"],
    faqs: [
      {
        question: "Should I build a native or cross-platform mobile app?",
        answer: "Cross-platform frameworks like Flutter and React Native deliver iOS and Android from one codebase with near-native performance and 40%+ lower cost for most startups.",
      },
      {
        question: "How long does mobile app development take?",
        answer: "A starter mobile MVP ships in 2–3 weeks, cross-platform business apps in 3–6 weeks, and enterprise apps in 6–10 weeks.",
      },
      {
        question: "Do you handle Apple App Store and Google Play submission?",
        answer: "Yes, we manage build signing, store listings, privacy compliance, and review submission for both stores.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    seoTitle: "Professional UI/UX Design Services",
    keywords: "UI UX design services, SaaS product design, Figma design system, conversion optimization, web app UX",
    description:
      "Human-centered UI/UX design, user research, clickable Figma prototypes, and WCAG-accessible design systems for high-converting SaaS and web apps.",
    summary:
      "Our product designers turn complex workflows into intuitive, conversion-optimized interfaces through UX research, interactive Figma prototypes, and developer-ready design systems.",
    stack: ["Figma", "Design Tokens", "Prototyping", "UX Research", "WCAG Accessibility", "Storybook"],
    faqs: [
      {
        question: "How long does a UI/UX design sprint take?",
        answer: "MVP UI/UX sprints take 1–2 weeks, while full multi-role SaaS design systems typically take 3–4 weeks.",
      },
      {
        question: "Do you deliver developer-ready Figma files?",
        answer: "Yes. Every project includes responsive Figma frames, component variants, interaction states, and clean Dev Mode specs.",
      },
    ],
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance & Services",
    seoTitle: "Website Maintenance & Support Services",
    keywords: "website maintenance services, website security patching, 24/7 uptime monitoring, Core Web Vitals optimization",
    description:
      "24/7 website maintenance, automated daily backups, security patching, Core Web Vitals speed tuning, and 99.4% uptime monitoring.",
    summary:
      "Keep your business website fast, secure, and online 24/7 with proactive uptime monitoring, off-site backups, framework/dependency patching, and quarterly speed optimization.",
    stack: ["Uptime Monitoring", "SSL/HTTPS Hardening", "Automated Backups", "Core Web Vitals", "Staging QA"],
    faqs: [
      {
        question: "Do you maintain websites built by another agency?",
        answer: "Yes. We begin with a security and performance audit before taking over ongoing support for React, Laravel, Next.js, WordPress, or Shopify sites.",
      },
      {
        question: "What is included in a maintenance retainer?",
        answer: "24/7 uptime alerts, daily backups, security updates, broken-link checks, speed tuning, and priority engineering support.",
      },
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    seoTitle: "Professional Graphic Design Services",
    keywords: "graphic design services, brand identity design, logo design, pitch deck design, marketing collateral",
    description:
      "Cohesive brand identity systems, responsive logo suites, typography guidelines, pitch decks, and conversion-focused marketing visuals.",
    summary:
      "Zap Technologies crafts memorable brand identities—including logo suites, color/typography systems, brand guidelines PDFs, pitch decks, and social/ad creative kits.",
    stack: ["Brand Identity", "Logo Systems", "Figma", "Adobe Illustrator", "Pitch Decks", "Ad Creatives"],
    faqs: [
      {
        question: "What file formats are delivered for brand identity projects?",
        answer: "You receive editable vector source files (SVG, AI/EPS, Figma) plus web-ready PNG and print-ready PDF assets with 100% ownership.",
      },
      {
        question: "How long does a startup brand identity package take?",
        answer: "Most complete brand identity packages ship in 1–2 weeks.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    seoTitle: "Data-Driven Digital Marketing Services",
    keywords: "digital marketing agency, Google Ads management, Meta Ads ROI, lead generation, performance marketing",
    description:
      "Performance digital marketing across Google Search Ads and Meta Ads, paired with high-speed landing pages and clean GA4/CAPI conversion tracking.",
    summary:
      "We scale qualified business leads through high-intent Google Search campaigns, Meta Ads retargeting, message-matched landing pages, and transparent Cost Per Qualified Lead (CPQL) reporting.",
    stack: ["Google Search Ads", "Meta Ads", "GA4", "Meta CAPI", "Conversion Landing Pages", "A/B Testing"],
    faqs: [
      {
        question: "Should my business start with Google Ads or Meta Ads?",
        answer: "Google Search Ads capture active high-intent buyers, while Meta Ads excel at demand generation and retargeting. Combining both delivers the lowest blended CAC.",
      },
      {
        question: "Do you build landing pages and conversion tracking too?",
        answer: "Yes. We build fast dedicated landing pages and wire GA4, Meta Pixel, and Conversions API tracking end to end.",
      },
    ],
  },
  {
    slug: "seo",
    title: "Search Engine Optimisation",
    seoTitle: "Professional SEO, AEO & GEO Services",
    keywords: "SEO services, Answer Engine Optimization, AEO, Generative Engine Optimization, GEO, AI search optimization, technical SEO",
    description:
      "Technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) to rank on Google, AI Overviews, ChatGPT, Perplexity, Gemini, and Grok.",
    summary:
      "Zap Technologies engineers technical SEO, JSON-LD structured data, llms.txt discovery, Core Web Vitals, and topical authority clusters so your brand ranks on Google and gets cited by AI answer engines.",
    stack: ["Technical SEO", "AEO & GEO", "JSON-LD @graph", "llms.txt", "Core Web Vitals", "Local SEO"],
    faqs: [
      {
        question: "What is the difference between SEO, AEO, and GEO?",
        answer: "SEO optimizes for traditional search rankings, AEO targets direct answers and AI Overviews, and GEO optimizes your brand to be cited by ChatGPT, Perplexity, Gemini, Claude, and Grok.",
      },
      {
        question: "Can you optimize React SPAs and WordPress sites for AI search?",
        answer: "Yes. We implement static pre-rendering, XML sitemaps, structured JSON-LD schemas, and llms.txt across modern JS and CMS platforms.",
      },
    ],
  },
  {
    slug: "ai-based-app",
    title: "AI Based App",
    seoTitle: "AI-Powered Application Development",
    keywords: "AI app development, LLM integration, RAG chatbot development, AI workflow automation, custom AI agents",
    description:
      "Custom AI application development—RAG knowledge chatbots, autonomous LLM workflow agents, document extraction, and secure enterprise guardrails.",
    summary:
      "We build production AI applications grounded in your company data using RAG (PGVector), structured tool-calling agents, and server-side guardrails that cut support and ops overhead by 50–70%.",
    stack: ["OpenAI / Claude / Gemini APIs", "Python FastAPI", "Laravel", "PGVector RAG", "AI Agents", "Prompt Guardrails"],
    faqs: [
      {
        question: "Do we need to train our own AI model?",
        answer: "No. Grounding frontier LLM APIs in your verified data via RAG and structured tool-calling delivers higher accuracy at a fraction of the cost.",
      },
      {
        question: "How long does it take to launch a custom AI app or RAG chatbot?",
        answer: "A production RAG chatbot or document-automation pipeline typically launches in 2–4 weeks.",
      },
    ],
  },
  {
    slug: "ai-based-saas",
    title: "AI Based SaaS Products",
    seoTitle: "AI-Powered SaaS Product Development",
    keywords: "AI SaaS development, multi-tenant SaaS architecture, build AI SaaS, Stripe metered billing, SaaS engineering agency",
    description:
      "End-to-end multi-tenant AI SaaS engineering—tenant isolation, async LLM queues, SSE streaming, Stripe usage-based billing, and RBAC dashboards.",
    summary:
      "Zap Technologies architects and ships investor-ready multi-tenant AI SaaS platforms with strict tenant isolation, Redis/Laravel async AI pipelines, Stripe credit/subscription billing, and API-first scaling.",
    stack: ["React / Next.js", "Laravel / FastAPI", "PostgreSQL + PGVector", "Redis Queues", "Stripe Billing", "SSE Streaming"],
    faqs: [
      {
        question: "How long does it take to build a multi-tenant AI SaaS MVP?",
        answer: "A focused multi-tenant AI SaaS MVP with authentication, Stripe billing, and one core AI workflow ships in 4–8 weeks.",
      },
      {
        question: "How do you protect margins against LLM API token costs?",
        answer: "We implement a real-time per-tenant credit ledger tied to Stripe tiers, model routing, caching, and backend rate limits.",
      },
    ],
  },
];

const HOME_FAQS = [
  {
    question: "Which services does Zap Technologies offer?",
    answer:
      "We offer end-to-end digital engineering across Web Development, Mobile App Development (iOS & Android), UI/UX Design, AI-Based Apps & SaaS, Digital Marketing, SEO/AEO/GEO Optimization, Website Maintenance, and Graphic Design.",
  },
  {
    question: "How much will my website or app project cost?",
    answer:
      "Starter custom websites begin from $100, business websites range from $300–$600, mobile apps from $150–$1,500+, and hourly senior advisory is $12/hour. We provide transparent milestone proposals after a free discovery call.",
  },
  {
    question: "How long does it take to launch a typical project?",
    answer:
      "Most marketing websites and MVPs ship within 2–4 weeks, while full-scale custom SaaS platforms and mobile apps typically take 4–12 weeks depending on complexity.",
  },
  {
    question: "Do you work with international and remote clients?",
    answer:
      "Yes. From our studio in Multan, Pakistan, we partner with founders, startups, and enterprise teams worldwide across US, UK, EU, MENA, and APAC time zones.",
  },
  {
    question: "Can I hire dedicated developers from your team?",
    answer:
      "Yes. You can hire vetted React, Next.js, Laravel, Flutter, or AI engineers—or a complete dedicated software team—with 3–7 day onboarding via /hire.",
  },
  {
    question: "What kind of post-launch support do you provide?",
    answer:
      "We provide 24/7 uptime monitoring (99.4% SLA), automated backups, security patching, Core Web Vitals tuning, and continuous feature iteration.",
  },
];

const HIRE_FAQS = [
  {
    question: "How fast can I hire a software developer or dedicated team at Zap Technologies?",
    answer:
      "After a brief technical scoping call, we match vetted React, Next.js, Laravel, Flutter, or AI engineers and begin sprint onboarding within 3–7 business days.",
  },
  {
    question: "What does it cost to hire a dedicated software developer or team?",
    answer:
      "Partnering with Zap Technologies saves 50–65% compared to US/UK in-house hires, with flexible monthly retainers, milestone-based squads, or $12/hour senior advisory.",
  },
  {
    question: "Can I hire React, Next.js, Laravel, Flutter, or AI engineers individually?",
    answer:
      "Yes. You can hire a single specialist to extend your in-house team or a complete cross-functional software squad (Frontend, Backend, Mobile, UI/UX, AI, QA).",
  },
  {
    question: "Do you sign NDAs and transfer 100% intellectual property ownership?",
    answer:
      "Yes. Every engagement includes strict NDA protection, direct commits to your GitHub/GitLab repositories, and 100% IP transfer.",
  },
];

const PRICING_FAQS = [
  {
    question: "What is included in project pricing?",
    answer:
      "Our pricing covers full-cycle UI/UX design, software development, QA testing, deployment, and initial post-launch support with zero hidden fees.",
  },
  {
    question: "Can we pay in milestone installments?",
    answer:
      "Yes. Projects kick off with a 30% upfront deposit followed by transparent milestone-based releases as features are delivered and approved.",
  },
  {
    question: "Do you offer hourly advisory or dedicated developer retainers?",
    answer:
      "Yes. Hourly senior engineering advisory is $12/hour, and we also offer discounted multi-service bundles and dedicated monthly engineering retainers.",
  },
];

const FALLBACK_BLOG_POSTS = [
  {
    slug: "build-production-ready-ai-web-mobile-mvp-in-4-weeks",
    title: "How to Build a Production-Ready AI-Powered Web & Mobile MVP in 4 Weeks",
    excerpt: "A practical 4-week engineering blueprint from Zap Technologies for shipping a scalable web, mobile, or AI SaaS MVP without accumulating technical debt.",
    tldr_answer: "Building a production-ready AI-powered web or mobile MVP in 4 weeks requires scoping one core user workflow, choosing a proven full-stack foundation (React/TypeScript + Laravel API or Flutter), integrating managed LLM APIs with guardrails, and shipping weekly milestones with QA and technical SEO baked in from day one.",
    category: "Software Engineering",
    tags: ["MVP Development", "AI Engineering", "Web Development", "Mobile App MVP", "Laravel API", "React TypeScript"],
    author_name: "Zap Technologies Engineering Team",
    author_role: "Full-Stack & AI Architects",
    reading_time_minutes: 6,
    meta_title: "How to Build an AI Web & Mobile MVP in 4 Weeks | Zap Tech",
    meta_description: "Learn how to scope, architect, and launch a production-ready AI web or mobile MVP in 4 weeks using React, Laravel, Flutter, and reliable LLM API guardrails.",
    published_at: "2026-12-11T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "custom-web-development-cost-timeline-business-guide",
    title: "Custom Web Development Cost, Timeline & Tech Stack Guide for Businesses in 2026",
    excerpt: "Compare custom web development costs, delivery timelines, and modern React, Next.js, and Laravel stacks so you can budget and launch a high-converting business website.",
    tldr_answer: "Custom web development costs range from $100–$600 for business websites to $900–$1,500+ for e-commerce or custom portals, shipping in 5–20 days.",
    category: "Web Development",
    tags: ["Custom Web Development", "Web Development Cost", "React Development", "Next.js Agency", "Laravel Development"],
    author_name: "Zap Technologies Engineering Team",
    author_role: "Full-Stack Web Architects",
    reading_time_minutes: 7,
    meta_title: "Custom Web Development Cost & Timeline Guide (2026) | Zap Tech",
    meta_description: "Compare custom web development costs ($100–$1,500+), timelines, and React/Next.js/Laravel tech stacks to plan a fast, SEO-ready business website.",
    published_at: "2026-12-09T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "mobile-app-development-guide-flutter-react-native-cost",
    title: "React Native App Development Cost & Flutter vs React Native Guide (2026)",
    excerpt: "Compare React Native app development cost in the US/UK vs. dedicated remote teams, explore pricing by complexity, and choose between Flutter vs. React Native in 2026.",
    tldr_answer: "React Native app development costs $25,000–$120,000+ with US/UK agencies, or $150–$1,500+ for focused MVPs and $3,000–$15,000+ for full custom apps with a dedicated remote studio like Zap Technologies.",
    category: "Mobile Apps",
    tags: ["react native app development cost", "flutter vs react native", "react native vs flutter", "react native app development pricing", "Mobile App Development"],
    author_name: "Zap Technologies Engineering Team",
    author_role: "Mobile & Cross-Platform Engineers",
    reading_time_minutes: 8,
    meta_title: "React Native App Development Cost & Flutter vs React Native (2026)",
    meta_description: "How much does React Native app development cost in 2026? Compare US/UK vs remote pricing ($150–$1,500+ MVPs to enterprise) and Flutter vs React Native benchmarks.",
    published_at: "2026-12-15T10:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "ui-ux-design-process-conversion-saas-web-apps",
    title: "UI/UX Design Process for High-Converting SaaS & Web Applications",
    excerpt: "Learn the 5-stage UI/UX design process—from user research and Figma wireframes to scalable design systems—that boosts SaaS adoption and lowers churn.",
    tldr_answer: "High-converting SaaS UI/UX design follows five stages: user research, wireframing, interactive Figma prototyping, reusable design-system tokens, and developer handoff.",
    category: "UI/UX Design",
    tags: ["UI UX Design", "SaaS Product Design", "Figma Design System", "Conversion Rate Optimization"],
    author_name: "Zap Technologies Product Design Team",
    author_role: "Lead UI/UX Designers",
    reading_time_minutes: 6,
    meta_title: "UI/UX Design Process for High-Converting SaaS Apps | Zap Tech",
    meta_description: "Discover the 5-stage SaaS UI/UX design process—from user research and Figma prototypes to scalable design systems—that boosts conversions and lowers churn.",
    published_at: "2026-12-05T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "ai-app-development-llm-chatbots-automation-for-business",
    title: "AI App Development for Businesses: LLM Chatbots, RAG & Workflow Automation Guide",
    excerpt: "Practical guide to building production AI apps—RAG knowledge chatbots, autonomous workflow agents, and document automation—with predictable ROI and guardrails.",
    tldr_answer: "Production AI app development solves operational bottlenecks using RAG knowledge chatbots, structured tool-calling agents, and automated document pipelines.",
    category: "AI & Automation",
    tags: ["AI App Development", "LLM Integration", "RAG Chatbot", "AI Workflow Automation", "AI Agents for Business"],
    author_name: "Zap Technologies AI Architecture Team",
    author_role: "AI & Automation Engineers",
    reading_time_minutes: 7,
    meta_title: "AI App Development: LLM Chatbots & Automation Guide | Zap Tech",
    meta_description: "Learn how businesses build production AI apps, RAG chatbots, and automated LLM workflows with strict guardrails, predictable costs, and measurable ROI.",
    published_at: "2026-12-03T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "build-scalable-ai-saas-platform-architecture-guide",
    title: "How to Architect a Scalable Multi-Tenant AI SaaS Platform from Scratch",
    excerpt: "Blueprint for building a multi-tenant AI SaaS product—covering tenant isolation, usage-based Stripe billing, async AI queues, and API-first scaling.",
    tldr_answer: "Scalable AI SaaS architecture requires multi-tenant data isolation, async background queues for LLM jobs, metered Stripe credit billing, and real-time analytics.",
    category: "AI & Automation",
    tags: ["AI SaaS Development", "Multi-Tenant Architecture", "SaaS Billing Stripe", "Build AI SaaS"],
    author_name: "Zap Technologies AI Architecture Team",
    author_role: "SaaS & Cloud Architects",
    reading_time_minutes: 7,
    meta_title: "How to Build a Scalable Multi-Tenant AI SaaS Platform | Zap Tech",
    meta_description: "Complete blueprint for multi-tenant AI SaaS architecture: tenant isolation, async LLM queues, Stripe usage billing, and API-first scaling.",
    published_at: "2026-12-01T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "seo-aeo-geo-ai-search-optimization-rank-google-llms",
    title: "SEO, AEO & GEO Guide: How to Rank on Google, ChatGPT, Perplexity & AI Overviews",
    excerpt: "Master traditional SEO alongside Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) so your brand ranks on Google and gets cited by LLMs.",
    tldr_answer: "Ranking in 2026 unites technical SEO, AEO, and GEO using clean crawlable URLs, JSON-LD schema, answer-first summaries, comparison tables, and llms.txt.",
    category: "SEO & Growth",
    tags: ["SEO Services", "Answer Engine Optimization", "Generative Engine Optimization", "AI Search Optimization", "llms.txt"],
    author_name: "Zap Technologies Growth & SEO Team",
    author_role: "SEO, AEO & GEO Strategists",
    reading_time_minutes: 7,
    meta_title: "SEO, AEO & GEO Guide: Rank on Google & AI LLMs | Zap Tech",
    meta_description: "Learn how to combine technical SEO, Answer Engine Optimization (AEO), and GEO with JSON-LD and llms.txt to rank on Google, ChatGPT, Perplexity, and Gemini.",
    published_at: "2026-11-28T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "digital-marketing-meta-google-ads-roi-lead-generation",
    title: "Performance Digital Marketing Guide: Scaling Qualified Leads with Meta & Google Ads",
    excerpt: "How to structure high-ROI Google Search and Meta Ads funnels, server-side conversion tracking, and landing pages that turn ad spend into qualified sales leads.",
    tldr_answer: "Profitable digital marketing pairs high-intent Google Search Ads with Meta Ads retargeting, fast dedicated landing pages, and server-side conversion tracking.",
    category: "SEO & Growth",
    tags: ["Digital Marketing Agency", "Google Ads Management", "Meta Ads ROI", "Lead Generation Funnel"],
    author_name: "Zap Technologies Growth & SEO Team",
    author_role: "Performance Marketing Specialists",
    reading_time_minutes: 6,
    meta_title: "Digital Marketing Guide: Google & Meta Ads ROI | Zap Tech",
    meta_description: "Scale qualified leads with high-ROI Google Search & Meta Ads, message-matched landing pages, and clean conversion tracking. Practical 2026 playbook.",
    published_at: "2026-11-25T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "website-maintenance-security-uptime-checklist-businesses",
    title: "Website Maintenance, Security & Speed Optimization Checklist for Businesses",
    excerpt: "Protect revenue and Google rankings with this monthly website maintenance checklist covering uptime monitoring, security patching, backups, and Core Web Vitals.",
    tldr_answer: "Proactive website maintenance protects revenue and SEO through daily off-site backups, 24/7 uptime monitoring, security patches, and Core Web Vitals tuning.",
    category: "Web Development",
    tags: ["Website Maintenance", "Website Security", "Core Web Vitals", "Speed Optimization", "Uptime Monitoring"],
    author_name: "Zap Technologies Engineering Team",
    author_role: "DevOps & Site Reliability Engineers",
    reading_time_minutes: 6,
    meta_title: "Website Maintenance, Security & Speed Checklist | Zap Tech",
    meta_description: "Use this practical website maintenance checklist—backups, 24/7 uptime monitoring, security patching, and Core Web Vitals tuning—to protect revenue and SEO.",
    published_at: "2026-11-22T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "brand-identity-graphic-design-guide-growing-businesses",
    title: "Brand Identity & Graphic Design Guide for Startups & Growing Businesses",
    excerpt: "Build a memorable brand identity—logo system, typography, color palette, pitch decks, and marketing visuals—that commands trust and higher pricing.",
    tldr_answer: "A cohesive brand identity combines a versatile logo suite, distinct typography, documented color palette, and consistent digital and print marketing assets.",
    category: "UI/UX Design",
    tags: ["Brand Identity Design", "Graphic Design Services", "Logo Design", "Brand Guidelines", "Startup Branding"],
    author_name: "Zap Technologies Product Design Team",
    author_role: "Brand & Visual Designers",
    reading_time_minutes: 5,
    meta_title: "Brand Identity & Graphic Design Guide for Businesses | Zap Tech",
    meta_description: "Learn what goes into a complete brand identity—logo systems, typography, guidelines, and marketing visuals—to build instant buyer trust and scale faster.",
    published_at: "2026-11-18T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "hire-dedicated-developers-pakistan-remote-engineering-guide",
    title: "How to Hire Dedicated Remote Developers in Pakistan: Cost, Vetting & Scaling Guide",
    excerpt: "Practical guide for global startups and agencies to hire vetted remote React, Next.js, Laravel, Flutter, and AI developers in Pakistan with zero hiring friction.",
    tldr_answer: "Hiring dedicated remote developers from Pakistan gives global startups senior React, Next.js, Laravel, Flutter, and AI talent at 50–65% lower cost with 3–7 day onboarding.",
    category: "Software Engineering",
    tags: ["Hire Dedicated Developers", "Remote Developers Pakistan", "Hire React Developers", "Hire Laravel Developers", "Staff Augmentation"],
    author_name: "Zap Technologies Engineering Team",
    author_role: "Engineering Leadership",
    reading_time_minutes: 6,
    meta_title: "Hire Dedicated Developers in Pakistan: 2026 Guide | Zap Tech",
    meta_description: "Learn how global startups hire vetted React, Next.js, Laravel, Flutter & AI developers in Pakistan—covering cost savings, vetting, and sprint onboarding.",
    published_at: "2026-11-14T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "software-development-company-usa-uk-startups-guide",
    title: "Custom Software & Dedicated Development Partner for US & UK Startups: Costs, Timezones & Hiring Guide (2026)",
    excerpt: "How US and UK startups partner with a vetted remote engineering studio in Pakistan to ship React, Laravel, React Native, and AI SaaS products 50–65% faster and leaner.",
    tldr_answer: "US and UK startups partnering with Zap Technologies cut software engineering costs 50–65% with 3–5 hours of EST/GMT overlap, NDA protection, and 100% GitHub IP ownership.",
    category: "Software Engineering",
    tags: ["software development partner USA UK", "offshore software development for US startups", "hire dedicated developers UK USA", "custom software development agency"],
    author_name: "Zap Technologies Engineering Team",
    author_role: "Global Delivery & Architecture Leads",
    reading_time_minutes: 7,
    meta_title: "Software Development Partner for US & UK Startups (2026) | Zap Tech",
    meta_description: "Discover how US & UK startups cut software engineering costs 50–65% with Zap Technologies' remote React, Laravel, React Native & AI teams with EST/GMT overlap.",
    published_at: "2026-12-15T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "software-ai-saas-development-company-dubai-uae",
    title: "Custom Software, AI, SaaS & Real Estate Tech Development for Dubai & UAE Businesses",
    excerpt: "How Dubai and UAE companies build custom software, AI automation, multi-tenant SaaS, and PropTech real estate CRMs with a dedicated near-timezone engineering partner.",
    tldr_answer: "Dubai and UAE businesses partner with Zap Technologies (1 hour ahead of GST) for custom software, AI chatbots, multi-tenant SaaS, and PropTech CRMs at 50%+ lower cost.",
    category: "AI & Automation",
    tags: ["software development company in Dubai", "custom software development Dubai", "AI development company Dubai", "SaaS development company Dubai", "real estate software development Dubai"],
    author_name: "Zap Technologies AI Architecture Team",
    author_role: "AI, SaaS & Regional Delivery Architects",
    reading_time_minutes: 6,
    meta_title: "Software, AI, SaaS & PropTech Development for Dubai & UAE | Zap Tech",
    meta_description: "Build custom software, AI chatbots, multi-tenant SaaS, and real estate PropTech CRMs for Dubai & UAE businesses with a 1-hour-overlap remote engineering studio.",
    published_at: "2026-12-14T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "software-mobile-app-ai-development-saudi-arabia-riyadh-jeddah",
    title: "Mobile App, Custom Software & AI Chatbot Development for Riyadh, Jeddah & Saudi Arabia (Vision 2030)",
    excerpt: "How Saudi businesses in Riyadh and Jeddah ship Arabic/RTL mobile apps, custom software, and AI chatbots for Vision 2030 with a dedicated remote engineering partner.",
    tldr_answer: "Businesses in Riyadh, Jeddah, and Saudi Arabia partner with Zap Technologies (2 hours ahead of AST) for bilingual Arabic/RTL mobile apps, custom software, and AI chatbots.",
    category: "Mobile Apps",
    tags: ["software development company in Riyadh", "mobile app development company in Jeddah", "AI chatbot development company in Saudi Arabia", "Saudi Vision 2030 software development"],
    author_name: "Zap Technologies Engineering Team",
    author_role: "Mobile & AI Solutions Architects",
    reading_time_minutes: 6,
    meta_title: "Mobile App, Software & AI Development for Saudi Arabia | Zap Tech",
    meta_description: "Build Arabic/RTL mobile apps, custom software, and AI chatbots for Riyadh, Jeddah & Saudi Vision 2030 with Zap Technologies' near-timezone engineering team.",
    published_at: "2026-12-13T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
  {
    slug: "software-house-pakistan-multan-lahore-custom-healthcare-software",
    title: "Software House in Pakistan (Multan & Lahore): Custom Web, Mobile, AI & Healthcare Software Guide",
    excerpt: "How to evaluate a software house in Multan, Lahore, or across Pakistan for custom web, mobile, AI SaaS, and secure healthcare/telemedicine software in 2026.",
    tldr_answer: "Headquartered in Multan, Zap Technologies delivers custom web, mobile, AI SaaS, and HIPAA-aware healthcare/telemedicine portals for clients across Multan, Lahore, Pakistan, and worldwide.",
    category: "Software Engineering",
    tags: ["software house in Pakistan", "software house in Multan", "software development company in Multan", "software house in Lahore", "healthcare software development company in Pakistan"],
    author_name: "Zap Technologies Engineering Team",
    author_role: "Full-Stack & Healthcare Systems Architects",
    reading_time_minutes: 6,
    meta_title: "Software House in Pakistan (Multan & Lahore): Web & Healthcare",
    meta_description: "Compare software houses in Multan & Lahore, Pakistan for custom web, mobile, AI SaaS & HIPAA-aware healthcare software with transparent milestone pricing.",
    published_at: "2026-12-12T09:00:00Z",
    key_takeaways: [],
    faqs: [],
    content: "",
  },
];

function loadBlogPosts() {
  const seedJsonPath = path.join(ROOT_DIR, "backend", "database", "seeders", "data", "seo_blog_posts.json");
  if (fs.existsSync(seedJsonPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(seedJsonPath, "utf-8"));
      if (Array.isArray(parsed) && parsed.length > 0) {
        return { posts: parsed, source: "backend/database/seeders/data/seo_blog_posts.json" };
      }
    } catch (err) {
      console.warn(`[prerender-seo] Warning: Failed to parse ${seedJsonPath}, using fallback metadata:`, err.message);
    }
  }
  return { posts: FALLBACK_BLOG_POSTS, source: "built-in pillar blog index" };
}

function buildRoutes(blogPosts) {
  const routes = [];

  // 1. Home (/)
  routes.push({
    route: "/",
    title: "Zap Technologies | Software House in Multan — Web, App & AI",
    description:
      "Zap Technologies is a software house in Multan, Pakistan building custom web, mobile, AI SaaS, SEO/AEO/GEO solutions, and dedicated remote developer teams.",
    keywords:
      "Zap Technologies, custom software development, hire a software developer, hire a software team, web development, mobile app development, AI SaaS development, SEO AEO GEO",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      LOCAL_BUSINESS_NODE,
      WEBSITE_NODE,
      {
        "@type": "ItemList",
        name: "Zap Technologies Services",
        itemListElement: SERVICES.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.seoTitle,
          url: `${SITE_ORIGIN}/services/${s.slug}`,
        })),
      },
      faqNode(HOME_FAQS),
    ],
    bodyHtml: `    <section>
      <h1>Building Modern Software, Web, Mobile &amp; AI Solutions That Scale</h1>
      <p>Zap Technologies is a full-stack software engineering studio in Multan, Pakistan serving 150+ clients worldwide with 85+ shipped products, 98% retention, 2–4 week MVP turnarounds, and 99.4% uptime SLA.</p>
      <p><a href="/hire">Hire a Software Developer or Dedicated Team</a> | <a href="/services">Explore All 9 Services</a> | <a href="/pricing">View Transparent Pricing</a> | <a href="/contact">Get a Free Consultation</a></p>
    </section>
    <section>
      <h2>Core Engineering &amp; Growth Services</h2>
      <ul>
${SERVICES.map((s) => `        <li><a href="/services/${s.slug}"><strong>${escapeHtml(s.seoTitle)}</strong></a>: ${escapeHtml(s.description)}</li>`).join("\n")}
      </ul>
    </section>
${renderFaqSection(HOME_FAQS)}`,
  });

  // 2. Hire a Developer (/hire)
  routes.push({
    route: "/hire",
    title: "Hire a Software Developer or Dedicated Software Team | Zap Technologies",
    description:
      "Hire vetted remote React, Next.js, Laravel, Node.js, Flutter, React Native, and AI software developers—or a full dedicated engineering team—in 3–7 days with 50–65% cost savings and 100% IP ownership.",
    keywords:
      "hire a software developer, hire a software team, hire dedicated developers, remote engineering team, hire React developer, hire Laravel developer, hire Flutter developer, hire AI developer, staff augmentation Pakistan",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      {
        "@type": "Service",
        name: "Dedicated Software Developers & Remote Engineering Teams",
        serviceType: "Software Staff Augmentation & Dedicated Engineering",
        provider: { "@id": `${SITE_ORIGIN}/#organization` },
        areaServed: "Worldwide",
        url: `${SITE_ORIGIN}/hire`,
        description:
          "Hire vetted React, Next.js, Laravel, Flutter, React Native, and AI developers or complete cross-functional software engineering teams with 3–7 day onboarding.",
      },
      {
        "@type": "OfferCatalog",
        name: "Developer Hiring & Team Engagement Models",
        itemListElement: [
          { "@type": "Offer", name: "Hourly Engineering Advisory", price: "12", priceCurrency: "USD" },
          { "@type": "Offer", name: "Dedicated Individual Software Developer" },
          { "@type": "Offer", name: "Full Dedicated Software Engineering Team" },
        ],
      },
      faqNode(HIRE_FAQS),
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Hire a Software Developer", url: `${SITE_ORIGIN}/hire` },
      ]),
    ],
    bodyHtml: `    <section>
      <h1>Hire a Software Developer or Dedicated Software Team</h1>
      <p><strong>Quick Answer:</strong> Zap Technologies lets startups, agencies, and enterprise teams hire vetted senior React, Next.js, Laravel, Node.js, Flutter, React Native, and AI engineers—or a full dedicated software squad—in 3–7 business days at 50–65% lower cost than US/UK in-house hires, with NDA protection, overlapping time-zone hours, direct GitHub commits, and 100% IP ownership.</p>
      <table>
        <thead><tr><th>Factor</th><th>Individual Dedicated Developer</th><th>Dedicated Software Team</th></tr></thead>
        <tbody>
          <tr><td>Best For</td><td>Extending an existing in-house engineering team</td><td>End-to-end MVP, SaaS, or multi-platform product delivery</td></tr>
          <tr><td>Onboarding Speed</td><td>3–7 business days</td><td>5–10 business days</td></tr>
          <tr><td>Specialists</td><td>React, Next.js, Laravel, Flutter, React Native, Python/AI</td><td>Frontend + Backend + Mobile/AI + UI/UX + QA</td></tr>
          <tr><td>IP &amp; Security</td><td>NDA + direct commits to client repo + 100% IP</td><td>NDA + direct commits to client repo + 100% IP</td></tr>
        </tbody>
      </table>
      <p><a href="/contact">Request Vetted Developer Profiles</a> | <a href="/pricing">View Pricing</a> | <a href="/blog/hire-dedicated-developers-pakistan-remote-engineering-guide">Read Our 2026 Remote Hiring Guide</a></p>
    </section>
${renderFaqSection(HIRE_FAQS)}`,
  });

  // 2b. Mentorship Program (/mentorship)
  const mentorshipPrograms = [
    { slug: "full-stack-web-development", title: "Full-Stack Web Development (React, Next.js, Laravel)" },
    { slug: "mobile-app-development", title: "Mobile App Development (Flutter, React Native)" },
    { slug: "ui-ux-design", title: "UI/UX & Product Design" },
    { slug: "ai-automation", title: "AI Automation & Workflow Agents (n8n, Zapier/Make, LLM agents)" },
    { slug: "ai-app-saas-engineering", title: "AI App & SaaS Engineering (LLMs, RAG, multi-tenant SaaS)" },
    { slug: "seo-aeo-geo", title: "SEO, AEO & GEO (Google + AI search visibility)" },
    { slug: "digital-marketing", title: "Performance Digital Marketing (Meta & Google Ads)" },
    { slug: "graphic-brand-design", title: "Graphic & Brand Identity Design" },
    { slug: "freelancing-service-business", title: "Freelancing & Service-Business Skills (client acquisition, proposals, delivery)" },
    { slug: "career-job-readiness", title: "Career & Job Readiness (portfolio, CV, interview prep)" },
  ];
  const mentorshipFaqs = [
    {
      question: "How does 1-on-1 mentorship at Zap Technologies work?",
      answer:
        "You work directly one-on-one with Abdullah Munaim (Founder & CEO) or senior Zap Technologies engineers who review your real code, designs, or campaigns, point out mistakes, and guide you step by step to expert level.",
    },
    {
      question: "What are the fees and schedule for the Mentorship Program?",
      answer:
        "Admission is application-based — fees, schedule, and mentor matching are shared after a short screening call once we review your goals and current level.",
    },
    {
      question: "Is mentorship available online or in person in Multan?",
      answer:
        "Both. Applicants can choose online mentorship from anywhere in the world, in-person sessions in Multan, Pakistan, or a hybrid format.",
    },
    {
      question: "Who should apply for the Zap Technologies Mentorship Program?",
      answer:
        "Students, beginners, junior developers, designers, marketers, and freelancers who want honest senior-level work reviews across software engineering, AI automation, design, growth, or career readiness.",
    },
  ];
  routes.push({
    route: "/mentorship",
    title: "1-on-1 Software & AI Mentorship Program | Zap Technologies",
    description:
      "Apply for 1-on-1 mentorship with senior Zap Technologies engineers in Multan or online across Full-Stack Web, Mobile, UI/UX, AI Automation, SaaS, SEO & Careers.",
    keywords:
      "software mentorship Multan, 1-on-1 developer mentorship, AI automation mentorship, full-stack web mentorship, Flutter mentorship, UI UX mentorship, SEO AEO GEO mentorship, career mentorship Pakistan, Zap Technologies mentorship",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      {
        "@type": "Service",
        name: "Zap Technologies 1-on-1 Mentorship Program",
        serviceType: "Software Engineering, AI & Career Mentorship",
        provider: { "@id": `${SITE_ORIGIN}/#organization` },
        areaServed: ["Multan", "Pakistan", "Worldwide"],
        url: `${SITE_ORIGIN}/mentorship`,
        description:
          "One-on-one mentorship with Abdullah Munaim (Founder & CEO) and senior Zap Technologies engineers across 10 engineering, AI automation, design, marketing, freelancing, and career tracks. Application-based — fees, schedule, and mentor matching are shared after a short screening call.",
      },
      {
        "@type": "ItemList",
        name: "Zap Technologies Mentorship Tracks",
        itemListElement: mentorshipPrograms.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.title,
          url: `${SITE_ORIGIN}/mentorship#${p.slug}`,
        })),
      },
      faqNode(mentorshipFaqs),
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Mentorship", url: `${SITE_ORIGIN}/mentorship` },
      ]),
    ],
    bodyHtml: `    <section>
      <h1>Zap Technologies 1-on-1 Mentorship Program</h1>
      <p><strong>Direct Access to Senior Practitioners:</strong> Get one-on-one guidance from Abdullah Munaim (Founder &amp; CEO) and senior Zap Technologies engineers who review your real work, show you what you are doing wrong, and help you reach expert level. Available online worldwide, in-person in Multan, Pakistan, or hybrid. Application-based — fees, schedule, and mentor matching are shared after a short screening call.</p>
      <h2>10 Open Mentorship Tracks</h2>
      <ol>
${mentorshipPrograms.map((p) => `        <li><strong>${escapeHtml(p.title)}</strong></li>`).join("\n")}
      </ol>
      <p><a href="/mentorship#apply">Apply for Mentorship</a> | <a href="/services">Explore Our Services</a> | <a href="/contact">Contact Zap Technologies</a></p>
    </section>
${renderFaqSection(mentorshipFaqs)}`,
  });

  // 3. Services index (/services)
  routes.push({
    route: "/services",
    title: "Software Development, AI, Mobile, UI/UX & SEO Services | Zap Technologies",
    description:
      "Explore Zap Technologies' 9 core services: custom web development, mobile apps, UI/UX design, AI apps, AI SaaS, SEO/AEO/GEO, digital marketing, website maintenance, and graphic design.",
    keywords:
      "software development services, web development agency, mobile app development, AI SaaS agency, UI UX design, SEO AEO GEO services, Zap Technologies",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      {
        "@type": "OfferCatalog",
        name: "Zap Technologies Digital Engineering Services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.seoTitle,
            url: `${SITE_ORIGIN}/services/${s.slug}`,
            description: s.description,
          },
        })),
      },
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Services", url: `${SITE_ORIGIN}/services` },
      ]),
    ],
    bodyHtml: `    <section>
      <h1>Full-Cycle Software Engineering, AI &amp; Digital Growth Services</h1>
      <p>Zap Technologies delivers 9 specialized services for startups and enterprises worldwide—from 2–4 week MVPs to multi-tenant AI SaaS platforms and technical SEO/AEO/GEO growth engines.</p>
      <ul>
${SERVICES.map((s) => `        <li><h2><a href="/services/${s.slug}">${escapeHtml(s.seoTitle)}</a></h2><p>${escapeHtml(s.summary)}</p></li>`).join("\n")}
      </ul>
    </section>`,
  });

  // 4. All 9 /services/:slug pages
  for (const svc of SERVICES) {
    routes.push({
      route: `/services/${svc.slug}`,
      title: `${svc.seoTitle} | Zap Technologies`,
      description: svc.description,
      keywords: svc.keywords,
      ogType: "website",
      graph: [
        ORGANIZATION_NODE,
        {
          "@type": "Service",
          name: svc.seoTitle,
          serviceType: svc.title,
          provider: { "@id": `${SITE_ORIGIN}/#organization` },
          areaServed: "Worldwide",
          url: `${SITE_ORIGIN}/services/${svc.slug}`,
          description: svc.description,
        },
        faqNode(svc.faqs),
        breadcrumbNode([
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: "Services", url: `${SITE_ORIGIN}/services` },
          { name: svc.title, url: `${SITE_ORIGIN}/services/${svc.slug}` },
        ]),
      ],
      bodyHtml: `    <article>
      <h1>${escapeHtml(svc.seoTitle)}</h1>
      <p>${escapeHtml(svc.summary)}</p>
      <h2>Core Technologies &amp; Capabilities</h2>
      <ul>${svc.stack.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
      <p><a href="/contact">Get a Free Consultation</a> | <a href="/pricing">View Pricing &amp; Plans</a> | <a href="/hire">Hire Dedicated Developers</a></p>
    </article>
${renderFaqSection(svc.faqs)}`,
    });
  }

  // 5. Products (/products)
  const products = [
    {
      name: "ZapLance AI",
      cat: "AI Tools",
      status: "Private Beta",
      desc: "AI-powered freelance and business growth system helping freelancers and businesses grow together with intelligent talent matching, AI scope and proposal drafting, milestone delivery tracking, and automated client workflows.",
    },
    {
      name: "Mazdoor App",
      cat: "Mobile & On-Demand",
      status: "In Active Development",
      desc: "Instant hyper-local home and skilled labor services app connecting households and local businesses with verified electricians, plumbers, AC technicians, carpenters, painters, and handymen within specific local areas.",
    },
    {
      name: "ZapDeploy Cloud",
      cat: "Cloud Tools",
      status: "Internal Alpha",
      desc: "Zero-config serverless DevOps and automated CI/CD.",
    },
  ];
  routes.push({
    route: "/products",
    title: "ZapLance AI, Mazdoor App & ZapDeploy Cloud | Zap Technologies Products",
    description:
      "Explore Zap Technologies' in-house software products: ZapLance AI (AI freelance & business growth), Mazdoor App (hyper-local skilled labor services), and ZapDeploy Cloud (serverless DevOps).",
    keywords:
      "ZapLance AI, Mazdoor App, ZapDeploy Cloud, AI freelance platform, hyper-local skilled labor app Pakistan, serverless DevOps, Zap Technologies products",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      {
        "@type": "ItemList",
        name: "Zap Technologies Product Suite",
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "SoftwareApplication",
            name: p.name,
            applicationCategory: p.cat,
            description: p.desc,
            operatingSystem: p.cat === "Mobile & On-Demand" ? "iOS, Android, Web" : "Web, Cloud",
            author: { "@id": `${SITE_ORIGIN}/#organization` },
          },
        })),
      },
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Products", url: `${SITE_ORIGIN}/products` },
      ]),
    ],
    bodyHtml: `    <section>
      <h1>Zap Technologies Software &amp; AI Products</h1>
      <p>Alongside client engineering, Zap Technologies builds in-house products spanning AI-powered freelance and business growth, hyper-local on-demand services, and cloud DevOps automation.</p>
      <ul>
${products.map((p) => `        <li><h2>${escapeHtml(p.name)} (${escapeHtml(p.status)})</h2><p>${escapeHtml(p.desc)}</p></li>`).join("\n")}
      </ul>
    </section>`,
  });

  // 6. Pricing (/pricing)
  routes.push({
    route: "/pricing",
    title: "Transparent Web, Mobile & Engineering Pricing | Zap Technologies",
    description:
      "Transparent milestone-based pricing for custom websites (from $100), mobile apps (from $150), enterprise platforms ($900–$1,500+), and hourly senior advisory ($12/hr).",
    keywords: "web development pricing, mobile app development cost, software agency pricing, hourly developer advisory, Zap Technologies pricing",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      {
        "@type": "OfferCatalog",
        name: "Zap Technologies Packages & Pricing",
        itemListElement: [
          { "@type": "Offer", name: "Starter Web", price: "100", priceCurrency: "USD", description: "1–3 responsive pages, foundational SEO, 3–5 days." },
          { "@type": "Offer", name: "Business Growth Web", price: "300", priceCurrency: "USD", description: "Up to 7 custom pages, UI/UX, CMS, SEO, 5–10 days." },
          { "@type": "Offer", name: "Enterprise Pro Web", price: "900", priceCurrency: "USD", description: "Up to 15 custom modules, e-commerce, APIs, 10–20 days." },
          { "@type": "Offer", name: "Starter Mobile App", price: "150", priceCurrency: "USD", description: "Single-platform MVP, 1–3 screens, 2–3 weeks." },
          { "@type": "Offer", name: "Business Mobile App", price: "400", priceCurrency: "USD", description: "Cross-platform iOS & Android, push notifications & API." },
          { "@type": "Offer", name: "Hourly Engineering Advisory", price: "12", priceCurrency: "USD", description: "1-on-1 senior engineering consultation and code reviews." },
        ],
      },
      faqNode(PRICING_FAQS),
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Pricing", url: `${SITE_ORIGIN}/pricing` },
      ]),
    ],
    bodyHtml: `    <section>
      <h1>Transparent Software, Web &amp; Mobile Development Pricing</h1>
      <p>Milestone-based delivery starting with a 30% upfront deposit and transparent itemized scopes.</p>
      <table>
        <thead><tr><th>Package</th><th>Starting Price</th><th>Timeline</th></tr></thead>
        <tbody>
          <tr><td>Starter Web</td><td>From $100</td><td>3–5 days</td></tr>
          <tr><td>Business Growth Web</td><td>$300 – $600</td><td>5–10 days</td></tr>
          <tr><td>Enterprise Pro Web</td><td>$900 – $1,500</td><td>10–20 days</td></tr>
          <tr><td>Starter Mobile App</td><td>From $150</td><td>2–3 weeks</td></tr>
          <tr><td>Business Mobile App</td><td>$400 – $700</td><td>3–6 weeks</td></tr>
          <tr><td>Professional Mobile App</td><td>$900 – $1,500+</td><td>6–10 weeks</td></tr>
          <tr><td>Hourly Senior Advisory</td><td>$12 / hour</td><td>On demand</td></tr>
        </tbody>
      </table>
      <p><a href="/contact">Request a Custom Quote</a> | <a href="/hire">Hire a Dedicated Developer</a></p>
    </section>
${renderFaqSection(PRICING_FAQS)}`,
  });

  // 7. Portfolio (/portfolio)
  routes.push({
    route: "/portfolio",
    title: "Software, Web, Mobile & AI Portfolio | Zap Technologies",
    description:
      "Explore Zap Technologies' shipped case studies across custom web platforms, cross-platform mobile apps, SaaS dashboards, AI products, and cloud engineering.",
    keywords: "software development portfolio, web development case studies, mobile app portfolio, AI SaaS projects, Zap Technologies work",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      {
        "@type": "CollectionPage",
        name: "Zap Technologies Portfolio",
        url: `${SITE_ORIGIN}/portfolio`,
        description: "Selected shipped web, mobile, UI/UX, AI SaaS, and cloud projects by Zap Technologies.",
      },
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Portfolio", url: `${SITE_ORIGIN}/portfolio` },
      ]),
    ],
    bodyHtml: `    <section>
      <h1>Selected Work &amp; Engineering Case Studies</h1>
      <p>85+ production web platforms, cross-platform mobile apps, UI/UX redesigns, and AI-powered SaaS products shipped for 150+ clients worldwide.</p>
      <p><a href="/services">Explore Services</a> | <a href="/contact">Start Your Project</a></p>
    </section>`,
  });

  // 8. About (/about)
  routes.push({
    route: "/about",
    title: "About Zap Technologies | Full-Stack Software & AI Engineering Studio",
    description:
      "Learn about Zap Technologies—our mission, engineering values, studio in Multan, Pakistan, and track record delivering 85+ products for 150+ global clients.",
    keywords: "about Zap Technologies, software company Multan Pakistan, remote software agency, engineering studio",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      {
        "@type": "AboutPage",
        name: "About Zap Technologies",
        url: `${SITE_ORIGIN}/about`,
        mainEntity: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "About", url: `${SITE_ORIGIN}/about` },
      ]),
    ],
    bodyHtml: `    <section>
      <h1>About Zap Technologies</h1>
      <p>Headquartered in Multan, Punjab, Pakistan, Zap Technologies partners with startups, agencies, and enterprise teams worldwide to design, engineer, and scale web, mobile, and AI-powered software products.</p>
      <ul>
        <li>85+ shipped production software projects</li>
        <li>150+ clients served worldwide with 98% retention</li>
        <li>2–4 week MVP launch cadence and 99.4% managed uptime SLA</li>
      </ul>
    </section>`,
  });

  // 9. Team (/team)
  routes.push({
    route: "/team",
    title: "Meet Our Engineering & Design Team | Zap Technologies",
    description:
      "Meet the software architects, full-stack developers, mobile engineers, UI/UX designers, and growth strategists behind Zap Technologies.",
    keywords: "Zap Technologies team, software engineers Pakistan, React Laravel Flutter developers",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      {
        "@type": "AboutPage",
        name: "Zap Technologies Team",
        url: `${SITE_ORIGIN}/team`,
      },
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Team", url: `${SITE_ORIGIN}/team` },
      ]),
    ],
    bodyHtml: `    <section>
      <h1>Meet the Zap Technologies Team</h1>
      <p>Passionate full-stack engineers, mobile specialists, UI/UX designers, and AI architects building reliable digital products for global businesses.</p>
      <p><a href="/hire">Hire Dedicated Developers from Our Team</a></p>
    </section>`,
  });

  // 10. Contact (/contact)
  routes.push({
    route: "/contact",
    title: "Contact Zap Technologies | Book a Free Software Consultation",
    description:
      "Contact Zap Technologies to scope your custom website, mobile app, AI SaaS product, SEO campaign, or dedicated developer engagement. Email zaptechnologies.online@gmail.com or call +92 3014174921.",
    keywords: "contact Zap Technologies, free software consultation, hire developers contact, Multan software house",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      LOCAL_BUSINESS_NODE,
      {
        "@type": "ContactPage",
        name: "Contact Zap Technologies",
        url: `${SITE_ORIGIN}/contact`,
      },
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Contact", url: `${SITE_ORIGIN}/contact` },
      ]),
    ],
    bodyHtml: `    <section>
      <h1>Contact Zap Technologies</h1>
      <p>Book a free discovery consultation or request a milestone project proposal.</p>
      <ul>
        <li>Email: zaptechnologies.online@gmail.com</li>
        <li>Phone / WhatsApp: +92 3014174921</li>
        <li>Headquarters: Multan, Punjab, Pakistan (Worldwide Remote Delivery)</li>
      </ul>
    </section>`,
  });

  // 11. Blog Index (/blog)
  routes.push({
    route: "/blog",
    title: "Engineering, AI & SEO Insights Blog | Zap Technologies",
    description:
      "Actionable engineering guides from Zap Technologies on hiring dedicated developers, 4-week AI MVPs, web & mobile costs, UI/UX design, RAG chatbots, AI SaaS, and SEO/AEO/GEO.",
    keywords:
      "software engineering blog, AI SaaS guides, web development cost guide, mobile app development guide, SEO AEO GEO blog, hire remote developers guide",
    ogType: "website",
    graph: [
      ORGANIZATION_NODE,
      {
        "@type": "Blog",
        name: "Zap Technologies Engineering & AI Blog",
        url: `${SITE_ORIGIN}/blog`,
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "ItemList",
        name: "Published Engineering & Growth Articles",
        itemListElement: blogPosts.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.title,
          url: `${SITE_ORIGIN}/blog/${p.slug}`,
        })),
      },
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Blog", url: `${SITE_ORIGIN}/blog` },
      ]),
    ],
    bodyHtml: `    <section>
      <h1>Zap Technologies Engineering, AI &amp; Growth Blog</h1>
      <p>In-depth technical blueprints, cost breakdowns, and AI search optimization playbooks written by Zap Technologies' engineering and growth teams.</p>
      <ul>
${blogPosts
  .map(
    (p) =>
      `        <li><h2><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a></h2><p>${escapeHtml(p.excerpt)}</p></li>`
  )
  .join("\n")}
      </ul>
    </section>`,
  });

  // 12. All Blog Article Pages (/blog/:slug)
  for (const post of blogPosts) {
    const canonical = `${SITE_ORIGIN}/blog/${post.slug}`;
    const postImage = post.og_image || post.featured_image || DEFAULT_OG_IMAGE;
    const graph = [
      ORGANIZATION_NODE,
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.meta_description || post.excerpt,
        abstract: post.tldr_answer || post.excerpt,
        image: postImage,
        datePublished: post.published_at || "2026-12-11T09:00:00Z",
        dateModified: post.published_at || "2026-12-11T09:00:00Z",
        articleSection: post.category,
        keywords: Array.isArray(post.tags) ? post.tags.join(", ") : "",
        timeRequired: `PT${post.reading_time_minutes || 6}M`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical,
        },
        author: {
          "@type": "Person",
          name: post.author_name || "Zap Technologies Engineering Team",
          jobTitle: post.author_role || "Software Architects",
          worksFor: { "@id": `${SITE_ORIGIN}/#organization` },
        },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      breadcrumbNode([
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Blog", url: `${SITE_ORIGIN}/blog` },
        { name: post.title, url: canonical },
      ]),
    ];
    if (Array.isArray(post.faqs) && post.faqs.length > 0) {
      graph.push(faqNode(post.faqs));
    }

    const takeawaysHtml =
      Array.isArray(post.key_takeaways) && post.key_takeaways.length > 0
        ? `      <section>
        <h2>Key Takeaways</h2>
        <ul>${post.key_takeaways.map((k) => `<li>${escapeHtml(k)}</li>`).join("")}</ul>
      </section>`
        : "";

    routes.push({
      route: `/blog/${post.slug}`,
      title: `${post.meta_title || post.title}`,
      description: post.meta_description || post.excerpt,
      keywords: Array.isArray(post.tags) ? post.tags.join(", ") : "",
      ogType: "article",
      ogImage: postImage,
      graph,
      bodyHtml: `    <article>
      <h1>${escapeHtml(post.title)}</h1>
      <p><strong>Category:</strong> ${escapeHtml(post.category)} | <strong>Author:</strong> ${escapeHtml(post.author_name || "Zap Technologies Engineering Team")}</p>
      <section>
        <h2>TL;DR — Direct Answer</h2>
        <p>${escapeHtml(post.tldr_answer || post.excerpt)}</p>
      </section>
${takeawaysHtml}
${markdownToSimpleHtml(post.content)}
    </article>
${renderFaqSection(post.faqs)}`,
    });
  }

  // 13. Legal Pages
  for (const legal of [
    {
      route: "/privacy-policy",
      title: "Privacy Policy | Zap Technologies",
      description: "Read Zap Technologies' Privacy Policy detailing how we collect, use, and protect personal and project inquiry data.",
    },
    {
      route: "/terms-conditions",
      title: "Terms & Conditions | Zap Technologies",
      description: "Read the Terms & Conditions governing software development, consulting, and digital services provided by Zap Technologies.",
    },
    {
      route: "/cookie-policy",
      title: "Cookie Policy | Zap Technologies",
      description: "Learn how Zap Technologies uses cookies and analytics technologies on zaptechnologies.online.",
    },
  ]) {
    routes.push({
      route: legal.route,
      title: legal.title,
      description: legal.description,
      keywords: "Zap Technologies, legal policy",
      ogType: "website",
      graph: [
        ORGANIZATION_NODE,
        {
          "@type": "WebPage",
          name: legal.title,
          url: `${SITE_ORIGIN}${legal.route}`,
        },
        breadcrumbNode([
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: legal.title.replace(" | Zap Technologies", ""), url: `${SITE_ORIGIN}${legal.route}` },
        ]),
      ],
      bodyHtml: `    <section>
      <h1>${escapeHtml(legal.title.replace(" | Zap Technologies", ""))}</h1>
      <p>${escapeHtml(legal.description)}</p>
    </section>`,
    });
  }

  return routes;
}

function applySeoToTemplate(templateHtml, cfg) {
  const canonicalUrl = cfg.route === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${cfg.route}`;
  const ogImage = cfg.ogImage || DEFAULT_OG_IMAGE;
  const ogType = cfg.ogType || "website";
  const safeTitle = escapeHtml(cfg.title);
  const safeDesc = escapeHtml(cfg.description);
  const safeKeywords = escapeHtml(cfg.keywords || "");

  const ldObject = {
    "@context": "https://schema.org",
    "@graph": cfg.graph,
  };
  // Validate JSON-LD strictly before emitting
  const ldJson = JSON.stringify(JSON.parse(JSON.stringify(ldObject)));

  let html = templateHtml;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);

  // Replace <meta name="description">
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${safeDesc}" />`
  );

  // Add/replace <meta name="keywords">
  if (safeKeywords) {
    if (/<meta\s+name="keywords"/i.test(html)) {
      html = html.replace(
        /<meta\s+name="keywords"[\s\S]*?\/>/i,
        `<meta name="keywords" content="${safeKeywords}" />`
      );
    } else {
      html = html.replace(
        /<meta\s+name="description"[\s\S]*?\/>/i,
        (m) => `${m}\n    <meta name="keywords" content="${safeKeywords}" />`
      );
    }
  }

  // Replace canonical
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );

  // Replace OG tags
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
  );

  // Replace JSON-LD script
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${ldJson}</script>`
  );

  // Keep <div id="root"></div> completely empty to prevent any unstyled flash in JS browsers,
  // and place the semantic crawlable snapshot inside <noscript> right after it for non-JS crawlers.
  const semanticNoscript = renderNavAndFooter(cfg.bodyHtml);
  html = html.replace(/<noscript\s+data-prerender="seo-snapshot">[\s\S]*?<\/noscript>/i, "");
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/i,
    `<div id="root"></div>\n    ${semanticNoscript}`
  );

  return html;
}

function main() {
  const indexPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    console.error(`[prerender-seo] ERROR: ${indexPath} not found. Run vite build first.`);
    process.exit(1);
  }

  const templateHtml = fs.readFileSync(indexPath, "utf-8");
  const { posts, source } = loadBlogPosts();
  const routes = buildRoutes(posts);

  let written = 0;
  for (const cfg of routes) {
    const outHtml = applySeoToTemplate(templateHtml, cfg);
    const outPath =
      cfg.route === "/"
        ? indexPath
        : path.join(DIST_DIR, cfg.route.replace(/^\/+/, ""), "index.html");

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, outHtml, "utf-8");
    written += 1;
  }

  console.log(`[prerender-seo] Pre-rendered ${written} static SEO/LLM routes in dist/ (blog source: ${source})`);
}

main();
