import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site-data";
import { AnimatedLogo } from "@/components/animated-logo";
import { useSettings } from "@/hooks/use-cms";
import { parseLinks } from "@/lib/cms";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { data: settings } = useSettings();
  const nav = parseLinks(settings?.menu_links, [...NAV]);


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-navy-deep text-white/70 text-[11.5px] tracking-[0.14em] uppercase">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 h-9 flex items-center justify-between">
          <span>Seg a sex · 08h–18h · (75) 3211-7446</span>
          <span className="hidden md:block">Feira de Santana · Bahia</span>
        </div>
      </div>
      <header
        className={`sticky top-0 z-50 transition-all ${
          scrolled
            ? "bg-white/95 backdrop-blur border-b border-line shadow-[0_1px_0_rgba(0,0,0,0.02)]"
            : "bg-white border-b border-line"
        }`}
      >
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 h-[72px] flex items-center justify-between gap-6">
          <AnimatedLogo className="shrink-0" />
          <nav className="hidden lg:block">
            <ul className="flex gap-5 xl:gap-8 list-none">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    activeOptions={{ exact: n.to === "/" }}
                    className="text-[14px] font-medium text-ink hover:text-navy transition-colors data-[status=active]:text-navy data-[status=active]:font-semibold"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden lg:block">
            <a
              href="https://app.higestor.com.br/inscricao/empresa/associacao-comercial-de-feira-de-santana"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy text-white px-5 py-2.5 rounded-md text-[13px] font-semibold hover:bg-navy-deep transition-colors"
            >
              Associe-se
            </a>
          </div>
          <button
            aria-label="Menu"
            aria-expanded={open}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-navy"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path
                d={open ? "M4 4l14 14M18 4L4 18" : "M3 6h16M3 11h16M3 16h16"}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        {open && (
          <div className="lg:hidden border-t border-line bg-white">
            <ul className="px-6 py-4 space-y-1">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    activeOptions={{ exact: n.to === "/" }}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-[15px] text-ink data-[status=active]:text-navy data-[status=active]:font-semibold"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="https://app.higestor.com.br/inscricao/empresa/associacao-comercial-de-feira-de-santana"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="block text-center bg-navy text-white py-2.5 rounded-md text-[14px] font-semibold"
                >
                  Associe-se
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
