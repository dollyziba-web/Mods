export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  inquiryValue: string;
  tagline: string;
  description: string;
  deliverables: string[];
  benefits: string[];
  relatedProjectSlug: string;
  relatedProjectTitle: string;
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "modpack-development",
    number: "01",
    title: "Minecraft Modpack Development",
    inquiryValue: "Modpack Development",
    tagline: "Cohesive, balanced, and production-ready modpack architecture.",
    description:
      "We design and build custom Minecraft modpacks from the ground up—handling mod curation, progression balancing, recipe unification, quest systems, and client/server parity.",
    deliverables: [
      "Custom modpack architecture & curated mod selection",
      "Unified recipes, loot tables, and ore/material dictionaries",
      "Gameplay balancing & progression gating (KubeJS / CraftTweaker)",
      "Dependency management & version-locked manifests",
      "Client & dedicated server deployment packaging",
    ],
    benefits: [
      "Eliminates kitchen-sink clutter and broken progression loops",
      "Predictable multiplayer balance for community servers",
      "Clean, maintainable script structure for future updates",
    ],
    relatedProjectSlug: "aetherium-horizon",
    relatedProjectTitle: "Aetherium Horizon",
    image: "/images/project-sky-islands.jpg",
  },
  {
    id: "modpack-optimization",
    number: "02",
    title: "Modpack Optimization",
    inquiryValue: "Modpack Optimization",
    tagline: "Systematic profiling, memory reduction, and smoother frame pacing.",
    description:
      "We investigate performance bottlenecks across both client and server environments—reducing RAM overhead, accelerating startup times, and stabilizing tick rates.",
    deliverables: [
      "Spark CPU & memory allocation profiling",
      "Client rendering & entity-culling configuration",
      "Startup time & world-load optimization",
      "Server tick-rate (TPS) & chunk-loading tuning",
      "JVM & garbage-collection flag recommendations",
    ],
    benefits: [
      "Smoother frame pacing on mid-range client hardware",
      "Higher concurrent player capacity on modded servers",
      "Documented, non-destructive config changes",
    ],
    relatedProjectSlug: "velocity-core",
    relatedProjectTitle: "Velocity Core",
    image: "/images/project-optimization.jpg",
  },
  {
    id: "debugging-crash-fixing",
    number: "03",
    title: "Debugging & Crash Fixing",
    inquiryValue: "Debugging & Crash Fixing",
    tagline: "Root-cause crash triage, mixin resolution, and stability engineering.",
    description:
      "When a modpack or server crashes, stalls, or suffers from silent tick-lag, we isolate the exact cause—analyzing crash logs, mixin conflicts, and mod interactions.",
    deliverables: [
      "Full crash-report, debug.log, and stack-trace analysis",
      "Mixin & bytecode conflict investigation",
      "Dependency & version mismatch resolution",
      "Runaway entity / tile-entity lag isolation",
      "Verified staging-to-production stability testing",
    ],
    benefits: [
      "Resolves recurring crashes without gutting your mod list",
      "Clear post-mortem explaining what broke and why",
      "Prevents world corruption and player data loss",
    ],
    relatedProjectSlug: "velocity-core",
    relatedProjectTitle: "Velocity Core",
    image: "/images/studio-tech.jpg",
  },
  {
    id: "custom-mod-development",
    number: "04",
    title: "Custom Mod Development",
    inquiryValue: "Custom Mod Development",
    tagline: "Tailored Java gameplay systems built for your exact vision.",
    description:
      "When existing mods cannot achieve your server's mechanics or progression goals, we engineer custom Forge, NeoForge, or Fabric mods with clean, data-driven architecture.",
    deliverables: [
      "Custom blocks, items, entities, and gameplay mechanics",
      "Client-server networking & synchronized GUIs",
      "Datapack & KubeJS integration hooks",
      "JEI / REI recipe-viewer compatibility",
      "Full Gradle source repository & compiled JAR",
    ],
    benefits: [
      "Unique gameplay identity that sets your server apart",
      "Lightweight, TPS-conscious Java implementation",
      "Built to integrate cleanly with your existing modpack",
    ],
    relatedProjectSlug: "chronos-mechanics",
    relatedProjectTitle: "Chronos Mechanics",
    image: "/images/project-custom-mod.jpg",
  },
  {
    id: "mod-compatibility",
    number: "05",
    title: "Mod Compatibility & Configuration",
    inquiryValue: "Mod Compatibility",
    tagline: "Seamless interoperability across complex multi-mod ecosystems.",
    description:
      "We resolve overlapping recipes, broken item tags, biome conflicts, and inconsistent mod configurations so large modlists behave like a single unified game.",
    deliverables: [
      "Cross-mod recipe & tag unification",
      "Biome, structure, and dimension loot balancing",
      "Configuration auditing & standardization",
      "Dependency & API version alignment",
    ],
    benefits: [
      "No duplicate ores, dead-end recipes, or broken quests",
      "Consistent progression across magic, tech, and RPG mods",
      "Modular scripts that are easy to maintain",
    ],
    relatedProjectSlug: "prismatica-suite",
    relatedProjectTitle: "Prismatica Compatibility Suite",
    image: "/images/project-compatibility.jpg",
  },
  {
    id: "server-development",
    number: "06",
    title: "Minecraft Server Development",
    inquiryValue: "Server Development",
    tagline: "Production-grade modded server setup, tuning, and hardening.",
    description:
      "We architect reliable modded multiplayer servers—covering initial setup, world pre-generation, permission hierarchies, exploit mitigation, and ongoing technical support.",
    deliverables: [
      "Modded server setup & proxy/network configuration",
      "World pre-generation & spawn hub integration",
      "Permissions, claim protection & moderation tooling",
      "Server-side performance tuning & automated backups",
      "Administrator runbook & maintenance documentation",
    ],
    benefits: [
      "Launch-ready stability for communities and creators",
      "Reduced lag spikes during peak player activity",
      "Clear operational workflows for your staff team",
    ],
    relatedProjectSlug: "nexus-cluster",
    relatedProjectTitle: "Nexus Cluster",
    image: "/images/project-server.jpg",
  },
];
