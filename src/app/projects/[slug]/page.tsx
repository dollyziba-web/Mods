import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} | ZIBA`,
      description: project.shortDescription,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="pt-28 pb-24 lg:pt-36 lg:pb-32 bg-[#080B0A]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#929D96] hover:text-[#36D17C] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        {/* Header */}
        <header className="space-y-6 mb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-sm bg-[#101613] border border-[#25332B] font-mono text-[11px] uppercase tracking-[0.16em] text-[#B5F5CD]">
              {project.badge}
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-[#36D17C]">
              {project.category}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F1F5F2] leading-[1.06]">
            {project.title}
          </h1>

          <p className="text-lg text-[#929D96] leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>

          {/* Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#25332B]">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#929D96]">
                Minecraft Version
              </span>
              <span className="font-mono text-sm text-[#F1F5F2]">
                {project.minecraftVersion}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#929D96]">
                Target Loader / Stack
              </span>
              <span className="font-mono text-sm text-[#F1F5F2]">
                {project.loader}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#929D96]">
                Classification
              </span>
              <span className="font-mono text-sm text-[#36D17C]">
                {project.badge}
              </span>
            </div>
          </div>
        </header>

        {/* Hero Video Player */}
        <div className="relative aspect-[16/9] rounded-sm overflow-hidden border border-[#25332B] bg-[#101613] mb-16">
          <video
            src={project.videoUrl}
            poster={project.image}
            controls
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        {/* Case Study Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            <section className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#F1F5F2]">
                Project Overview
              </h2>
              <p className="text-base text-[#929D96] leading-relaxed">
                {project.overview}
              </p>
            </section>

            {/* Objectives & Requirements */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 rounded-sm bg-[#101613] border border-[#25332B] space-y-4">
                <h3 className="font-heading text-lg font-semibold text-[#F1F5F2]">
                  Project Objectives
                </h3>
                <ul className="space-y-3 text-sm text-[#929D96]">
                  {project.objectives.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#36D17C] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-sm bg-[#101613] border border-[#25332B] space-y-4">
                <h3 className="font-heading text-lg font-semibold text-[#F1F5F2]">
                  Development Requirements
                </h3>
                <ul className="space-y-3 text-sm text-[#929D96]">
                  {project.requirements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#36D17C] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Challenges & Technical Approach */}
            <section className="space-y-6">
              <h2 className="font-heading text-2xl font-bold text-[#F1F5F2]">
                Challenges &amp; Technical Approach
              </h2>
              <div className="space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#36D17C]">
                  Key Engineering Challenges
                </h3>
                <ul className="space-y-2.5 text-sm text-[#929D96]">
                  {project.challenges.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#929D96] mt-2 shrink-0" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3 pt-2">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#36D17C]">
                  Intended Technical Approach
                </h3>
                {project.technicalApproach.map((p) => (
                  <p key={p} className="text-base text-[#929D96] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </section>

            {/* Optimization & Final Presentation */}
            <section className="p-7 rounded-sm bg-[#101613] border border-[#25332B] space-y-5">
              <div className="space-y-2">
                <h3 className="font-heading text-xl font-semibold text-[#F1F5F2]">
                  Optimization &amp; Stability Notes
                </h3>
                <p className="text-sm text-[#929D96] leading-relaxed">
                  {project.optimizationNotes}
                </p>
              </div>
              <div className="pt-4 border-t border-[#25332B] space-y-2">
                <h3 className="font-heading text-xl font-semibold text-[#F1F5F2]">
                  Final Project Presentation
                </h3>
                <p className="text-sm text-[#929D96] leading-relaxed">
                  {project.finalPresentation}
                </p>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-sm bg-[#101613] border border-[#25332B] space-y-5 sticky top-28">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#36D17C]">
                Development Features
              </h3>
              <ul className="space-y-3">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#F1F5F2]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#36D17C] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-5 border-t border-[#25332B] space-y-3">
                <p className="text-xs text-[#929D96] leading-relaxed">
                  Need a similar {project.category.toLowerCase()} architecture
                  for your server or community?
                </p>
                <Link
                  href={`/contact?service=${encodeURIComponent(project.category)}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-[#36D17C] text-[#080B0A] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B5F5CD] transition-colors"
                >
                  Request a Quote
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
