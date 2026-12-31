import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About ZIBA",
  description:
    "ZIBA is a specialist independent Minecraft development studio focused on modpack engineering, performance optimization, debugging, and custom game systems.",
};

const APPROACH_PRINCIPLES = [
  {
    num: "01",
    title: "Understanding the Problem",
    description:
      "Before touching a config or writing a line of Java, we map out your gameplay goals, target hardware, player count, and existing pain points.",
  },
  {
    num: "02",
    title: "Choosing the Right Technical Solution",
    description:
      "We select the cleanest tool for the job—whether that is a targeted KubeJS script, a datapack override, a configuration tune, or a custom mod.",
  },
  {
    num: "03",
    title: "Careful Implementation",
    description:
      "Every change is structured, modular, and version-controlled so your modpack or server remains maintainable long after initial delivery.",
  },
  {
    num: "04",
    title: "Testing",
    description:
      "We validate changes in controlled staging environments—verifying client/server parity, recipe integrity, and multiplayer edge cases.",
  },
  {
    num: "05",
    title: "Performance & Stability",
    description:
      "Features are never shipped at the expense of tick rate or memory stability. We profile and tune until the experience feels responsive.",
  },
  {
    num: "06",
    title: "Clear Communication",
    description:
      "You receive straightforward technical updates, honest trade-offs, and clear documentation—without jargon or guesswork.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32 bg-[#080B0A]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Hero / Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          <div className="lg:col-span-7 space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
              About ZIBA
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F1F5F2] leading-[1.06]">
              ENGINEERING BETTER
              <br />
              MINECRAFT EXPERIENCES.
            </h1>
            <p className="text-base sm:text-lg text-[#929D96] leading-relaxed">
              ZIBA is a specialist independent Minecraft development studio
              dedicated to building, optimizing, and stabilizing modded
              Minecraft environments.
            </p>
            <p className="text-base text-[#929D96] leading-relaxed">
              Whether you are a server owner preparing for a community launch, a
              content creator building a custom series, or a developer stuck on
              a persistent crash, we bring structured software engineering
              discipline to modpack development, optimization, debugging, custom
              modding, and server architecture.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="p-7 rounded-sm border border-[#25332B] bg-[#101613] bg-tech-grid space-y-6">
              <div className="flex items-center justify-between border-b border-[#25332B] pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#36D17C]">
                  STUDIO TELEMETRY // ZIBA
                </span>
                <span className="w-2 h-2 rounded-full bg-[#36D17C]" />
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between py-2 border-b border-[#25332B]/60">
                  <span className="text-[#929D96]">PRIMARY PLATFORM</span>
                  <span className="text-[#F1F5F2]">Minecraft Java Edition</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#25332B]/60">
                  <span className="text-[#929D96]">MOD LOADERS</span>
                  <span className="text-[#F1F5F2]">Forge · NeoForge · Fabric · Quilt</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#25332B]/60">
                  <span className="text-[#929D96]">SCRIPTING &amp; DATA</span>
                  <span className="text-[#F1F5F2]">KubeJS · CraftTweaker · Datapacks</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-[#929D96]">DIAGNOSTICS</span>
                  <span className="text-[#B5F5CD]">Spark · Mixin Audit · JVM Tuning</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Approach Section */}
        <section className="py-20 border-t border-[#25332B]">
          <div className="max-w-2xl space-y-4 mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
              Methodology
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F1F5F2]">
              THE WAY WE APPROACH DEVELOPMENT
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPROACH_PRINCIPLES.map((item) => (
              <div
                key={item.num}
                className="p-7 rounded-sm bg-[#101613] border border-[#25332B] space-y-3"
              >
                <span className="font-mono text-xs font-semibold text-[#36D17C]">
                  {item.num} //
                </span>
                <h3 className="font-heading text-xl font-semibold text-[#F1F5F2]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#929D96] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="mt-12 p-8 sm:p-12 rounded-sm bg-[#101613] border border-[#25332B] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F1F5F2]">
              Ready to discuss your Minecraft project?
            </h2>
            <p className="text-sm sm:text-base text-[#929D96]">
              Share your goals, mod loader, and technical challenges—we will
              reply with a clear, structured path forward.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-sm bg-[#36D17C] text-[#080B0A] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B5F5CD] transition-colors shrink-0"
          >
            START A PROJECT
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
