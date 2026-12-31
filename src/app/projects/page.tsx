import type { Metadata } from "next";
import React from "react";
import { ProjectsArchiveClient } from "@/components/ProjectsArchiveClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore ZIBA's Minecraft modpack development, performance optimization, debugging, custom mod, and server architecture concept projects.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32 bg-[#080B0A]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl space-y-5 mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
            Project Archive
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F1F5F2] leading-[1.06]">
            THE WORK.
            <br />
            THE ENGINEERING.
            <br />
            THE EXPERIENCE.
          </h1>
          <p className="text-base sm:text-lg text-[#929D96] leading-relaxed">
            A curated archive of concept architectures and technical
            blueprints demonstrating how ZIBA approaches modpack design,
            performance engineering, crash diagnostics, and server systems.
          </p>
        </div>

        <ProjectsArchiveClient />
      </div>
    </div>
  );
}
