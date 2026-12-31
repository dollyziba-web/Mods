export type ProjectCategory =
  | "Modpack Development"
  | "Optimization"
  | "Debugging"
  | "Custom Mods"
  | "Server Development";

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: ProjectCategory;
  badge: "CONCEPT PROJECT" | "GAMEPLAY REFERENCE";
  minecraftVersion: string;
  loader: string;
  videoId: string;
  videoUrl: string;
  videoDuration: string;
  image: string;
  shortDescription: string;
  layoutSize: "large" | "compact";
  overview: string;
  objectives: string[];
  requirements: string[];
  challenges: string[];
  technicalApproach: string[];
  features: string[];
  optimizationNotes: string;
  finalPresentation: string;
}

export const PROJECT_CATEGORIES: Array<"All Projects" | ProjectCategory> = [
  "All Projects",
  "Modpack Development",
  "Optimization",
  "Custom Mods",
  "Server Development",
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "aetherium-horizon",
    title: "Aetherium Horizon — RPG & Worldgen",
    category: "Modpack Development",
    badge: "CONCEPT PROJECT",
    minecraftVersion: "1.20.1",
    loader: "Forge / NeoForge",
    videoId: "PE2YZhcC4NY",
    videoUrl: "/videos/aetherium-horizon.mp4",
    videoDuration: "01:24",
    image: "https://i.ytimg.com/vi/PE2YZhcC4NY/hqdefault.jpg",
    shortDescription:
      "A progression-driven RPG and world-generation modpack concept unifying exploration, boss encounters, and balanced survival.",
    layoutSize: "large",
    overview:
      "Aetherium Horizon is a concept architecture for a large-scale RPG and exploration modpack. Rather than bundling hundreds of unconfigured mods, the intended design unifies combat, quests, and dimension progression behind a deliberate tier system.",
    objectives: [
      "Design a clear early-to-endgame progression curve with gated dimensions and boss encounters.",
      "Eliminate duplicate ores, conflicting worldgen structures, and redundant item clutter.",
      "Deliver a balanced multiplayer economy suitable for dedicated community servers.",
    ],
    requirements: [
      "Structured KubeJS recipe and loot-table integration across major content mods.",
      "Custom questline architecture guiding players without overwhelming UI.",
      "Dedicated server-pack distribution with pre-configured client/server parity.",
    ],
    challenges: [
      "Balancing power scaling between magic-focused and melee/ranged progression paths.",
      "Preventing structure overlap and biome-generation bottlenecks during rapid exploration.",
    ],
    technicalApproach: [
      "Intended implementation uses KubeJS for unified recipe scripting, Almost Unified for ore/material consolidation, and custom datapacks for loot and dimension gating.",
      "Worldgen rules are structured to space major dungeons cleanly and minimize chunk-generation spikes.",
    ],
    features: [
      "Unified 5-tier progression framework",
      "Custom quest chapters and milestone rewards",
      "Consolidated ore & material dictionary",
      "Curated shader-ready visual profile",
    ],
    optimizationNotes:
      "Concept architecture incorporates FerriteCore, ModernFix, and entity-culling configurations to keep client memory footprint disciplined for mid-range hardware.",
    finalPresentation:
      "Delivered as a version-controlled modpack repository with CurseForge/Modrinth export manifests, server pack archive, and administrator configuration guide.",
  },
  {
    slug: "velocity-core",
    title: "Velocity Core — High-FPS Fabric",
    category: "Optimization",
    badge: "CONCEPT PROJECT",
    minecraftVersion: "1.21",
    loader: "Fabric",
    videoId: "kLeTRSq_mTk",
    videoUrl: "/videos/velocity-core.mp4",
    videoDuration: "01:12",
    image: "https://i.ytimg.com/vi/kLeTRSq_mTk/hqdefault.jpg",
    shortDescription:
      "A lightweight, high-frame-rate Fabric optimization baseline engineered for low-latency client and server operation.",
    layoutSize: "compact",
    overview:
      "Velocity Core demonstrates ZIBA's methodology for building a clean, verifiable performance foundation. The concept targets players and server owners who want modern visual fidelity without stuttering, excessive RAM allocation, or tick-rate degradation.",
    objectives: [
      "Establish a minimal-overhead Fabric stack focused on rendering, lighting, and memory efficiency.",
      "Provide reproducible Spark profiling baselines before and after configuration tuning.",
      "Maintain full compatibility with popular quality-of-life and shader ecosystems.",
    ],
    requirements: [
      "Careful selection of non-conflicting performance mods (rendering, chunk loading, memory).",
      "JVM flag recommendations tailored for modern Java 21 garbage collection.",
      "Clean configuration defaults that avoid breaking vanilla redstone or mob mechanics.",
    ],
    challenges: [
      "Avoiding aggressive optimizations that introduce visual artifacts or break mod APIs.",
      "Balancing chunk-loading throughput against CPU thread contention.",
    ],
    technicalApproach: [
      "Intended workflow pairs Spark CPU/memory profiling with systematic A/B testing across view-distance and simulation-distance presets.",
      "Entity activation ranges and tile-entity tick budgets are tuned conservatively to preserve gameplay accuracy.",
    ],
    features: [
      "Pre-tuned JVM & GC configuration guide",
      "Spark profiling diagnostic workflow",
      "Shader-compatible rendering pipeline",
      "Zero-bloat dependency footprint",
    ],
    optimizationNotes:
      "Designed around non-destructive performance tuning: every configuration change is documented with its exact trade-off and rollback path.",
    finalPresentation:
      "Packaged as a clean reference profile with documented config diffs and server-side tuning checklists.",
  },
  {
    slug: "chronos-mechanics",
    title: "Chronos Mechanics — Industrial Tech",
    category: "Custom Mods",
    badge: "CONCEPT PROJECT",
    minecraftVersion: "1.20.1",
    loader: "NeoForge",
    videoId: "q6cZ3z-o1XE",
    videoUrl: "/videos/chronos-mechanics.mp4",
    videoDuration: "01:40",
    image: "https://i.ytimg.com/vi/q6cZ3z-o1XE/hqdefault.jpg",
    shortDescription:
      "Custom Java mod architecture introducing industrial clockwork machinery, multiblock processing, and tiered energy.",
    layoutSize: "compact",
    overview:
      "Chronos Mechanics is a concept custom mod built to demonstrate tailored gameplay engineering. When off-the-shelf mods cannot deliver a specific server mechanic or progression loop, ZIBA builds clean, maintainable Java mods from the ground up.",
    objectives: [
      "Implement custom block entities, multiblock validation, and synchronized client-server GUIs.",
      "Design an intuitive rotational/steam energy network with predictable server tick cost.",
      "Expose full datapack and KubeJS integration so pack developers can customize recipes.",
    ],
    requirements: [
      "Clean NeoForge/Gradle project structure with data-driven registration.",
      "Custom networking packets for smooth machine state and particle synchronization.",
      "JEI/REI recipe-viewer integration out of the box.",
    ],
    challenges: [
      "Ensuring multiblock structures validate efficiently without scanning large volumes every tick.",
      "Preventing chunk-boundary desyncs on multi-part machines.",
    ],
    technicalApproach: [
      "Intended architecture uses event-driven multiblock validation, cached capability lookups, and lightweight packet deltas.",
      "All recipes, machine speeds, and energy ratios are externalized to JSON datapacks.",
    ],
    features: [
      "Custom multiblock machine framework",
      "Data-driven recipe & progression API",
      "Synchronized client-server networking",
      "JEI / REI integration",
    ],
    optimizationNotes:
      "Engineered with server TPS in mind: idle machines sleep until inventory or redstone state changes.",
    finalPresentation:
      "Delivered as a compiled JAR, full Gradle source repository, and developer documentation for datapack customization.",
  },
  {
    slug: "nexus-cluster",
    title: "Nexus Cluster — Modded Server",
    category: "Server Development",
    badge: "CONCEPT PROJECT",
    minecraftVersion: "1.20.1",
    loader: "Velocity + Modded Backend",
    videoId: "48n9N86x7fQ",
    videoUrl: "/videos/nexus-cluster.mp4",
    videoDuration: "01:55",
    image: "https://i.ytimg.com/vi/48n9N86x7fQ/hqdefault.jpg",
    shortDescription:
      "Scalable modded multiplayer server architecture featuring proxy routing, permission tiers, and automated backups.",
    layoutSize: "large",
    overview:
      "Nexus Cluster outlines a production-grade modded server setup for communities and content creators. It addresses the real-world operational needs of running modded Minecraft: stability, security, player onboarding, and predictable maintenance.",
    objectives: [
      "Configure a responsive spawn hub, permission hierarchy, and anti-griefing protection.",
      "Harden server-side performance with chunk pre-generation and view-distance scaling.",
      "Establish automated backup, restart, and crash-recovery workflows.",
    ],
    requirements: [
      "Proxy-ready networking configuration with clean player-data handling.",
      "Curated server-side utility mods for moderation, logging, and claims.",
      "Clear documentation for server administrators and moderators.",
    ],
    challenges: [
      "Securing modded packets and preventing item-duplication exploits across mod boundaries.",
      "Maintaining smooth TPS during peak concurrent player events.",
    ],
    technicalApproach: [
      "Intended setup pairs Chunky pre-generation with LuckPerms role architecture, server-side claim protection, and automated rolling backups.",
      "Known exploit vectors in included mods are audited and patched via config or script.",
    ],
    features: [
      "Pre-generated world & spawn hub",
      "Role-based permissions & claim protection",
      "Automated backup & restart scripts",
      "Administrator runbook & maintenance guide",
    ],
    optimizationNotes:
      "Server-side entity limits, hopper optimizations, and async chunk IO are tuned to sustain stable tick rates under multiplayer load.",
    finalPresentation:
      "Delivered as a deployment-ready server package with startup scripts, config baselines, and an operations manual.",
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
