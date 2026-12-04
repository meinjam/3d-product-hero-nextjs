"use client";

import React, { forwardRef } from "react";

interface CurvedMarqueeProps {
  className?: string;
}

// Full-clearance Bezier arch inside 1440x520 so the 176px stroke never clips at any viewport width
const ARCH_PATH =
  "M -90 412 C 170 278, 520 112, 920 112 C 1240 112, 1465 280, 1560 352";

const BLUSH_CUTOUT_PATH = `${ARCH_PATH} L 1580 560 L -110 560 Z`;

const MARQUEE_COPY =
  "· IT’S A MATCH(A) · IT’S A MATCH(A) · IT’S A MATCH(A) · IT’S A MATCH(A) · IT’S A MATCH(A) · ";

export const CurvedMarquee = forwardRef<SVGTextPathElement, CurvedMarqueeProps>(
  function CurvedMarquee({ className = "" }, textPathRef) {
    return (
      <div
        data-hero-marquee
        aria-label="It's a Match(a)"
        className={`relative w-full overflow-hidden leading-none select-none ${className}`}
      >
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMid slice"
          className="block h-[135px] w-full sm:hidden"
          role="img"
          aria-label="It's a Match(a) curved banner"
        >
          <defs>
            <path id="hero-marquee-arch-mobile" d={ARCH_PATH} />
          </defs>
          <path d={BLUSH_CUTOUT_PATH} fill="var(--color-blush)" />
          <path
            d={ARCH_PATH}
            fill="none"
            stroke="var(--color-crimson-deep)"
            strokeWidth="176"
            strokeLinecap="butt"
          />
          <text
            fill="var(--color-stage)"
            fontSize="152"
            fontWeight="600"
            letterSpacing="-3.5"
            className="font-sans uppercase"
          >
            <textPath
              data-marquee-textpath
              href="#hero-marquee-arch-mobile"
              startOffset="-20%"
              dominantBaseline="central"
              dy="6"
            >
              {MARQUEE_COPY}
            </textPath>
          </text>
        </svg>

        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMid meet"
          className="hidden h-auto w-full sm:block"
          role="img"
          aria-label="It's a Match(a) curved banner"
        >
          <defs>
            <path id="hero-marquee-arch" d={ARCH_PATH} />
          </defs>

          {/* Lower blush-cream cutout transitioning seamlessly into the pre-'You deserve the best.' canvas */}
          <path d={BLUSH_CUTOUT_PATH} fill="var(--color-blush)" />

          {/* Thick deep-crimson curved arch ribbon — full clearance top & bottom across all widths */}
          <path
            d={ARCH_PATH}
            fill="none"
            stroke="var(--color-crimson-deep)"
            strokeWidth="176"
            strokeLinecap="butt"
          />

          {/* Bold uppercase condensed curved lettering filling the arch */}
          <text
            fill="var(--color-stage)"
            fontSize="152"
            fontWeight="600"
            letterSpacing="-3.5"
            className="font-sans uppercase"
          >
            <textPath
              ref={textPathRef}
              data-marquee-textpath
              href="#hero-marquee-arch"
              startOffset="-12%"
              dominantBaseline="central"
              dy="6"
            >
              {MARQUEE_COPY}
            </textPath>
          </text>
        </svg>

        {/* Eliminates any subpixel SVG/section seam at the bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-[var(--color-blush)]"
        />
      </div>
    );
  }
);
