import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Loader2,
  BookOpen,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { fetchPublicBlogPosts, type BlogPost } from "@/lib/blogApi";
import { SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80";

const PostCard = ({ post }: { post: BlogPost }) => {
  const image = post.featured_image || FALLBACK_IMAGE;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-background rounded-2xl overflow-hidden border border-border hover:border-brand-navy/40 hover:shadow-md transition-all flex flex-col justify-between"
    >
      <Link to={`/blog/${post.slug}`} className="flex flex-col flex-1">
        <div className="overflow-hidden relative bg-secondary aspect-[16/9]">
          <img
            src={image}
            alt={post.featured_image_alt || post.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {post.category && (
            <div className="absolute top-3 left-3">
              <span className="bg-background/95 text-brand-navy backdrop-blur-sm border border-border text-[11px] font-semibold px-2.5 py-1 rounded-md">
                {post.category}
              </span>
            </div>
          )}
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground font-medium">
            {post.published_at && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-brand-steel" />
                {new Date(post.published_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-brand-steel" />
              {post.reading_time_minutes} min read
            </span>
          </div>

          <h3 className="font-display font-bold text-foreground group-hover:text-brand-navy transition-colors leading-snug text-lg mb-2.5">
            {post.title}
          </h3>

          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 flex-1">
            {post.excerpt}
          </p>
        </div>

        <div className="px-6 pb-5 pt-4 flex items-center justify-between border-t border-border mt-auto">
          <span className="text-xs font-semibold text-brand-navy flex items-center gap-1.5">
            Read Article <ArrowRight className="w-3.5 h-3.5" />
          </span>
          <span className="text-[11px] text-muted-foreground font-mono">
            {post.author_name}
          </span>
        </div>
      </Link>
    </motion.article>
  );
};

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["public-blog-posts"],
    queryFn: () => fetchPublicBlogPosts(),
    staleTime: 60_000,
  });

  const posts = useMemo(() => data?.data ?? [], [data]);
  const categories = useMemo(() => {
    const apiCategories = data?.meta?.categories ?? [];
    return ["All", ...apiCategories];
  }, [data]);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        (p.tldr_answer || "").toLowerCase().includes(q) ||
        (Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase().includes(q)));
      return matchCat && matchSearch;
    });
  }, [activeCategory, search, posts]);

  const featuredPost = useMemo(
    () => posts.find((p) => p.is_featured) || posts[0] || null,
    [posts]
  );

  const seoConfig = useMemo(() => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : SITE_ORIGIN;
    const blogUrl = `${origin}/blog`;

    return {
      title: "Engineering & AI Insights Blog | Zap Technologies",
      description:
        "Practical guides on custom web development, mobile app engineering, Laravel, React, and production AI systems from the Zap Technologies engineering team.",
      canonical: blogUrl,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "website" as const,
      ogImage: featuredPost?.og_image || featuredPost?.featured_image || null,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Blog",
            "@id": `${blogUrl}#blog`,
            name: "Zap Technologies Engineering & AI Insights",
            description:
              "Practical guides on custom web, mobile, and AI software engineering.",
            url: blogUrl,
            publisher: {
              "@type": "Organization",
              name: "Zap Technologies",
              url: origin,
            },
          },
          {
            "@type": "ItemList",
            itemListElement: posts.map((post, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: `${origin}/blog/${post.slug}`,
              name: post.title,
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: origin },
              { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
            ],
          },
        ],
      },
    };
  }, [posts, featuredPost]);

  useSeoHead(seoConfig);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-24 bg-brand-navy-dark text-white border-b border-white/10">
        <div className="container px-4 text-center mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-brand-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
              Engineering Journal
            </span>
            <span className="h-px w-8 bg-brand-gold" />
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.08] mb-6">
            Engineering Insights &amp; Practical Guides
          </h1>

          <p className="text-white/75 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Deep dives into custom software architecture, full-stack web &amp; mobile delivery, and production AI engineering from the Zap Technologies team.
          </p>
        </div>
      </section>

      {/* Main Content */}
      {isLoading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-brand-navy" />
        </div>
      ) : isError ? (
        <section className="py-20 bg-background">
          <div className="container px-4 mx-auto max-w-xl text-center">
            <div className="rounded-2xl border border-border bg-secondary p-10">
              <AlertCircle className="w-10 h-10 text-brand-gold-dark mx-auto mb-3" />
              <h2 className="text-xl font-bold text-foreground mb-2">
                Unable to load articles right now
              </h2>
              <p className="text-sm text-muted-foreground">
                Please make sure the backend API server is running and try refreshing the page.
              </p>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* Featured Article */}
          {featuredPost && !search && activeCategory === "All" && (
            <section className="py-14 md:py-20 bg-secondary border-b border-border">
              <div className="container px-4 mx-auto max-w-6xl">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
                  Featured Guide
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-1.5 mb-8">
                  Editor&apos;s Pick
                </h2>

                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-border bg-background hover:border-brand-navy/40 hover:shadow-md transition-all"
                >
                  <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] bg-brand-navy-dark overflow-hidden">
                    <img
                      src={featuredPost.featured_image || FALLBACK_IMAGE}
                      alt={featuredPost.featured_image_alt || featuredPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="bg-brand-gold text-brand-navy-dark font-bold px-2.5 py-1 rounded text-[11px] uppercase tracking-wider">
                        Featured
                      </span>
                      <span className="bg-brand-navy-dark/90 text-white font-semibold px-2.5 py-1 rounded text-[11px]">
                        {featuredPost.category}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-medium mb-4">
                        {featuredPost.published_at && (
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-brand-steel" />
                            {new Date(featuredPost.published_at).toLocaleDateString("en-US", {
                              month: "long",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        )}
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-brand-steel" />
                          {featuredPost.reading_time_minutes} min read
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground group-hover:text-brand-navy transition-colors leading-tight mb-4">
                        {featuredPost.title}
                      </h3>

                      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                        {featuredPost.excerpt}
                      </p>

                      {featuredPost.tldr_answer && (
                        <div className="p-4 rounded-xl bg-brand-gold-soft/70 border border-brand-gold/30 mb-6">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gold-dark mb-1">
                            Quick Answer
                          </p>
                          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed line-clamp-3">
                            {featuredPost.tldr_answer}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-border flex items-center justify-between">
                      <span className="text-xs font-medium text-muted-foreground">
                        By {featuredPost.author_name}
                      </span>
                      <span className="text-sm font-semibold text-brand-navy flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                        Read Full Guide <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </section>
          )}

          {/* Search & Articles Grid */}
          <section className="py-16 md:py-20 bg-background">
            <div className="container px-4 mx-auto max-w-6xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                    {activeCategory === "All" ? "Published Articles" : activeCategory}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {filteredPosts.length}{" "}
                    {filteredPosts.length === 1 ? "article" : "articles"} available
                  </p>
                </div>

                <div className="relative w-full md:max-w-sm">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-steel" />
                  <Input
                    placeholder="Search topics, keywords, tags..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10 pr-4 h-11 rounded-lg border-border bg-background"
                  />
                </div>
              </div>

              {categories.length > 1 && (
                <div className="flex flex-wrap gap-2 mb-10">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                        activeCategory === cat
                          ? "bg-brand-navy text-white"
                          : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}

              {filteredPosts.length === 0 ? (
                <div className="text-center py-16 bg-secondary rounded-2xl border border-border">
                  <BookOpen className="w-10 h-10 text-brand-steel mx-auto mb-3" />
                  <p className="text-foreground text-base font-semibold">
                    No articles matched your search.
                  </p>
                  <Button
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("All");
                    }}
                    className="mt-4 rounded-lg bg-brand-navy hover:bg-brand-navy-mid text-white"
                  >
                    Reset Filters
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}

      {/* Newsletter */}
      <section className="py-16 bg-secondary border-t border-border">
        <div className="container px-4 mx-auto max-w-4xl">
          <div className="rounded-2xl bg-brand-navy-dark text-white p-8 sm:p-12 border border-white/10 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
              Weekly Dispatch
            </span>

            <h2 className="font-display mt-3 text-2xl sm:text-3xl font-bold text-white mb-3">
              Stay Ahead in Engineering &amp; Product Growth
            </h2>

            <p className="text-white/75 text-sm sm:text-base mb-7 max-w-xl mx-auto">
              Receive practical software architecture guides and product insights directly in your inbox.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 bg-white/10 border border-brand-gold/40 text-brand-gold-light font-semibold px-5 py-2.5 rounded-lg text-sm">
                <CheckCircle2 className="w-4 h-4" />
                Thanks for subscribing to Zap Technologies.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
                className="flex flex-col sm:flex-row items-center gap-2.5 max-w-md mx-auto"
              >
                <Input
                  placeholder="Enter your work email..."
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-lg h-11 px-4"
                  required
                />
                <Button
                  type="submit"
                  className="rounded-lg px-6 h-11 w-full sm:w-auto bg-brand-gold hover:bg-brand-gold/90 text-brand-navy-dark font-semibold border-none shrink-0"
                >
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default Blog;
