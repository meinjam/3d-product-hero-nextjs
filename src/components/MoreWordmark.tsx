"use client";

import React, { forwardRef, useId } from "react";

interface MoreWordmarkProps {
  className?: string;
  strokeAttr?: string;
}

export const MoreWordmark = forwardRef<HTMLDivElement, MoreWordmarkProps>(
  function MoreWordmark({ className = "", strokeAttr = "hero" }, ref) {
    const uid = useId().replace(/:/g, "");
    const frameClipId = `more_frame_${uid}`;
    const mClipId = `more_m_${uid}`;
    const loaderStrokeProps =
      strokeAttr === "loader"
        ? { pathLength: 1000, strokeDasharray: 1004, strokeDashoffset: 1004 }
        : {};

    return (
      <div
        ref={ref}
        data-hero-wordmark={strokeAttr}
        className={`mx-auto w-[88%] max-w-[350px] sm:max-w-[600px] lg:max-w-[780px] xl:max-w-[880px] select-none ${className}`}
        aria-label="More"
        role="img"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 2000 700"
          preserveAspectRatio="xMidYMid meet"
          className="block h-auto w-full text-[var(--color-crimson)]"
        >
          <defs>
            <clipPath id={frameClipId}>
              <rect width="2000" height="700" x="0" y="0" />
            </clipPath>
            <clipPath id={mClipId}>
              <path
                fill="#ffffff"
                clipRule="nonzero"
                d=" M-112,-350 C-112,-350 -1040,-350 -1040,-350 C-1040,-350 -1040,322 -1040,322 C-1040,322 -112,322 -112,322 C-112,322 -112,-350 -112,-350"
                fillOpacity="1"
              />
            </clipPath>
          </defs>
          <g clipPath={`url(#${frameClipId})`}>
            {/* Letter M */}
            <g clipPath={`url(#${mClipId})`} transform="matrix(1,0,0,1,1000,350)">
              <g transform="matrix(1,0,0,1,0,0)">
                <path
                  data-wordmark-stroke={strokeAttr}
                  {...loaderStrokeProps}
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                  fill="none"
                  fillOpacity="0"
                  strokeMiterlimit="4"
                  stroke="currentColor"
                  strokeOpacity="1"
                  strokeWidth="100"
                  d=" M-903,341.5 C-903,253 -851.4719848632812,72.16500091552734 -805.2109985351562,-16.319000244140625 C-728,-164 -649,-276.5 -550,-276.5 C-342,-276.5 -387,262 -568,262 C-765.5,262 -584,-147 -316,-147 C-207.74600219726562,-147 -187.83700561523438,-37.01499938964844 -210.83799743652344,77.36399841308594 C-228.73800659179688,166.3780059814453 -287,317 -303.5,365.5"
                />
              </g>
            </g>

            {/* Letter o */}
            <g transform="matrix(1,0,0,1,1000,350)">
              <g transform="matrix(1,0,0,1,-13,0)">
                <path
                  data-wordmark-stroke={strokeAttr}
                  {...loaderStrokeProps}
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                  fill="none"
                  fillOpacity="0"
                  strokeMiterlimit="4"
                  stroke="currentColor"
                  strokeOpacity="1"
                  strokeWidth="100"
                  d=" M-67.1259994506836,105.25399780273438 C-64.91699981689453,164.67799377441406 -34.02199935913086,265.5 98,265.5 C227,265.5 252.5,144 252.5,110 C252.5,76.0009994506836 243.5,-57.5 89.25,-57.5 C-42,-57.5 -68.5,55.500999450683594 -66.81600189208984,112.88700103759766"
                />
              </g>
            </g>

            {/* Letter r stem */}
            <g transform="matrix(1,0,0,1,1000,350)">
              <g transform="matrix(1,0,0,1,0,0)">
                <path
                  data-wordmark-stroke={strokeAttr}
                  {...loaderStrokeProps}
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                  fill="none"
                  fillOpacity="0"
                  strokeMiterlimit="4"
                  stroke="currentColor"
                  strokeOpacity="1"
                  strokeWidth="100"
                  d=" M364.5,304 C364.5,304 364.5,-97 364.5,-97"
                />
              </g>
            </g>

            {/* Letter r shoulder */}
            <g transform="matrix(1,0,0,1,1000,350)">
              <g transform="matrix(1,0,0,1,0,0)">
                <path
                  data-wordmark-stroke={strokeAttr}
                  {...loaderStrokeProps}
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                  fill="none"
                  fillOpacity="0"
                  strokeMiterlimit="4"
                  stroke="currentColor"
                  strokeOpacity="1"
                  strokeWidth="100"
                  d=" M367.3290100097656,40.87799835205078 C396.5,-22 460.4150085449219,-55.5 545.75,-21.128000259399414"
                />
              </g>
            </g>

            {/* Letter e crossbar */}
            <g transform="matrix(1,0,0,1,1000,344.5)">
              <g transform="matrix(1,0,0,1,0,0)">
                <path
                  data-wordmark-stroke={strokeAttr}
                  {...loaderStrokeProps}
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                  fill="none"
                  fillOpacity="0"
                  strokeMiterlimit="4"
                  stroke="currentColor"
                  strokeOpacity="1"
                  strokeWidth="75"
                  d=" M558.9949951171875,110 C669.1610107421875,110 950.5,110 950.5,110"
                />
              </g>
            </g>

            {/* Letter e outer loop */}
            <g transform="matrix(1,0,0,1,1000,350)">
              <g transform="matrix(1,0,0,1,0,0)">
                <path
                  data-wordmark-stroke={strokeAttr}
                  {...loaderStrokeProps}
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                  fill="none"
                  fillOpacity="0"
                  strokeMiterlimit="4"
                  stroke="currentColor"
                  strokeOpacity="1"
                  strokeWidth="96"
                  d=" M902,142 C902,116.19499969482422 908.25,77.5 898.3380126953125,39.19200134277344 C886.010986328125,-8.449999809265137 846.5,-61 749.5,-61 C627,-61 601,50 601,102 C601,151.5 632.25,268 772,268 C831,268 878.5910034179688,235.3040008544922 903.5,219"
                />
              </g>
            </g>
          </g>
        </svg>
      </div>
    );
  }
);
