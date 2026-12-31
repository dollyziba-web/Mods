import React from "react";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { ZibaLogo } from "./ZibaLogo";

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-[#080B0A] border-t border-[#25332B]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="ZIBA Home">
              <ZibaLogo />
            </Link>
            <p className="text-sm text-[#929D96] leading-relaxed max-w-sm">
              Specialist Minecraft development studio engineering custom modpacks,
              performance optimization, crash debugging, custom mods, and
              production-ready server systems.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#36D17C]">
              ENGINEERED BEYOND EXPECTATIONS.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F1F5F2]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#929D96]">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#36D17C] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F1F5F2]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#929D96]">
              {[
                {
                  href: "/services#modpack-development",
                  label: "Modpack Development",
                },
                {
                  href: "/services#modpack-optimization",
                  label: "Optimization",
                },
                {
                  href: "/services#debugging-crash-fixing",
                  label: "Debugging",
                },
                {
                  href: "/services#custom-mod-development",
                  label: "Custom Mods",
                },
                {
                  href: "/services#server-development",
                  label: "Server Development",
                },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#36D17C] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F1F5F2]">
              Contact
            </h3>
            <div className="space-y-3">
              <a
                href="mailto:zibadigital15@gmail.com"
                className="inline-flex items-center gap-2 text-sm text-[#F1F5F2] hover:text-[#36D17C] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#36D17C] shrink-0" />
                zibadigital15@gmail.com
              </a>
              <p className="text-xs text-[#929D96] leading-relaxed">
                Available for custom modpack architecture, server optimization,
                and technical consulting.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#36D17C] hover:text-[#B5F5CD] transition-colors pt-1"
              >
                Start a Project
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#25332B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#929D96]">
          <p>&copy; {year} ZIBA. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-[#F1F5F2] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#F1F5F2] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
