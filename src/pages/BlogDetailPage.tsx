import { useMemo, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  Tag,
  Loader2,
  CheckCircle2,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { fetchPublicBlogPostBySlug } from "@/lib/blogApi";
import { SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80";

/** Render inline [links](url), **bold**, and `code` cleanly without dangerouslySetInnerHTML */
function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, rawHref] = linkMatch;
      const internalPath = rawHref.startsWith("/")
        ? rawHref
        : rawHref.startsWith("https://zaptechnologies.online/")
          ? rawHref.replace("https://zaptechnologies.online", "")
          : rawHref === "https://zaptechnologies.online"
            ? "/"
            : null;
      if (internalPath) {
        return (
          <Link
            key={idx}
            to={internalPath}
            className="text-brand-navy font-medium underline underline-offset-2 decoration-brand-gold/60 hover:text-brand-navy-mid hover:decoration-brand-gold transition-colors"
          >
            {label}
          </Link>
        );
      }
      if (/^https?:\/\//i.test(rawHref)) {
        return (
          <a
            key={idx}
            href={rawHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-navy font-medium underline underline-offset-2 decoration-brand-gold/60 hover:text-brand-navy-mid transition-colors"
          >
            {label}
          </a>
        );
      }
      return label;
    }
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-secondary border border-border font-mono text-[0.875em] text-brand-navy"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

function renderMarkdownBlocks(content: string): ReactNode[] {
  const blocks = content.replace(/\r\n/g, "\n").split(/\n{2,}/);
  return blocks.map((rawBlock, idx) => {
    const block = rawBlock.trim();
    if (!block) return null;

    if (block.startsWith("### ")) {
      return (
        <h3
          key={idx}
          className="font-display text-xl sm:text-2xl font-bold text-foreground mt-8 mb-3 tracking-tight"
        >
          {renderInline(block.replace(/^###\s+/, ""))}
        </h3>
      );
    }

    if (block.startsWith("## ")) {
      return (
        <h2
          key={idx}
          className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-11 mb-4 tracking-tight pt-2 border-t border-border/60"
        >
          {renderInline(block.replace(/^##\s+/, ""))}
        </h2>
      );
    }

    const lines = block.split("\n").map((l) => l.trim());

    // Markdown table
    if (
      lines.length >= 2 &&
      lines[0].startsWith("|") &&
      lines[1].replace(/[\s|:-]/g, "") === ""
    ) {
      const parseRow = (row: string) =>
        row
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
      const headers = parseRow(lines[0]);
      const rows = lines.slice(2).map(parseRow);
      return (
        <div key={idx} className="my-6 overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm text-left">
            <thead className="bg-secondary border-b border-border text-xs uppercase tracking-wider text-foreground">
              <tr>
                {headers.map((h, hIdx) => (
                  <th key={hIdx} className="px-4 py-3 font-semibold">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-background">
              {rows.map((cells, rIdx) => (
                <tr key={rIdx}>
                  {cells.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 text-foreground/90">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    // Bullet list
    if (lines.every((l) => l.startsWith("- ") || l.startsWith("* "))) {
      return (
        <ul key={idx} className="list-disc pl-6 space-y-2.5 text-foreground/90 my-5">
          {lines.map((li, j) => (
            <li key={j} className="text-base leading-relaxed">
              {renderInline(li.replace(/^[-*]\s+/, ""))}
            </li>
          ))}
        </ul>
      );
    }

    // Numbered list
    if (lines.every((l) => /^\d+\.\s+/.test(l))) {
      return (
        <ol key={idx} className="list-decimal pl-6 space-y-2.5 text-foreground/90 my-5">
          {lines.map((li, j) => (
            <li key={j} className="text-base leading-relaxed">
              {renderInline(li.replace(/^\d+\.\s+/, ""))}
            </li>
          ))}
        </ol>
      );
    }

    // Blockquote
    if (lines.every((l) => l.startsWith("> "))) {
      return (
        <blockquote
          key={idx}
          className="my-6 pl-5 py-3 border-l-4 border-brand-gold bg-secondary/70 rounded-r-xl text-foreground/90 italic text-base leading-relaxed"
        >
          {renderInline(lines.map((l) => l.replace(/^>\s+/, "")).join(" "))}
        </blockquote>
      );
    }

    return (
      <p key={idx} className="text-foreground/90 text-base sm:text-[17px] leading-[1.8] my-4">
        {renderInline(block)}
      </p>
    );
  });
}

const BlogDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["public-blog-post", slug],
    queryFn: () => fetchPublicBlogPostBySlug(slug || ""),
    enabled: Boolean(slug),
    retry: false,
  });

  const post = data?.data;
  const related = data?.related ?? [];

  const seoConfig = useMemo(() => {
    if (!post) return null;

    const origin =
      typeof window !== "undefined" ? window.location.origin : SITE_ORIGIN;
    const postUrl = post.canonical_url || `${origin}/blog/${post.slug}`;
    const imageUrl = post.og_image || post.featured_image || FALLBACK_IMAGE;

    const graph: Record<string, unknown>[] = [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: post.title,
        description: post.meta_description || post.excerpt,
        ...(post.tldr_answer ? { abstract: post.tldr_answer } : {}),
        image: [imageUrl],
        datePublished: post.published_at || post.created_at,
        dateModified: post.updated_at,
        articleSection: post.category,
        ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
        timeRequired: `PT${post.reading_time_minutes || 5}M`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": postUrl,
        },
        author: {
          "@type": "Person",
          name: post.author_name || "Zap Technologies Engineering Team",
          ...(post.author_role ? { jobTitle: post.author_role } : {}),
          worksFor: {
            "@type": "Organization",
            name: "Zap Technologies",
            url: origin,
          },
        },
        publisher: {
          "@type": "Organization",
          name: "Zap Technologies",
          url: origin,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: origin },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${origin}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
      },
    ];

    if (post.faqs && post.faqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      });
    }

    return {
      title: `${post.meta_title || post.title} | Zap Technologies`,
      description: post.meta_description || post.excerpt,
      keywords: post.tags,
      canonical: postUrl,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "article" as const,
      ogImage: imageUrl,
      article: {
        publishedTime: post.published_at || post.created_at,
        modifiedTime: post.updated_at,
        section: post.category,
        tags: post.tags,
      },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": graph,
      },
    };
  }, [post]);

  useSeoHead(seoConfig);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <div className="flex items-center justify-center py-40">
          <Loader2 className="h-8 w-8 animate-spin text-brand-navy" />
        </div>
        <Footer />
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-32">
          <div className="max-w-md w-full text-center bg-secondary border border-border rounded-2xl p-10">
            <BookOpen className="w-10 h-10 text-brand-steel mx-auto mb-3" />
            <h1 className="font-display text-2xl font-bold text-foreground mb-2">
              Article Not Found
            </h1>
            <p className="text-sm text-muted-foreground mb-6">
              This article may have been moved, unpublished, or removed.
            </p>
            <Button
              asChild
              className="rounded-lg bg-brand-navy hover:bg-brand-navy-mid text-white"
            >
              <Link to="/blog" className="inline-flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" /> Back to Blog
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const heroImage = post.featured_image || FALLBACK_IMAGE;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Top Dark Header Band */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-brand-navy-dark text-white border-b border-white/10">
        <div className="container px-4 mx-auto max-w-4xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm text-white/60 mb-6 flex-wrap"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-brand-gold-light font-medium line-clamp-1">{post.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="bg-white/10 text-brand-gold-light border border-white/15 font-semibold px-3 py-1 rounded-md text-xs">
              {post.category}
            </span>
            {post.published_at && (
              <span className="flex items-center gap-1.5 text-xs text-white/70">
                <Calendar className="w-3.5 h-3.5 text-brand-gold-light" />
                Published{" "}
                {new Date(post.published_at).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            )}
            <span className="flex items-center gap-1.5 text-xs text-white/70">
              <Clock className="w-3.5 h-3.5 text-brand-gold-light" />
              {post.reading_time_minutes} min read
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-tight mb-6">
            {post.title}
          </h1>

          <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-7">
            {post.excerpt}
          </p>

          {/* Author Byline */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-navy-dark flex items-center justify-center font-bold text-sm">
                {(post.author_name || "ZT")
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{post.author_name}</p>
                {post.author_role && (
                  <p className="text-xs text-white/65">{post.author_role}</p>
                )}
              </div>
            </div>
            <span className="text-xs text-white/55 font-mono">
              Updated{" "}
              {new Date(post.updated_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <div className="container px-4 mx-auto max-w-4xl -mt-6 relative z-10">
        <div className="rounded-2xl overflow-hidden aspect-[16/9] max-h-[460px] border border-border bg-secondary shadow-lg">
          <img
            src={heroImage}
            alt={post.featured_image_alt || post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article Body */}
      <article className="container px-4 py-12 max-w-3xl mx-auto">
        {/* Answer-First TL;DR Summary (AEO / GEO / AI Overviews) */}
        {post.tldr_answer && (
          <div className="mb-8 rounded-2xl bg-brand-gold-soft border border-brand-gold/35 border-l-4 border-l-brand-gold p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-dark mb-2">
              Quick Answer (TL;DR)
            </p>
            <p className="text-foreground text-sm sm:text-base leading-relaxed font-medium">
              {post.tldr_answer}
            </p>
          </div>
        )}

        {/* Key Takeaways */}
        {post.key_takeaways && post.key_takeaways.length > 0 && (
          <div className="mb-10 rounded-2xl bg-secondary border border-border p-6">
            <h2 className="font-display text-base font-bold uppercase tracking-wider text-brand-navy mb-4">
              Key Takeaways
            </h2>
            <ul className="space-y-2.5">
              {post.key_takeaways.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-foreground/90 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-gold-dark shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Main Markdown Content */}
        <div className="max-w-none">{renderMarkdownBlocks(post.content)}</div>

        {/* On-Page FAQ Accordion (paired with FAQPage JSON-LD) */}
        {post.faqs && post.faqs.length > 0 && (
          <section className="mt-14 pt-10 border-t border-border">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Common Questions
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-2 mb-6">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="space-y-3">
              {post.faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`blog-faq-${i}`}
                  className="bg-secondary/50 border border-border rounded-xl px-5 py-1 data-[state=open]:border-brand-navy/40"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base font-bold text-foreground hover:text-brand-navy hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pb-4 pt-1">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        )}

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-12 pt-8 border-t border-border">
            <Tag className="w-4 h-4 text-brand-steel" />
            {post.tags.map((t) => (
              <Badge
                key={t}
                variant="outline"
                className="bg-secondary text-foreground border-border text-xs font-medium px-2.5 py-1"
              >
                {t}
              </Badge>
            ))}
          </div>
        )}

        {/* Back to Blog */}
        <div className="mt-10">
          <Button variant="outline" asChild className="rounded-lg border-border">
            <Link to="/blog" className="inline-flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> Back to All Articles
            </Link>
          </Button>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="bg-secondary py-16 border-t border-border">
          <div className="container px-4 mx-auto max-w-6xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.slug}`}
                  className="group bg-background rounded-2xl overflow-hidden border border-border hover:border-brand-navy/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] bg-secondary overflow-hidden">
                      <img
                        src={rel.featured_image || FALLBACK_IMAGE}
                        alt={rel.featured_image_alt || rel.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[11px] font-semibold text-brand-gold-dark uppercase tracking-wider">
                        {rel.category}
                      </span>
                      <h3 className="font-display font-bold text-foreground group-hover:text-brand-navy mt-1.5 text-base leading-snug">
                        {rel.title}
                      </h3>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3 border-t border-border flex items-center justify-between text-xs font-semibold text-brand-navy">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
      <Footer />
    </div>
  );
};

export default BlogDetailPage;
