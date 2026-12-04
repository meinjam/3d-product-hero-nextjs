"use client";

import React from "react";

interface MorphButtonProps {
  href: string;
  label: string;
  variant?: "crimson" | "white";
  className?: string;
  onClick?: () => void;
}

function DiagonalArrowIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MorphButton({
  href,
  label,
  variant = "crimson",
  className = "",
  onClick,
}: MorphButtonProps) {
  const isWhite = variant === "white";

  const surfaceClasses = isWhite
    ? "bg-white text-[var(--color-crimson)] group-hover:bg-[var(--color-blush)]"
    : "bg-[var(--color-crimson)] text-white group-hover:bg-[var(--color-crimson-hover)]";

  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center select-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-crimson)] ${className}`}
    >
      {/* Leading diagonal-arrow circle — slides/collapses cleanly without size overshoot */}
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] -mr-[1px] scale-100 opacity-100 group-hover:mr-0 group-hover:w-0 group-hover:scale-0 group-hover:opacity-0 sm:h-10 sm:w-10 ${surfaceClasses}`}
      >
        <DiagonalArrowIcon className="h-3.5 w-3.5 transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
      </span>

      {/* Label pill — crisp spring jump & counterclockwise tilt on hover */}
      <span
        className={`inline-flex h-9 items-center justify-center rounded-full px-5 text-[20px] font-medium leading-none tracking-[-0.02em] transition-all duration-250 ease-[cubic-bezier(0.2,2.1,0.4,1)] group-hover:-translate-y-0.5 group-hover:-rotate-[3.5deg] sm:h-10 sm:px-6 sm:text-[22px] ${surfaceClasses}`}
      >
        {label}
      </span>

      {/* Trailing diagonal-arrow circle — expands cleanly at true size with symmetrical margin */}
      <span
        className={`flex h-9 w-0 shrink-0 items-center justify-center overflow-hidden rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ml-0 scale-0 opacity-0 group-hover:-ml-[1px] group-hover:w-9 group-hover:translate-y-[1px] group-hover:scale-100 group-hover:opacity-100 sm:h-10 sm:group-hover:w-10 ${surfaceClasses}`}
      >
        <DiagonalArrowIcon className="h-3.5 w-3.5 -translate-x-1 translate-y-1 transition-transform duration-250 ease-out group-hover:translate-x-0 group-hover:translate-y-0 sm:h-4 sm:w-4" />
      </span>
    </a>
  );
}
