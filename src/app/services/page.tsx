import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom Minecraft modpack development, performance optimization, crash debugging, custom mod engineering, compatibility unification, and server development.",
};

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32 bg-[#080B0A]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl space-y-5 mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
            Development Services
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F1F5F2] leading-[1.06]">
            TECHNICAL SERVICES
            <br />
            BUILT FOR SCALE.
          </h1>
          <p className="text-base sm:text-lg text-[#929D96] leading-relaxed">
            Every engagement is scoped around your Minecraft version, mod
            loader, player count, and technical goals. All projects are quoted
            individually based on scope and complexity.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-16 lg:space-y-24">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <section
                key={service.id}
                id={service.id}
                className="scroll-mt-28 p-6 sm:p-8 lg:p-10 rounded-sm bg-[#101613] border border-[#25332B]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Visual */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[16/11] rounded-sm overflow-hidden border border-[#25332B] bg-[#080B0A]">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-[#080B0A]/85 backdrop-blur-sm border border-[#25332B] font-mono text-[11px] text-[#36D17C]">
                        SERVICE {service.number}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`lg:col-span-7 space-y-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="space-y-2">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#36D17C]">
                        {service.tagline}
                      </span>
                      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F1F5F2]">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-base text-[#929D96] leading-relaxed">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-3">
                        <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#F1F5F2]">
                          Key Deliverables
                        </h3>
                        <ul className="space-y-2 text-sm text-[#929D96]">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#36D17C] mt-2 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#F1F5F2]">
                          Operational Benefits
                        </h3>
                        <ul className="space-y-2 text-sm text-[#929D96]">
                          {service.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#36D17C] shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#25332B] flex flex-wrap items-center justify-between gap-4">
                      <div className="text-xs text-[#929D96]">
                        Reference Concept:{" "}
                        <Link
                          href={`/projects/${service.relatedProjectSlug}`}
                          className="text-[#B5F5CD] hover:text-[#36D17C] underline underline-offset-4 transition-colors"
                        >
                          {service.relatedProjectTitle}
                        </Link>
                      </div>

                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          service.inquiryValue
                        )}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#36D17C] text-[#080B0A] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B5F5CD] transition-colors"
                      >
                        Request a Quote
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
