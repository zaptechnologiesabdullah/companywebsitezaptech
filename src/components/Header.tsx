import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowUpRight } from "lucide-react";
import zapLogo from "@/assets/zap-logo.png";

const fallbackNavItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Mentorship", href: "/mentorship" },
  { label: "Hire Team", href: "/hire" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const isExternalHref = (href: string) =>
  href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("tel:");

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const { data: dbLinks = [] } = useQuery({
    queryKey: ["public-header-links"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("managed_links")
        .select("*")
        .eq("category", "header")
        .order("sort_order");
      if (error) throw error;
      return data || [];
    },
    staleTime: 5 * 60 * 1000,
  });

  const baseNavItems =
    dbLinks.length > 0
      ? dbLinks.map((l) => ({ label: l.name, href: l.url, target: l.target || "_self" }))
      : fallbackNavItems.map((l) => ({ ...l, target: "_self" }));

  const navItems = baseNavItems.some((item) => item.href === "/mentorship")
    ? baseNavItems
    : [
        ...baseNavItems.slice(0, Math.min(4, baseNavItems.length)),
        { label: "Mentorship", href: "/mentorship", target: "_self" },
        ...baseNavItems.slice(Math.min(4, baseNavItems.length)),
      ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
        scrolled ? "pt-2.5" : "pt-3.5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl rounded-2xl transition-all duration-300 border ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-border shadow-[0_10px_32px_rgba(11,27,48,0.12)]"
            : "bg-white/90 backdrop-blur-xl border-white/80 shadow-[0_8px_28px_rgba(11,27,48,0.10)]"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-4 sm:px-6">
          {/* Bare Brand Logo — zero box or container behind it */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          >
            <img
              src={zapLogo}
              alt="Zap Technologies"
              className="h-10 md:h-11 w-auto"
            />
          </Link>

          {/* Centered Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const classes = `relative px-2.5 xl:px-3 py-2 text-sm whitespace-nowrap transition-colors ${
                active
                  ? "text-brand-navy font-semibold"
                  : "text-muted-foreground font-medium hover:text-foreground"
              }`;

              if (isExternalHref(item.href) || item.target === "_blank") {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.target}
                    rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                    className={classes}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link key={item.label} to={item.href} className={classes}>
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-brand-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5">
            <Button
              size="sm"
              className="hidden sm:inline-flex rounded-xl px-5 h-10 text-sm font-semibold bg-brand-navy hover:bg-brand-navy-mid text-white shadow-xs transition-colors gap-1.5 group"
              asChild
            >
              <Link to="/contact">
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 text-brand-gold-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="lg:hidden p-2 rounded-xl border border-border text-foreground hover:bg-secondary transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Floating Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden mx-auto max-w-7xl mt-2 rounded-2xl border border-border bg-white/95 backdrop-blur-xl shadow-[0_14px_36px_rgba(11,27,48,0.14)] overflow-hidden"
        >
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const classes = `block px-4 py-2.5 text-sm rounded-xl transition-colors ${
                active
                  ? "text-brand-navy font-semibold bg-brand-steel-light border-l-2 border-brand-gold"
                  : "text-muted-foreground font-medium hover:text-foreground hover:bg-secondary"
              }`;

              if (isExternalHref(item.href) || item.target === "_blank") {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.target}
                    rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={classes}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={classes}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-border">
              <Button
                size="sm"
                className="w-full rounded-xl h-11 text-sm font-semibold bg-brand-navy hover:bg-brand-navy-mid text-white gap-2"
                asChild
              >
                <Link to="/contact" onClick={() => setMobileOpen(false)}>
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4 text-brand-gold-light" />
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
