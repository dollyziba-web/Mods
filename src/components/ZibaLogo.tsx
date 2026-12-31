import React from "react";

interface ZibaLogoProps {
  variant?: "horizontal" | "symbol" | "monochrome";
  className?: string;
}

export function ZibaLogo({ variant = "horizontal", className = "" }: ZibaLogoProps) {
  const isMono = variant === "monochrome";
  const primaryStroke = isMono ? "#F1F5F2" : "#36D17C";
  const highlightFill = isMono ? "#F1F5F2" : "#B5F5CD";
  const frameStroke = isMono ? "rgba(241, 245, 242, 0.25)" : "#25332B";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer engineering frame */}
        <path d="M5 14V5H14" stroke={frameStroke} strokeWidth="1.5" />
        <path d="M31 22V31H22" stroke={frameStroke} strokeWidth="1.5" />
        {/* Geometric Z-voxel conduit */}
        <path
          d="M10 11H26L13 25H26"
          stroke={primaryStroke}
          strokeWidth="2.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Precision voxel nodes */}
        <rect x="8.5" y="9.5" width="3" height="3" fill={highlightFill} />
        <rect x="24.5" y="23.5" width="3" height="3" fill={primaryStroke} />
      </svg>

      {variant !== "symbol" && (
        <span className="font-heading text-xl font-bold tracking-[0.14em] text-[#F1F5F2]">
          ZIBA
        </span>
      )}
    </span>
  );
}
