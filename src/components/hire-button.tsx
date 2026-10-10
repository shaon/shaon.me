"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/lib/site";

// The single accent color.
const SPARKLE_COLOR = "#FFC700";

type Sparkle = {
  id: string;
  createdAt: number;
  size: number;
  style: CSSProperties;
};

function random(min: number, max: number) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Sparkles appear at a random point along one of the button's four edges.
function createSparkle(): Sparkle {
  const size = random(10, 20);
  const half = `${-size / 2}px`;
  const offset = `${random(-4, 4)}px`;
  const along = `${random(-10, 110)}%`;
  const edges: CSSProperties[] = [
    { top: offset, left: along, marginTop: half, marginLeft: half },
    { top: along, right: offset, marginTop: half, marginRight: half },
    { bottom: offset, left: along, marginBottom: half, marginLeft: half },
    { top: along, left: offset, marginTop: half, marginLeft: half },
  ];
  return {
    id: String(random(10000, 99999)),
    createdAt: Date.now(),
    size,
    style: edges[random(0, 4)],
  };
}

export function HireButton() {
  const [hovering, setHovering] = useState(false);
  const [fading, setFading] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const timeout = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    if (!hovering) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tick = () => {
      timeout.current = setTimeout(() => {
        const now = Date.now();
        setSparkles((current) => [...current.filter((s) => now - s.createdAt < 1500), createSparkle()]);
        tick();
      }, random(150, 450));
    };
    tick();

    return () => {
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, [hovering]);

  useEffect(() => {
    if (!fading) return;
    const id = setTimeout(() => {
      setFading(false);
      setSparkles([]);
    }, 500);
    return () => clearTimeout(id);
  }, [fading]);

  return (
    <span
      className="not-prose relative inline-block"
      onMouseEnter={() => {
        setHovering(true);
        setFading(false);
      }}
      onMouseLeave={() => {
        setHovering(false);
        setFading(true);
      }}
    >
      <span className={`transition-opacity duration-500 ${fading ? "opacity-0" : "opacity-100"}`}>
        {sparkles.map((sparkle) => (
          <span
            key={sparkle.id}
            className="pointer-events-none absolute z-10 block animate-[sparkle-come-in-out_1500ms_forwards]"
            style={sparkle.style}
            aria-hidden="true"
          >
            <svg
              className="block animate-[sparkle-spin_2500ms_linear]"
              width={sparkle.size}
              height={sparkle.size}
              viewBox="0 0 160 160"
              fill="none"
            >
              <path
                d="M80 0C80 0 84.2846 41.2925 101.496 58.504C118.707 75.7154 160 80 160 80C160 80 118.707 84.2846 101.496 101.496C84.2846 118.707 80 160 80 160C80 160 75.7154 118.707 58.504 101.496C41.2925 84.2846 0 80 0 80C0 80 41.2925 75.7154 58.504 58.504C75.7154 41.2925 80 0 80 0Z"
                fill={SPARKLE_COLOR}
              />
            </svg>
          </span>
        ))}
      </span>
      <a
        href={`mailto:${site.email}`}
        className="relative z-1 inline-flex items-center rounded-md bg-stone-800 px-4 py-2 text-base font-medium text-white no-underline hover:bg-stone-700"
      >
        Let&apos;s talk
      </a>
    </span>
  );
}
