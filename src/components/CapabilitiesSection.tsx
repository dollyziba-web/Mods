"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Layers,
  Gauge,
  Bug,
  Code2,
  GitMerge,
  Server,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { FadeIn } from "./MotionPrimitives";

const CAPABILITIES = [
  {
    code: "CAP-01",
    title: "MODPACK DEVELOPMENT",
    description:
      "Custom Minecraft modpack development, configuration, balancing and structured integration.",
    icon: Layers,
  },
  {
    code: "CAP-02",
    title: "PERFORMANCE OPTIMIZATION",
    description:
      "Performance profiling, optimization strategies, resource management and smoother gameplay.",
    icon: Gauge,
  },
  {
    code: "CAP-03",
    title: "DEBUGGING & CRASH FIXING",
    description:
      "Investigating crashes, identifying conflicts, resolving errors and improving stability.",
    icon: Bug,
  },
  {
    code: "CAP-04",
    title: "CUSTOM MOD DEVELOPMENT",
    description:
      "Creating tailored Minecraft mod features and gameplay systems based on project requirements.",
    icon: Code2,
  },
  {
    code: "CAP-05",
    title: "MOD COMPATIBILITY",
    description:
      "Resolving mod conflicts, dependency issues, version incompatibilities and configuration problems.",
    icon: GitMerge,
  },
  {
    code: "CAP-06",
    title: "SERVER DEVELOPMENT",
    description:
      "Minecraft server setup, modded server configuration, performance improvements and technical support.",
    icon: Server,
  },
];

export function CapabilitiesSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleCapabilities = showAll ? CAPABILITIES : CAPABILITIES.slice(0, 3);

  return (
    <section className="py-24 lg:py-32 bg-[#101613] border-t border-[#25332B] bg-tech-grid">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="max-w-2xl space-y-4 mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
            03 // Technical Capabilities
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F1F5F2] leading-[1.08]">
            FULL-STACK MINECRAFT ENGINEERING.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCapabilities.map((cap, idx) => {
            const Icon = cap.icon;
            const isThirdCard = !showAll && idx === 2;

            return (
              <FadeIn key={cap.code} delay={idx * 0.05}>
                <div className="group h-full p-7 rounded-sm bg-[#080B0A]/90 border border-[#25332B] hover:border-[#36D17C]/60 hover:bg-[#151D19] transition-all duration-300 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-sm bg-[#101613] border border-[#25332B] group-hover:border-[#36D17C]/50 flex items-center justify-center text-[#36D17C] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#929D96] group-hover:text-[#B5F5CD] transition-colors">
                        {cap.code}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-semibold text-[#F1F5F2] tracking-wide">
                      {cap.title}
                    </h3>

                    <p className="text-sm text-[#929D96] leading-relaxed">
                      {cap.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#25332B]/70 flex items-center justify-between gap-3">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#929D96] hover:text-[#36D17C] transition-colors"
                    >
                      View Service Scope
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    {isThirdCard && (
                      <button
                        type="button"
                        onClick={() => setShowAll(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[#36D17C] text-[#080B0A] hover:bg-[#B5F5CD] active:bg-[#1C8E56] font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors"
                      >
                        See More
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {showAll && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#080B0A] text-[#F1F5F2] border border-[#25332B] hover:border-[#36D17C] hover:text-[#36D17C] active:bg-[#151D19] font-mono text-xs uppercase tracking-wider transition-colors"
            >
              Show Less
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
