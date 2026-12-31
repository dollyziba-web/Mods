import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Layers,
  Gauge,
  Bug,
  Code2,
  GitMerge,
  Server,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import { HeroInteractiveVisual } from "@/components/HeroInteractiveVisual";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";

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

const PILLARS = [
  {
    num: "01",
    title: "TECHNICAL PRECISION",
    description:
      "Careful development, structured configurations and attention to technical details.",
  },
  {
    num: "02",
    title: "PERFORMANCE FIRST",
    description:
      "Focus on stability, resource efficiency and smoother gameplay.",
  },
  {
    num: "03",
    title: "CUSTOM SOLUTIONS",
    description:
      "Development tailored to the requirements of each Minecraft project.",
  },
  {
    num: "04",
    title: "RELIABLE DELIVERY",
    description:
      "Structured communication, testing and organized project delivery.",
  },
];

const PROCESS_STAGES = [
  {
    step: "01",
    title: "DISCOVERY",
    description:
      "Understand the client's requirements, objectives and intended experience.",
  },
  {
    step: "02",
    title: "PLANNING",
    description:
      "Define the technical requirements, scope, tools and development approach.",
  },
  {
    step: "03",
    title: "DEVELOPMENT",
    description:
      "Build, configure, integrate and customize the required systems.",
  },
  {
    step: "04",
    title: "TESTING & OPTIMIZATION",
    description:
      "Test functionality, investigate issues and optimize where necessary.",
  },
  {
    step: "05",
    title: "DELIVERY",
    description:
      "Deliver the agreed project with relevant documentation and support arrangements.",
  },
];

const TECH_STACK = [
  { name: "Minecraft Java Edition", category: "Core Platform" },
  { name: "Fabric", category: "Mod Loader" },
  { name: "Forge", category: "Mod Loader" },
  { name: "NeoForge", category: "Mod Loader" },
  { name: "Quilt", category: "Mod Loader" },
  { name: "Java & Gradle", category: "Engineering" },
  { name: "KubeJS & CraftTweaker", category: "Scripting" },
  { name: "Mod Configuration Systems", category: "Integration" },
  { name: "Server Administration Tools", category: "Infrastructure" },
  { name: "Spark & Profiling Tools", category: "Diagnostics" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* SECTION 01 — CINEMATIC HERO */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-20 overflow-hidden bg-[#080B0A]">
        <div className="absolute inset-0">
          <Image
            src="/images/project-compatibility.jpg"
            alt="Shader-lit Minecraft arcane observatory with floating emerald crystals"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-[1.02]"
          />
          {/* Sophisticated dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080B0A] via-[#080B0A]/80 to-[#080B0A]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A] via-transparent to-[#080B0A]/50" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-sm bg-[#101613]/85 backdrop-blur-sm border border-[#25332B]">
                <span className="w-2 h-2 rounded-full bg-[#36D17C]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B5F5CD]">
                  MINECRAFT DEVELOPMENT &amp; PERFORMANCE ENGINEERING
                </span>
              </div>

              <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F1F5F2] leading-[1.02]">
                BUILD BEYOND
                <br />
                THE BLOCKS.
              </h1>

              <p className="text-base sm:text-lg text-[#929D96] leading-relaxed max-w-2xl">
                We engineer powerful Minecraft experiences through custom modpack
                development, advanced optimization, intelligent debugging and
                tailored game systems.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-[#36D17C] text-[#080B0A] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B5F5CD] active:bg-[#1C8E56] transition-colors duration-200"
                >
                  EXPLORE OUR WORK
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-[#101613]/85 backdrop-blur-sm text-[#F1F5F2] border border-[#25332B] hover:border-[#36D17C] hover:bg-[#151D19] hover:text-[#B5F5CD] active:bg-[#36D17C] active:text-[#080B0A] font-mono text-xs font-semibold uppercase tracking-wider transition-colors duration-200"
                >
                  START A PROJECT
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroInteractiveVisual />
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <a
          href="#studio-intro"
          aria-label="Scroll to studio introduction"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-[#929D96] hover:text-[#36D17C] transition-colors"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </section>

      {/* SECTION 02 — STUDIO INTRODUCTION */}
      <section
        id="studio-intro"
        className="py-24 lg:py-32 bg-[#080B0A] border-t border-[#25332B]"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <FadeIn className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
                02 // Studio Philosophy
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F1F5F2] leading-[1.08]">
                ENGINEERED FOR PERFORMANCE.
                <br />
                BUILT FOR EXPERIENCE.
              </h2>
              <p className="text-base text-[#929D96] leading-relaxed">
                ZIBA specializes in creating, optimizing, and maintaining
                sophisticated Minecraft experiences. Most modded environments
                fail not from a lack of content, but from uncoordinated
                configuration, memory bloat, and unresolved mod conflicts.
              </p>
              <p className="text-base text-[#929D96] leading-relaxed">
                We treat Minecraft development as software engineering—combining
                structured modpack architecture, systematic profiling, and
                clean custom systems so your world runs reliably under real
                player load.
              </p>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#151D19] text-[#F1F5F2] border border-[#25332B] hover:border-[#36D17C] hover:text-[#B5F5CD] font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  EXPLORE SERVICES
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-6">
              <div className="relative rounded-sm overflow-hidden border border-[#25332B] bg-[#101613] aspect-[4/3]">
                <Image
                  src="/images/studio-tech.jpg"
                  alt="ZIBA Minecraft technical engineering core"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-3 bg-[#080B0A]/85 backdrop-blur-sm border border-[#25332B] rounded-sm">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#B5F5CD]">
                    SYSTEMS ARCHITECTURE
                  </span>
                  <span className="font-mono text-[11px] text-[#929D96]">
                    CLIENT &amp; SERVER PARITY
                  </span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 03 — TECHNICAL CAPABILITIES */}
      <CapabilitiesSection />

      {/* SECTION 05 — WHY CHOOSE ZIBA */}
      <section className="py-24 lg:py-32 bg-[#101613] border-t border-[#25332B]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <FadeIn className="lg:col-span-5 space-y-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
                05 // Why Choose ZIBA
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F1F5F2] leading-[1.1]">
                MORE THAN MODPACK CONFIGURATION.
                <br />
                WE ENGINEER EXPERIENCES.
              </h2>
              <p className="text-base text-[#929D96] leading-relaxed">
                Every server and modpack has unique constraints. We focus on
                disciplined engineering, measurable stability, and clear
                communication from initial scoping to final delivery.
              </p>
            </FadeIn>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PILLARS.map((pillar, idx) => (
                <FadeIn key={pillar.num} delay={idx * 0.06}>
                  <div className="p-6 rounded-sm bg-[#080B0A] border border-[#25332B] h-full space-y-3">
                    <span className="font-mono text-xs font-semibold text-[#36D17C]">
                      {pillar.num} —
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-[#F1F5F2]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#929D96] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — DEVELOPMENT PROCESS */}
      <section className="py-24 lg:py-32 bg-[#080B0A] border-t border-[#25332B]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn className="max-w-2xl space-y-4 mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
              06 // Development Process
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F1F5F2]">
              FROM CONCEPT TO GAMEPLAY.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative">
            {/* Desktop connecting line */}
            <div
              className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-[#25332B]"
              aria-hidden="true"
            />

            {PROCESS_STAGES.map((stage, idx) => (
              <FadeIn key={stage.step} delay={idx * 0.06} className="relative">
                <div className="flex lg:flex-col gap-4 lg:gap-5">
                  <div className="relative z-10 w-12 h-12 shrink-0 rounded-sm bg-[#101613] border border-[#25332B] flex items-center justify-center font-mono text-xs font-semibold text-[#36D17C]">
                    {stage.step}
                  </div>
                  <div className="space-y-2 pt-1 lg:pt-0">
                    <h3 className="font-heading text-base font-semibold text-[#F1F5F2] tracking-wide">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-[#929D96] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — TECHNOLOGY AND DEVELOPMENT EXPERTISE */}
      <section className="py-24 lg:py-28 bg-[#101613] border-t border-[#25332B]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
                07 // Technical Stack
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F1F5F2]">
                TOOLS &amp; ECOSYSTEMS.
              </h2>
            </div>
            <p className="text-sm text-[#929D96] max-w-md">
              Built on established Minecraft loaders, JVM tooling, and
              diagnostic workflows.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {TECH_STACK.map((tech) => (
              <div
                key={tech.name}
                className="p-4 rounded-sm bg-[#080B0A] border border-[#25332B] hover:border-[#36D17C]/50 transition-colors"
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#36D17C] mb-1">
                  {tech.category}
                </span>
                <span className="font-heading text-sm font-medium text-[#F1F5F2]">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — CLIENT TRUST */}
      <section className="py-24 lg:py-28 bg-[#080B0A] border-t border-[#25332B]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn className="max-w-3xl space-y-4 mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
              08 // Delivery Standards
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F1F5F2]">
              BUILT AROUND YOUR VISION.
            </h2>
            <p className="text-base text-[#929D96] leading-relaxed">
              We earn trust through transparent engineering, reproducible
              testing, and clear communication—never inflated claims.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-sm bg-[#101613] border border-[#25332B] space-y-3">
              <MessageSquare className="w-5 h-5 text-[#36D17C]" />
              <h3 className="font-heading text-lg font-semibold text-[#F1F5F2]">
                Direct Communication
              </h3>
              <p className="text-sm text-[#929D96] leading-relaxed">
                Clear scoping, milestone updates, and honest technical
                trade-offs before implementation begins.
              </p>
            </div>
            <div className="p-7 rounded-sm bg-[#101613] border border-[#25332B] space-y-3">
              <ShieldCheck className="w-5 h-5 text-[#36D17C]" />
              <h3 className="font-heading text-lg font-semibold text-[#F1F5F2]">
                Verified Testing
              </h3>
              <p className="text-sm text-[#929D96] leading-relaxed">
                Every modpack, patch, and server configuration is tested in
                controlled staging environments prior to handoff.
              </p>
            </div>
            <div className="p-7 rounded-sm bg-[#101613] border border-[#25332B] space-y-3">
              <CheckCircle2 className="w-5 h-5 text-[#36D17C]" />
              <h3 className="font-heading text-lg font-semibold text-[#F1F5F2]">
                Clean Documentation
              </h3>
              <p className="text-sm text-[#929D96] leading-relaxed">
                Projects ship with structured changelogs, configuration notes,
                and maintenance guidance for your team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — FINAL CALL TO ACTION */}
      <section className="relative py-28 lg:py-36 overflow-hidden border-t border-[#25332B] bg-[#080B0A]">
        <div className="absolute inset-0">
          <Image
            src="/images/project-server.jpg"
            alt="Illuminated Minecraft spawn hub at night"
            fill
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A] via-[#080B0A]/80 to-[#080B0A]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center space-y-7">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#36D17C]">
            Ready to Build
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F1F5F2] leading-[1.06]">
            HAVE A WORLD TO BUILD?
            <br />
            LET&apos;S ENGINEER IT.
          </h2>
          <p className="text-base sm:text-lg text-[#929D96] max-w-2xl mx-auto leading-relaxed">
            Whether you need a custom modpack, a performance overhaul, technical
            debugging or a complete Minecraft development solution, let&apos;s
            discuss your project.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-sm bg-[#36D17C] text-[#080B0A] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B5F5CD] transition-colors"
            >
              START YOUR PROJECT
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="mailto:zibadigital15@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-sm bg-[#101613]/90 text-[#F1F5F2] border border-[#25332B] hover:border-[#36D17C] hover:text-[#B5F5CD] font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              EMAIL ZIBA
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
