"use client";

import React from "react";
import { MorphButton } from "./MorphButton";

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/morenutrition.de/",
    src: "/assets/instagram.svg",
    hoverClass: "hover:-translate-x-0.5 hover:-translate-y-1 hover:-rotate-4",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@morenutrition.de",
    src: "/assets/tiktok.svg",
    hoverClass: "hover:-translate-y-1",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@more_nutrition",
    src: "/assets/youtube.svg",
    hoverClass: "hover:translate-x-0.5 hover:-translate-y-1 hover:rotate-4",
  },
];

const NAV_ITEMS = [
  {
    label: "Nutrition",
    href: "#nutrition",
    hoverClass: "hover:-translate-x-0.5 hover:-translate-y-1 hover:-rotate-4",
  },
  {
    label: "Benefits",
    href: "#nutrition",
    hoverClass: "hover:-translate-y-1",
  },
  {
    label: "Reviews",
    href: "#nutrition",
    hoverClass: "hover:translate-x-0.5 hover:-translate-y-1 hover:rotate-4",
  },
];

export function Navbar() {
  return (
    <header data-hero-nav className="absolute inset-x-0 top-0 z-40 w-full">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-4 pt-5 sm:px-8 sm:pt-6 md:grid md:grid-cols-3 lg:px-10 lg:pt-7"
      >
        {/* Left: Social icon circles — pinned left */}
        <div className="flex items-center gap-1.5 justify-self-start sm:gap-2.5">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.name}
              className={`flex h-9 w-9 items-center justify-center rounded-full bg-white transition-transform duration-250 ease-[cubic-bezier(0.2,2.1,0.4,1)] will-change-transform sm:h-10 sm:w-10 ${item.hoverClass}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.name}
                width={17}
                height={17}
                className="h-[16px] w-[16px] object-contain sm:h-[18px] sm:w-[18px]"
              />
            </a>
          ))}
        </div>

        {/* Center: Shorter frosted crimson-tinted pills — mathematically locked to column 2 center */}
        <ul className="hidden items-center justify-self-center gap-2 md:flex lg:gap-2.5">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={`inline-flex h-[30px] items-center justify-center rounded-full bg-[#7A101B]/18 px-4 text-[18px] font-medium leading-none tracking-[-0.025em] text-white transition-all duration-250 ease-[cubic-bezier(0.2,2.1,0.4,1)] will-change-transform hover:bg-[#7A101B]/28 lg:h-[32px] lg:px-4.5 lg:text-[20px] ${item.hoverClass}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Shop all button — pinned right in column 3 so hover never affects center nav */}
        <div className="flex items-center justify-self-end">
          <MorphButton href="#nutrition" label="Shop all" variant="white" />
        </div>
      </nav>
    </header>
  );
}
