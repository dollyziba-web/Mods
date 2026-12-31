"use client";

import React, { useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsArchiveClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All Projects" | ProjectCategory
  >("All Projects");

  const filteredProjects =
    selectedCategory === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2.5"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2.5 rounded-sm font-mono text-xs uppercase tracking-wider transition-all duration-200 border ${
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

      {/* Results Grid or Empty State */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={selectedCategory === "All Projects"}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 px-6 rounded-sm bg-[#101613] border border-[#25332B] text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
            No Matching Entries
          </p>
          <h3 className="font-heading text-2xl font-semibold text-[#F1F5F2]">
            No projects found in &ldquo;{selectedCategory}&rdquo;
          </h3>
          <p className="text-sm text-[#929D96] max-w-md mx-auto">
            Try selecting another category or view all concept architectures in
            the archive.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("All Projects")}
            className="mt-2 px-5 py-2.5 rounded-sm bg-[#36D17C] text-[#080B0A] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B5F5CD] transition-colors"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}
