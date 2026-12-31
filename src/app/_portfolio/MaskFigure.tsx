"use client";

import { useState } from "react";
import c from "./notes.module.css";

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 164)`}>
      <circle r="36" fill="#242526" stroke="#151517" strokeWidth="2" />
      <circle r="32" fill="none" stroke="#545352" />
      <circle r="24" fill="#3a3937" stroke="#e9e5db" strokeWidth="2" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <path d="M-3 -6 -5 -22 -1 -23 3 -7" fill="#c0beb6" />
          <path d="M0 -7 -2 -22" stroke="#f5f3ed" />
          <path d="M-2 -36H2" stroke="#61605e" strokeWidth="1.6" />
        </g>
      ))}
      <circle r="8" fill="#d6d4cd" stroke="#171716" />
      <circle r="4.5" fill="#373733" />
    </g>
  );
}

export function MaskFigure() {
  const [target, showTarget] = useState(false);
  return (
    <figure className={c.figure}>
      <svg
        viewBox="0 0 560 220"
        fill="none"
        role="img"
        aria-label={
          target
            ? "Illustration of the intended mask covering the roof, pillars and body in navy blue."
            : "Illustration of a prediction missing the SUV roof and window pillars. Only the lower body is navy blue."
        }
      >
        <defs>
          <linearGradient id="ys-paint" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#3d4981" />
            <stop offset=".26" stopColor="#0b144a" />
            <stop offset="1" stopColor="#060c32" />
          </linearGradient>
          <linearGradient id="ys-window" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#9caab5" />
            <stop offset="1" stopColor="#495762" />
          </linearGradient>
        </defs>
        <path
          d="M24 201H536 M134 188v24m278-24v24"
          stroke="currentColor"
          opacity=".42"
          strokeDasharray="3 3"
        />
        <ellipse cx="276" cy="198" rx="222" ry="5" fill="#171713" opacity=".12" />
        <g stroke="#162333" strokeLinejoin="round" strokeWidth="1.5">
          <path
            d="M69 118 87 69 80 61 100 57 275 54Q313 54 330 66L389 104Z"
            fill={target ? "#0b144a" : "#e1e6eb"}
          />
          <path
            d="M94 104 106 69 162 67 158 103Z M172 67 236 66 236 103 170 103Z M250 66 293 66Q308 66 322 74L366 103H249Z"
            fill="url(#ys-window)"
          />
          <path
            d="M122 70 146 69 113 102H100ZM209 68H230L195 102H175ZM301 68l14 4-30 30h-19Z"
            fill="white"
            opacity=".14"
            stroke="none"
          />
          <path d="M110 55v-4l46-1 123-1 16 4M90 85h-9l-8 16" />
          <path
            d="M68 103H387L459 111Q483 114 489 124L495 147 501 151 499 173 454 180H88L56 172 52 148 59 143 61 116Z"
            fill="url(#ys-paint)"
          />
          <path
            d="M55 149 99 147 156 139 369 139 432 135 492 139 M73 109 428 111"
            stroke="#081d32"
            opacity=".65"
          />
          <path d="m194 114 184 1 25 6-211 2Z" stroke="none" fill="#98b1c6" opacity=".42" />
          <path
            d="M161 104 164 118 186 158H361L373 129 368 104 M246 104 247 158"
            strokeWidth="1.15"
            stroke="#0d2036"
          />
          <path
            d="M53 150 88 148V166H55ZM457 147H496L501 153V164H452Z M65 169H482L474 181H74Z"
            fill="#3b3a37"
          />
          <path
            d="M88 178V156Q90 120 134 120T180 156V178Z M366 178V156Q368 120 412 120T458 156V178Z"
            fill="#373633"
          />
          <path
            d="M96 170A39 39 0 1 1 173 170M374 170A39 39 0 1 1 451 170"
            stroke="#100f0e"
            strokeWidth="5"
          />
          <path d="M64 112H106L95 122 61 124Z" fill="#52524e" />
          <path d="M448 119 484 120 490 131H466Z" fill="#f1efe7" />
          <path d="M174 115h17m71 0h17M473 155h17M62 156h12" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M350 106 336 99V92H354L358 100Z" fill="#424340" />
          <path d="M189 166H355" stroke="#d9d8d0" strokeWidth="2" />
        </g>
        <Wheel x={134} />
        <Wheel x={412} />
        <g stroke="currentColor">
          <path d="M210 59V25H305" />
          <circle cx="210" cy="59" r="3" fill="currentColor" />
        </g>
        <text x="315" y="30" fontFamily="var(--mono)" fontSize="15" fill="currentColor">
          {target ? "Roof included" : "Missed roof"}
        </text>
      </svg>
      <figcaption>
        <span>Mask illustration</span>
        <div role="group" aria-label="Compare paint masks">
          <button aria-pressed={!target} onClick={() => showTarget(false)}>
            Prediction
          </button>
          <button aria-pressed={target} onClick={() => showTarget(true)}>
            Target
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
