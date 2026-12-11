import { useEffect } from "react";
import { SITE_ORIGIN } from "./apiConfig";

export interface SeoHeadConfig {
  title: string;
  description: string;
  keywords?: string[] | string | null;
  canonical?: string;
  robots?: string;
  ogType?: "website" | "article";
  ogImage?: string | null;
  article?: {
    publishedTime?: string | null;
    modifiedTime?: string | null;
    section?: string | null;
    tags?: string[] | null;
  };
  jsonLd?: Record<string, unknown> | null;
}

const MANAGED_ATTR = "data-seo-managed";

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    el.setAttribute(MANAGED_ATTR, "true");
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonicalLink(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    link.setAttribute(MANAGED_ATTR, "true");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function useSeoHead(config: SeoHeadConfig | null) {
  useEffect(() => {
    if (!config) return;

    const prevTitle = document.title;
    document.title = config.title;

    setMetaTag("name", "description", config.description);
    if (config.keywords) {
      const kw = Array.isArray(config.keywords)
        ? config.keywords.filter(Boolean).join(", ")
        : config.keywords.trim();
      if (kw) {
        setMetaTag("name", "keywords", kw);
      }
    }
    if (config.robots) {
      setMetaTag("name", "robots", config.robots);
    }

    const canonicalUrl =
      config.canonical || (typeof window !== "undefined" ? window.location.href : SITE_ORIGIN);
    setCanonicalLink(canonicalUrl);

    // Open Graph
    setMetaTag("property", "og:title", config.title);
    setMetaTag("property", "og:description", config.description);
    setMetaTag("property", "og:type", config.ogType || "website");
    setMetaTag("property", "og:url", canonicalUrl);
    if (config.ogImage) {
      setMetaTag("property", "og:image", config.ogImage);
    }

    // Twitter Card
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", config.title);
    setMetaTag("name", "twitter:description", config.description);
    if (config.ogImage) {
      setMetaTag("name", "twitter:image", config.ogImage);
    }

    // Article meta tags (remove previous dynamic article:tag first)
    document.head
      .querySelectorAll('meta[property^="article:"][data-seo-managed="true"]')
      .forEach((n) => n.remove());

    if (config.ogType === "article" && config.article) {
      if (config.article.publishedTime) {
        setMetaTag("property", "article:published_time", config.article.publishedTime);
      }
      if (config.article.modifiedTime) {
        setMetaTag("property", "article:modified_time", config.article.modifiedTime);
      }
      if (config.article.section) {
        setMetaTag("property", "article:section", config.article.section);
      }
      if (config.article.tags?.length) {
        config.article.tags.forEach((tag) => {
          const el = document.createElement("meta");
          el.setAttribute("property", "article:tag");
          el.setAttribute("content", tag);
          el.setAttribute(MANAGED_ATTR, "true");
          document.head.appendChild(el);
        });
      }
    }

    // JSON-LD script
    const existingScript = document.head.querySelector('script[data-seo-jsonld="true"]');
    if (existingScript) existingScript.remove();

    let ldScript: HTMLScriptElement | null = null;
    if (config.jsonLd) {
      ldScript = document.createElement("script");
      ldScript.type = "application/ld+json";
      ldScript.setAttribute("data-seo-jsonld", "true");
      ldScript.textContent = JSON.stringify(config.jsonLd);
      document.head.appendChild(ldScript);
    }

    return () => {
      document.title = prevTitle;
      if (ldScript && ldScript.parentNode) {
        ldScript.parentNode.removeChild(ldScript);
      }
      document.head
        .querySelectorAll('meta[property^="article:"][data-seo-managed="true"]')
        .forEach((n) => n.remove());
      document.head
        .querySelectorAll('meta[name="keywords"][data-seo-managed="true"]')
        .forEach((n) => n.remove());
    };
  }, [config]);
}
