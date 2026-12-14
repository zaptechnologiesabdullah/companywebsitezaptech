import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import zapLogo from "@/assets/zap-logo.png";

const fallbackQuickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Products", href: "/products" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Mentorship", href: "/mentorship" },
  { label: "Pricing", href: "/pricing" },
  { label: "Hire Developers", href: "/hire" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

const isExternalHref = (href: string) =>
  href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("tel:");

const Footer = () => {
  const { data: dbFooterLinks = [] } = useQuery({
    queryKey: ["public-footer-links"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("managed_links")
        .select("*")
        .eq("category", "footer")
        .order("sort_order");
      if (error) throw error;
      return data || [];
    },
    staleTime: 5 * 60 * 1000,
  });

  const { data: dbExternalLinks = [] } = useQuery({
    queryKey: ["public-external-links"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("managed_links")
        .select("*")
        .eq("category", "external")
        .order("sort_order");
      if (error) throw error;
      return data || [];
    },
    staleTime: 5 * 60 * 1000,
  });

  const baseQuickLinks =
    dbFooterLinks.length > 0
      ? dbFooterLinks.map((l) => ({ label: l.name, href: l.url }))
      : fallbackQuickLinks;

  const quickLinks = baseQuickLinks.some((link) => link.href === "/mentorship")
    ? baseQuickLinks
    : [...baseQuickLinks, { label: "Mentorship", href: "/mentorship" }];

  return (
    <footer className="bg-brand-navy-dark text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center bg-white/95 px-3.5 py-2 rounded-lg">
              <img src={zapLogo} alt="Zap Technologies" className="h-10 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300/85 max-w-sm">
              Full-cycle software engineering, web &amp; mobile applications, and AI systems built for ambitious companies worldwide.
            </p>
            <div className="pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold-light hover:text-white transition-colors"
              >
                <span>Start a project conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="pt-2">
              <a
                href="https://techbehemoths.com/company/zap-technologies-studio"
                target="_blank"
                rel="noopener"
                data-techbehemoths-verification
                className="inline-block opacity-90 hover:opacity-100 transition-opacity"
              >
                <img
                  src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg"
                  alt="TechBehemoths Verification"
                  className="h-8 w-auto"
                  loading="lazy"
                />
              </a>
            </div>
          </div>

          {/* Company & Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold-light mb-4">
              Company
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {isExternalHref(link.href) ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-slate-300 hover:text-brand-gold-light transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-slate-300 hover:text-brand-gold-light transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & External */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold-light mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-300 hover:text-brand-gold-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {dbExternalLinks.length > 0 && (
                <>
                  <li className="pt-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Links
                  </li>
                  {dbExternalLinks.map((l) => (
                    <li key={l.id}>
                      <a
                        href={l.url}
                        target={l.target || "_blank"}
                        rel="noopener noreferrer"
                        className="text-sm text-slate-300 hover:text-brand-gold-light transition-colors"
                      >
                        {l.name}
                      </a>
                    </li>
                  ))}
                </>
              )}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold-light mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="mailto:zaptechnologies.online@gmail.com"
                  className="flex items-center gap-3 text-sm text-slate-300 hover:text-brand-gold-light transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-brand-gold-light shrink-0" />
                  <span>zaptechnologies.online@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+923014174921"
                  className="flex items-center gap-3 text-sm text-slate-300 hover:text-brand-gold-light transition-colors"
                >
                  <Phone className="h-4 w-4 text-brand-gold-light shrink-0" />
                  <span>+92 301 417 4921</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/923014174921"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>WhatsApp Direct</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="h-4 w-4 text-brand-gold-light shrink-0 mt-0.5" />
                <span>Multan, Pakistan · Serving Clients Worldwide</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>&copy; {new Date().getFullYear()} Zap Technologies. All rights reserved.</span>
          <span>Engineered by Zap Technologies</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
