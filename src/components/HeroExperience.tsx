"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "./Navbar";
import { MoreWordmark } from "./MoreWordmark";
import { MorphButton } from "./MorphButton";
import { JarCanvas3D } from "./JarCanvas3D";
import {
  HandwrittenTasteNote,
  SketchCurvedArrow,
  SketchWavyUnderline,
} from "./SketchAnnotations";
import { CurvedMarquee } from "./CurvedMarquee";

gsap.registerPlugin(ScrollTrigger);

interface StatBadgeItem {
  value: string;
  unit: string;
  label: string;
  floatClass: string;
  posClass: string;
}

// Mathematically computed directly on the tilted oval SVG Bezier path (viewBox="0 0 731 818")
// Desktop (lg+): equal 174-unit center-to-center spacing along the curve: 20G (22.6%, 14.8%) ↔ 95% (8.6%, 32%) ↔ 85MG (2.15%, 52.5%)
// Mobile/Tablet (< lg): lower ascending curve (85MG -> 95% -> 20G) right along the oval's bottom sweep
const STAT_BADGES: StatBadgeItem[] = [
  {
    value: "85",
    unit: "MG",
    label: "of Caffeine",
    floatClass: "animate-badge-float-3",
    posClass:
      "z-30 left-[22%] top-[93%] lg:left-[2.15%] lg:top-[52.5%]",
  },
  {
    value: "95",
    unit: "%",
    label: "less Sugar",
    floatClass: "animate-badge-float-2",
    posClass:
      "z-[32] left-[54%] top-[89%] lg:left-[8.6%] lg:top-[32%]",
  },
  {
    value: "20",
    unit: "G",
    label: "of Protein",
    floatClass: "animate-badge-float-1",
    posClass:
      "z-[34] left-[83%] top-[75%] lg:left-[22.6%] lg:top-[14.8%]",
  },
];

export function HeroExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const marqueeTextRef = useRef<SVGTextPathElement | null>(null);
  const heroWordmarkRef = useRef<HTMLDivElement | null>(null);
  const loaderWordmarkRef = useRef<HTMLDivElement | null>(null);
  const loaderBackdropRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);

  const [jarReady, setJarReady] = useState(false);
  const [drawComplete, setDrawComplete] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const hasTransitionedRef = useRef(false);

  const handleJarLoaded = useCallback(() => {
    setJarReady(true);
  }, []);

  // Phase 1: Centered 'More' SVG stroke-draw loading animation + safety fallback timer
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      queueMicrotask(() => {
        setDrawComplete(true);
        setHeroRevealed(true);
        setShowPreloader(false);
      });
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const loaderEl = loaderWordmarkRef.current;
    const ctx = gsap.context(() => {
      if (!loaderEl) return;
      const strokePaths = Array.from(
        loaderEl.querySelectorAll<SVGPathElement>("[data-wordmark-stroke='loader']")
      );

      gsap.fromTo(
        strokePaths,
        { strokeDashoffset: 1004 },
        {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.09,
          ease: "power2.inOut",
          onComplete: () => {
            setDrawComplete(true);
          },
        }
      );
    }, loaderEl || undefined);

    // Safety fallback so slow connections never trap the preloader
    const safetyTimer = window.setTimeout(() => {
      setJarReady(true);
      setDrawComplete(true);
    }, 2400);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Phase 2: Once stroke-draw AND 3D jar are ready, glide centered 'More' smoothly to the actual hero 'More' position
  useEffect(() => {
    if (!drawComplete || !jarReady || hasTransitionedRef.current || !showPreloader) {
      return;
    }

    const loaderEl = loaderWordmarkRef.current;
    const targetEl = heroWordmarkRef.current;
    const backdropEl = loaderBackdropRef.current;
    if (!loaderEl || !targetEl || !backdropEl) return;

    hasTransitionedRef.current = true;

    // Ensure viewport is at top for exact pixel handoff
    window.scrollTo({ top: 0, behavior: "instant" });

    const fromRect = loaderEl.getBoundingClientRect();
    const toRect = targetEl.getBoundingClientRect();

    const dx =
      toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
    const dy =
      toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
    const scale = toRect.width / (fromRect.width || 1);

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        setShowPreloader(false);
        ScrollTrigger.refresh();
      },
    });

    // Smoothly fly & scale 'More' from screen center straight into the hero 'More' slot
    tl.to(
      loaderEl,
      {
        x: dx,
        y: dy,
        scale,
        duration: 0.82,
        ease: "power4.inOut",
      },
      0.08
    )
      // Fade out the preloader backdrop as 'More' approaches its hero resting spot
      .to(
        backdropEl,
        {
          opacity: 0,
          duration: 0.52,
          ease: "power2.out",
          onStart: () => {
            setHeroRevealed(true);
          },
        },
        0.38
      );
  }, [drawComplete, jarReady, showPreloader]);

  // Phase 3: Hero reveal animations triggered right as the preloader hands off, plus ScrollTrigger scrubbing
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || !heroRevealed) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        tl.fromTo(
          "[data-hero-nav]",
          { y: -18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          0
        )
          .fromTo(
            "[data-hero-cta]",
            { y: 14, scale: 0.92, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" },
            0.08
          )
          .fromTo(
            "[data-hero-ring-path]",
            { strokeDashoffset: 1004 },
            { strokeDashoffset: 0, duration: 1.05, ease: "power2.inOut" },
            0.06
          )
          .fromTo(
            "[data-hero-headline-line]",
            { yPercent: 112 },
            { yPercent: 0, duration: 0.65, stagger: 0.07, ease: "power4.out" },
            0.12
          )
          .fromTo(
            "[data-hero-copy-line]",
            { yPercent: 112, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.52, stagger: 0.055 },
            0.28
          )
          .fromTo(
            "[data-hero-badge]",
            { scale: 0.55, opacity: 0, y: 18 },
            {
              scale: 1,
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: "back.out(1.55)",
            },
            0.18
          )
          .fromTo(
            "[data-hero-sketch]",
            { opacity: 0, scale: 0.9, y: 8 },
            { opacity: 1, scale: 1, y: 0, duration: 0.45, stagger: 0.06 },
            0.34
          )
          .fromTo(
            "[data-hero-underline]",
            { opacity: 0, scaleX: 0, transformOrigin: "left center" },
            { opacity: 1, scaleX: 1, duration: 0.45, ease: "power2.out" },
            0.42
          );

        // Scroll-linked 3D jar rotation across hero travel (oval & badges stay fixed in size/position)
        ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        });

        // Scroll-scrubbed curved marquee textPath glide (mobile + desktop)
        gsap.fromTo(
          "[data-marquee-textpath]",
          { attr: { startOffset: "-12%" } },
          {
            attr: { startOffset: "-42%" },
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, [heroRevealed]);

  return (
    <div
      ref={rootRef}
      className="relative w-full overflow-x-clip bg-[var(--color-blush)]"
    >
      {/* Full-Screen Loading Overlay: Centered 'More' stroke-draw -> seamless glide into hero slot */}
      {showPreloader && (
        <div
          aria-busy={!heroRevealed}
          aria-label="Loading More Nutrition"
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
        >
          {/* Solid cherry-rose backdrop that fades away as 'More' lands in the hero */}
          <div
            ref={loaderBackdropRef}
            className="absolute inset-0 bg-[var(--color-stage)] pointer-events-auto"
          />

          {/* Centered 'More' SVG wordmark that draws on in the middle, then flies to the exact hero position */}
          <div className="relative z-10 w-full px-4 sm:px-8 lg:px-10">
            <MoreWordmark
              ref={loaderWordmarkRef}
              strokeAttr="loader"
              className="will-change-transform"
            />
          </div>
        </div>
      )}

      {/* Flat Editorial Cherry-Rose Hero Stage */}
      <section
        ref={stageRef}
        className="relative overflow-hidden bg-[var(--color-stage)] pt-14 sm:pt-16 lg:pt-12"
      >
        {/* Top Navigation */}
        <Navbar />

        {/* Main Hero Content Container */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10">
          {/* Actual Hero 'More' Slot — hidden until the centered loader 'More' lands seamlessly here */}
          <div
            className={`pt-8 sm:pt-4 lg:pt-4 ${
              showPreloader ? "opacity-0" : "opacity-100"
            }`}
          >
            <MoreWordmark
              ref={heroWordmarkRef}
              strokeAttr="hero"
              className="w-[94%] max-w-[430px] sm:w-[88%] sm:max-w-[600px] lg:max-w-[780px] xl:max-w-[880px]"
            />
          </div>

          {/* Centered 'Buy now' Morph CTA */}
          <div
            data-hero-cta
            className="relative z-30 mt-5 flex justify-center sm:mt-4 lg:mt-2"
          >
            <MorphButton href="#nutrition" label="Buy now" variant="crimson" />
          </div>

          {/* 2-Column Hero Stage matching reference desktop/tablet/mobile proportions */}
          <div className="mt-8 grid grid-cols-1 items-center gap-4 sm:mt-10 lg:mt-4 lg:grid-cols-12 lg:items-start lg:gap-0">
            {/* Left / Top Composition: White Ring, 3D Jar, 3 Stat Badges & Handwritten Note + White Arrow */}
            <div className="relative mx-auto flex min-h-[670px] w-full max-w-[460px] flex-col items-center justify-start sm:min-h-[790px] sm:max-w-[620px] lg:col-span-7 lg:mx-0 lg:min-h-[680px] lg:max-w-none lg:flex-row lg:items-center lg:justify-center xl:min-h-[730px]">
              {/* Exact Reference Tilted White Oval SVG (viewBox 731x818) with native stroke draw-on */}
              <div
                data-hero-ring
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[290px] z-10 aspect-[731/818] w-[108vw] max-w-[460px] -translate-x-1/2 -translate-y-1/2 text-white sm:top-[350px] sm:w-[500px] sm:max-w-none lg:left-[50%] lg:top-[64%] lg:w-[600px] xl:w-[670px]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="100%"
                  viewBox="0 0 731 818"
                  fill="none"
                  className="block h-full w-full overflow-visible"
                >
                  <path
                    data-hero-ring-path
                    d="M542.941 42.7702C707.951 122.986 766.918 351.375 667.592 555.698C568.265 760.021 352.233 854.727 187.223 774.512C22.2122 694.296 -36.7556 465.905 62.5711 261.582C161.898 57.2593 377.93 -37.4456 542.941 42.7702Z"
                    stroke="currentColor"
                    strokeWidth="28"
                    pathLength={1000}
                    strokeDasharray={1004}
                    strokeDashoffset={0}
                  />
                </svg>
              </div>

              {/* Oval-locked badge & desktop sketch coordinate box (exact same aspect-[731/818], center, and width as the tilted oval SVG) */}
              <div className="pointer-events-none absolute left-1/2 top-[290px] z-30 aspect-[731/818] w-[108vw] max-w-[460px] -translate-x-1/2 -translate-y-1/2 sm:top-[350px] sm:w-[500px] sm:max-w-none lg:left-[50%] lg:top-[64%] lg:w-[600px] xl:w-[670px]">
                {/* Desktop Handwritten Note + Downward Curved Sketch Arrow positioned outside 95%/20G */}
                <div className="absolute -left-[12%] top-[4%] hidden lg:block xl:-left-[10%] xl:top-[5%]">
                  <HandwrittenTasteNote />
                  <SketchCurvedArrow
                    className="ml-4 mt-1"
                    imgClassName="rotate-[9deg]"
                  />
                </div>

                {/* 3 Stat Badges — outer wrapper locks dead-center on the ring's centerline; inner element receives GSAP animation */}
                {STAT_BADGES.map((badge) => (
                  <div
                    key={badge.label}
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 ${badge.posClass}`}
                  >
                    <div data-hero-badge>
                      <div
                        className={`flex h-[35vw] w-[35vw] max-h-[144px] max-w-[144px] flex-col items-center justify-center rounded-full border border-[var(--color-crimson)]/12 bg-[var(--color-blush)] text-center text-[var(--color-crimson)] transition-transform duration-300 hover:scale-106 sm:h-[154px] sm:w-[154px] sm:max-h-none sm:max-w-none lg:h-[138px] lg:w-[138px] lg:border-0 xl:h-[150px] xl:w-[150px] ${badge.floatClass}`}
                      >
                        <div className="flex items-baseline justify-center leading-none">
                          <span className="text-[44px] font-semibold tracking-[-0.03em] sm:text-[52px] lg:text-[52px] xl:text-[58px]">
                            {badge.value}
                          </span>
                          <span className="ml-0.5 text-[21px] font-semibold uppercase tracking-[-0.02em] sm:text-[25px] lg:text-[26px] xl:text-[29px]">
                            {badge.unit}
                          </span>
                        </div>
                        <span className="mt-1 text-[16px] font-normal leading-none tracking-[-0.02em] sm:text-[18px] lg:text-[18px] xl:text-[20px]">
                          {badge.label}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive 3D ddt.glb Jar — 100% dead-centered on all mobile widths (320px–430px+), offset right of badges on desktop */}
              <div className="relative z-20 mx-auto -mt-12 h-[490px] w-full max-w-[420px] sm:-mt-16 sm:h-[620px] sm:w-[490px] sm:max-w-none lg:mx-0 lg:ml-24 lg:-my-28 lg:h-[780px] lg:w-[620px] xl:ml-28 xl:-my-32 xl:h-[850px] xl:w-[670px]">
                <JarCanvas3D
                  scrollProgressRef={scrollProgressRef}
                  onLoaded={handleJarLoaded}
                  reveal={heroRevealed}
                  className="h-full w-full"
                />
              </div>

              {/* Mobile / Tablet Handwritten Note + Upward-Sweeping White Arrow directly below the 3 stat circles */}
              <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4 lg:hidden">
                <HandwrittenTasteNote />
                <SketchCurvedArrow
                  className="-mt-4"
                  imgClassName="-scale-x-100 -rotate-[105deg]"
                />
              </div>
            </div>

            {/* Right / Lower Column: Bold Condensed Display Headline + Centered Paragraph + White Underline */}
            <div className="relative z-20 mt-4 flex flex-col items-center pb-16 text-center sm:mt-6 sm:pb-24 lg:col-span-5 lg:mt-6 lg:pb-32 xl:mt-8">
              <h1 className="font-semibold uppercase tracking-[-0.03em] leading-[0.76] text-[clamp(4.8rem,22vw,6.8rem)] sm:text-[clamp(5.4rem,11vw,6.6rem)] lg:text-[clamp(5.2rem,7.2vw,7.0rem)]">
                <span className="split-line-mask">
                  <span
                    data-hero-headline-line
                    className="split-line-inner text-white"
                  >
                    MATCHA
                  </span>
                </span>
                <span className="split-line-mask">
                  <span
                    data-hero-headline-line
                    className="split-line-inner text-[var(--color-crimson)]"
                  >
                    MEETS
                  </span>
                </span>
                <span className="split-line-mask">
                  <span
                    data-hero-headline-line
                    className="split-line-inner text-[var(--color-crimson)]"
                  >
                    PROTEIN
                  </span>
                </span>
              </h1>

              <div className="relative mt-6 max-w-[300px] sm:mt-7 sm:max-w-[365px] lg:mt-8 lg:max-w-[385px]">
                <p className="text-[24px] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--color-crimson)] sm:text-[24px] lg:text-[25px]">
                  <span className="inline lg:block lg:overflow-hidden">
                    <span
                      data-hero-copy-line
                      className="inline lg:block lg:will-change-transform"
                    >
                      Our More Protein Iced Matcha Latte blends{" "}
                    </span>
                  </span>
                  <span className="inline lg:block lg:overflow-hidden">
                    <span
                      data-hero-copy-line
                      className="inline lg:block lg:will-change-transform"
                    >
                      matcha with protein and glucomannan, a{" "}
                    </span>
                  </span>
                  <span className="inline lg:block lg:overflow-hidden">
                    <span
                      data-hero-copy-line
                      className="inline lg:block lg:will-change-transform"
                    >
                      natural fiber that supports weight loss.
                    </span>
                  </span>
                </p>

                {/* Exact Reference White Hand-Drawn Underline beneath 'supports weight loss.' */}
                <div className="mt-0.5 flex justify-center pl-12 sm:pl-16 lg:-mt-1 lg:justify-end lg:pl-0 lg:pr-5">
                  <SketchWavyUnderline />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Curved Arch Marquee Ribbon — full proportional height, zero clipping on any width */}
        <CurvedMarquee
          ref={marqueeTextRef}
          className="relative z-30 -mt-6 -mb-[2px] sm:-mt-24 lg:-mt-44 xl:-mt-52"
        />
      </section>

      {/* Clean bottom blush canvas stopping right before where 'You deserve the best.' starts */}
      <div
        id="nutrition"
        aria-hidden="true"
        className="h-[22vh] min-h-[160px] w-full bg-[var(--color-blush)] sm:h-[26vh]"
      />
    </div>
  );
}
