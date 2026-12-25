"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Globe, ArrowUpRight, Menu, X } from "lucide-react";
import Button from "../Button/Button";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Podcast", href: "/podcast" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-border transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md"
          : "bg-white/70 backdrop-blur-sm"
      }`}
    >
      <nav className="container-site flex min-h-[76px] items-center justify-between gap-8">
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-heading text-[20px] font-semibold tracking-[-0.04em] text-ink transition-colors hover:text-green-dark"
          onClick={() => setIsOpen(false)}
        >
          <span>
            ReactNow Dev<span className="text-green">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative inline-flex min-h-[40px] items-center text-[15px] font-medium transition-colors duration-200 ${
                  isActive ? "text-ink font-semibold" : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-green"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button href="/contact" className="px-5 py-2.5 text-[14px]">
            <span>Start a project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white/90 text-ink transition-colors hover:border-green/50 hover:text-green-dark lg:hidden"
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[76px] z-40 h-[calc(100vh-76px)] bg-white/98 backdrop-blur-lg transition-all duration-300 lg:hidden ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
        }`}
      >
        <div className="container-site flex h-full flex-col overflow-y-auto py-8">
          <div className="flex flex-col border-t border-border">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between border-b border-border py-4 font-heading text-[22px] font-medium tracking-[-0.03em] transition-all duration-200 hover:pl-3 ${
                    isActive ? "text-green-dark" : "text-ink hover:text-green-dark"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-green" aria-hidden="true" />
                </Link>
              );
            })}
          </div>

          <div className="mt-8 space-y-5">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="action-link w-full justify-center"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-eyebrow">
                <MapPin className="h-3.5 w-3.5 text-green" aria-hidden="true" />
                Nairobi, Kenya
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-eyebrow">
                <Globe className="h-3.5 w-3.5 text-green" aria-hidden="true" />
                East Africa
              </span>
            </div>

            <p className="text-xs text-index">
              © {new Date().getFullYear()} ReactNow Dev · All rights reserved
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}