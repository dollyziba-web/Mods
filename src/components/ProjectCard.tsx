"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const isLarge = featured && project.layoutSize === "large";

  return (
    <article
      className={`group relative bg-[#101613] border border-[#25332B] rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#36D17C]/60 hover:bg-[#151D19] ${
        isLarge ? "lg:col-span-2" : "col-span-1"
      }`}
    >
      {/* Video / Thumbnail Container */}
      <div
        className={`relative overflow-hidden bg-[#080B0A] ${
          isLarge ? "aspect-[16/9] lg:aspect-[21/9]" : "aspect-[16/10]"
        }`}
      >
        {isPlaying ? (
          <video
            src={project.videoUrl}
            poster={project.image}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <Image
              src={project.image}
              alt={`${project.title} — ${project.category} Minecraft modpack video`}
              fill
              sizes={
                isLarge
                  ? "(max-width: 1024px) 100vw, 66vw"
                  : "(max-width: 1024px) 100vw, 33vw"
              }
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101613] via-[#101613]/30 to-transparent opacity-90" />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-sm bg-[#080B0A]/85 backdrop-blur-sm border border-[#25332B] font-mono text-[10px] uppercase tracking-[0.16em] text-[#B5F5CD]">
                {project.badge}
              </span>
              <span className="px-2.5 py-1 rounded-sm bg-[#080B0A]/85 backdrop-blur-sm border border-[#25332B] font-mono text-[10px] uppercase tracking-[0.14em] text-[#929D96]">
                {project.videoDuration} // MC {project.minecraftVersion}
              </span>
            </div>

            {/* Play Video Button */}
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play ${project.title} video`}
              className="absolute inset-0 flex items-center justify-center focus:outline-none group/play"
            >
              <span className="w-14 h-14 rounded-full bg-[#080B0A]/85 border border-[#36D17C]/70 text-[#36D17C] flex items-center justify-center transition-transform duration-200 group-hover/play:scale-110 group-hover/play:bg-[#36D17C] group-hover/play:text-[#080B0A]">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </span>
            </button>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-6 lg:p-7 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#36D17C]">
              {project.category}
            </span>
            <span className="font-mono text-[11px] text-[#929D96]">
              {project.loader}
            </span>
          </div>

          <h3 className="font-heading text-xl lg:text-2xl font-semibold text-[#F1F5F2] group-hover:text-[#B5F5CD] transition-colors">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>

          <p className="text-sm text-[#929D96] leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>
        </div>

        <div className="pt-4 border-t border-[#25332B]/70 flex items-center justify-between">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#F1F5F2] hover:text-[#36D17C] transition-colors"
          >
            View Case Study
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          {!isPlaying && (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="font-mono text-[11px] uppercase tracking-wider text-[#36D17C] hover:text-[#B5F5CD] transition-colors"
            >
              Play Video
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
