"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

const HOME_FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Modpack Development",
  "Optimization",
  "Debugging",
  "Custom Mods",
  "Server Development",
];

export function FeaturedProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>("All");

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section className="py-24 lg:py-32 bg-[#080B0A] border-t border-[#25332B]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="space-y-4 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
              04 // Portfolio &amp; Concept Architecture
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F1F5F2] leading-[1.08]">
              SELECTED WORKS.
              <br />
              ENGINEERED EXPERIENCES.
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1F5F2] hover:text-[#36D17C] transition-colors self-start lg:self-end"
          >
            View Full Archive
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter featured projects"
        >
          {HOME_FILTERS.map((category) => {
            const active = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-sm font-mono text-xs uppercase tracking-wider transition-all duration-200 border ${
                  active
                    ? "bg-[#36D17C] text-[#080B0A] border-[#36D17C] font-semibold"
                    : "bg-[#101613] text-[#929D96] border-[#25332B] hover:border-[#36D17C]/50 hover:text-[#F1F5F2]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={activeFilter === "All"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
