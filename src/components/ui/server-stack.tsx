"use client";

import { useState } from "react";
import { layers } from "@/data/stack";

function Cube({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <path d="M-15 0v17l15 8 15-8V0" fill="var(--color-accent)" />
      <path
        d="M-15 0l15 8 15-8-15-8z"
        fill="color-mix(in srgb, var(--color-accent) 62%, white)"
      />
      <path d="M0 8v17" />
    </g>
  );
}

function Connections() {
  return (
    <svg viewBox="0 0 560 544" aria-hidden="true" className="w-full stroke-ink">
      <defs>
        <pattern id="grid" width="88" height="44" patternUnits="userSpaceOnUse">
          <path
            d="M0 0 88 44M0 44 88 0"
            stroke="var(--color-line)"
            strokeWidth=".8"
          />
        </pattern>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 5 5 0" strokeWidth="1.1" />
        </pattern>
      </defs>
      <rect
        width="560"
        height="544"
        fill="url(#grid)"
        stroke="none"
        className="mask-radial-from-50% mask-radial-to-72%"
      />
      <path
        d="M98 435 280 344 462 435 280 526Z"
        fill="url(#hatch)"
        stroke="none"
      />
      <g fill="none" strokeWidth="1.6">
        <path
          d="M48 156v63l88 44M48 351l94-47M422 191l88-44V98M432 326l85-43v-59"
          strokeDasharray="5 5"
        />
        <path d="M148 400l-74 37M404 421l64 32 48-24" />
        <path d="M112 72h12m-6-6v12M479 208h12m-6-6v12M169 495h12m-6-6v12" />
        <g fill="var(--color-paper)">
          <circle cx="74" cy="437" r="5" />
          <circle cx="517" cy="224" r="5" />
          <circle cx="48" cy="351" r="5" />
        </g>
      </g>
      <Cube x={48} y={139} />
      <Cube x={510} y={82} />
      <Cube x={516} y={417} />
    </svg>
  );
}

function Block({ label, active }: { label: string; active: boolean }) {
  return (
    <svg
      viewBox="-180 0 360 240"
      aria-hidden="true"
      className="w-full stroke-ink"
      strokeWidth="1.7"
      strokeLinejoin="round"
    >
      <path
        fill={active ? "var(--color-accent)" : "var(--stack-front)"}
        d="M-176 89v51q0 6 8 10l160 80q8 4 16 0l160-80q8-4 8-10V89Z"
      />
      <path
        fill={active ? "black" : "var(--stack-side)"}
        fillOpacity={active ? ".09" : "1"}
        d="M0 178v54q4 0 8-2l160-80q8-4 8-10V89Z"
      />
      <path
        fill={
          active
            ? "color-mix(in srgb, var(--color-accent) 70%, white)"
            : "var(--stack-top)"
        }
        d="M-8 3q8-4 16 0l160 80q16 8 0 16L8 179q-8 4-16 0l-160-80q-16-8 0-16Z"
      />
      <g transform="matrix(1 .5 0 1 -159 125)">
        <text
          y="10"
          fontSize="25"
          fontWeight="650"
          className="fill-ink stroke-none"
        >
          {label}
        </text>
        <circle
          cx="135"
          cy="2"
          r="5"
          fill={active ? "currentColor" : "white"}
        />
        <rect
          x="-8"
          y="-17"
          width="158"
          height="39"
          rx="5"
          fill="none"
          strokeDasharray="5 3"
          className="hidden group-focus-visible:block"
        />
      </g>
      <g transform="matrix(1 -.5 0 1 18 198)" strokeLinecap="round">
        {Array.from({ length: 21 }, (_, index) => (
          <path key={index} d={`M${index * 4.8} -10v20`} strokeWidth="3.3" />
        ))}
        <rect
          x="115"
          y="-8"
          width="21"
          height="16"
          rx="2"
          fill="currentColor"
        />
        <path d="M120 2h11" stroke="white" />
      </g>
      {label === layers[0] && (
        <path
          d="M-35 -18 -16 1 -35 20M-5 20h35"
          transform="matrix(1 .5 -1 .5 0 91)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
      )}
    </svg>
  );
}

export function ServerStack() {
  const [active, setActive] = useState<(typeof layers)[number]>("Services");

  return (
    <div
      role="group"
      aria-label="Backend layers"
      dir="ltr"
      className="relative isolate mx-auto w-full max-w-[30rem] md:max-w-none"
    >
      <Connections />
      {layers.map((layer, index) => (
        <button
          key={layer}
          type="button"
          aria-label={layer}
          aria-pressed={layer === active}
          onClick={() => setActive(layer)}
          className="group stack-layer"
          style={{
            top: `${((20 + index * 87) / 544) * 100}%`,
            zIndex: layers.length - index,
          }}
        >
          <Block label={layer} active={layer === active} />
        </button>
      ))}
    </div>
  );
}
