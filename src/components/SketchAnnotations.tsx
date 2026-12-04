"use client";

import React from "react";

export function HandwrittenTasteNote({ className = "" }: { className?: string }) {
  return (
    <div
      data-hero-sketch
      className={`pointer-events-none select-none -rotate-[7deg] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/real-taste.svg"
        alt="Real Matcha, Original Taste"
        width={155}
        height={64}
        className="h-auto w-[148px] animate-sketch-wiggle sm:w-[156px] lg:w-[152px]"
      />
    </div>
  );
}

export function SketchCurvedArrow({
  className = "",
  imgClassName = "",
}: {
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div
      data-hero-sketch
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/sketch-arrow.svg"
        alt=""
        width={47}
        height={47}
        className={`h-11 w-11 animate-sketch-wiggle lg:h-12 lg:w-12 ${imgClassName}`}
      />
    </div>
  );
}

export function SketchWavyUnderline({ className = "" }: { className?: string }) {
  return (
    <div
      data-hero-underline
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/underline.svg"
        alt=""
        width={152}
        height={42}
        className="h-auto w-[142px] animate-sketch-wiggle sm:w-[146px] lg:w-[144px]"
      />
    </div>
  );
}
