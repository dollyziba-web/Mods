"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ZibaLogo } from "./ZibaLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#080B0A]/90 backdrop-blur-md border-b border-[#25332B]"
            : "bg-gradient-to-b from-[#080B0A]/80 to-transparent border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto max-w-7xl px-6 lg:px-8 h-20 flex items-center justify-between"
        >
          {/* Left: ZIBA Logo */}
          <Link
            href="/"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36D17C] rounded-sm"
            aria-label="ZIBA Home"
          >
            <ZibaLogo />
          </Link>

          {/* Center: Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                    active
                      ? "text-[#F1F5F2]"
                      : "text-[#929D96] hover:text-[#F1F5F2]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#36D17C] transition-transform duration-200 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right: Start a Project CTA */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#36D17C] text-[#080B0A] font-mono text-xs font-semibold tracking-wider uppercase hover:bg-[#B5F5CD] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5F5CD]"
            >
              START A PROJECT
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-sm text-[#F1F5F2] hover:bg-[#151D19] border border-transparent hover:border-[#25332B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36D17C]"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </header>

      {/* Mobile Slide-Out Navigation */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#080B0A]/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-full max-w-sm bg-[#101613] border-l border-[#25332B] p-6 pt-24 flex flex-col justify-between transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#929D96] mb-3 px-3">
              Navigation
            </span>
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-3.5 rounded-sm text-lg font-heading font-medium transition-colors flex items-center justify-between ${
                    active
                      ? "bg-[#151D19] text-[#36D17C] border border-[#25332B]"
                      : "text-[#F1F5F2] hover:bg-[#151D19]"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="w-2 h-2 rounded-full bg-[#36D17C]" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="pt-6 border-t border-[#25332B] space-y-4">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-[#36D17C] text-[#080B0A] font-mono text-xs font-semibold tracking-wider uppercase hover:bg-[#B5F5CD] transition-colors"
            >
              START A PROJECT
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="mailto:zibadigital15@gmail.com"
              className="block text-center font-mono text-xs text-[#929D96] hover:text-[#36D17C] transition-colors"
            >
              zibadigital15@gmail.com
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
