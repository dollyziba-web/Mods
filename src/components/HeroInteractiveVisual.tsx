"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export function HeroInteractiveVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [offsetX, setOffsetX] = useState(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    setOffsetX(relX * 24);
  };

  const handlePointerLeave = () => {
    setOffsetX(0);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      animate={{ x: offsetX }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="relative rounded-sm overflow-hidden border border-[#25332B] bg-[#101613]/90 backdrop-blur-sm shadow-2xl cursor-grab active:cursor-grabbing"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src="/images/hero-featured-card.jpg"
          alt="Modded Minecraft floating citadel with emerald portal and dragon"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A] via-transparent to-transparent opacity-80" />
      </div>

      <div className="p-4 sm:p-5 flex items-center justify-between border-t border-[#25332B] bg-[#080B0A]/90">
        <div className="space-y-0.5">
          <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#36D17C]">
            MODPACK ARCHITECTURE
          </span>
          <span className="block font-heading text-sm font-semibold text-[#F1F5F2]">
            Interactive World &amp; Systems Preview
          </span>
        </div>
        <span className="px-2.5 py-1 rounded-sm bg-[#151D19] border border-[#25332B] font-mono text-[10px] uppercase tracking-wider text-[#B5F5CD]">
          1.20.1 / 1.21
        </span>
      </div>
    </motion.div>
  );
}
