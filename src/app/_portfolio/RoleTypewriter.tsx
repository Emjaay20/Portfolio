"use client";

import { useEffect, useState } from "react";
import s from "./portfolio.module.css";

const ROLES = [
  "Systems Engineer.",
  "Software Engineer.",
  "Computer Engineer.",
  "Software Architect.",
] as const;

export default function RoleTypewriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState<number>(ROLES[0].length);
  const [phase, setPhase] = useState<"holding" | "deleting" | "typing">("holding");
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Start with a complete, static role until the browser preference is known.
    const start = requestAnimationFrame(() => setPaused(motion.matches));
    const onChange = () => setPaused(motion.matches);
    motion.addEventListener("change", onChange);
    return () => {
      cancelAnimationFrame(start);
      motion.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const current = ROLES[roleIndex];

    if (phase === "holding") {
      const id = window.setTimeout(() => setPhase("deleting"), 2200);
      return () => window.clearTimeout(id);
    }

    if (phase === "deleting") {
      if (charCount > 0) {
        const id = window.setTimeout(() => setCharCount((n) => n - 1), 36);
        return () => window.clearTimeout(id);
      }
      const id = window.setTimeout(() => {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setPhase("typing");
      }, 240);
      return () => window.clearTimeout(id);
    }

    if (charCount < current.length) {
      const id = window.setTimeout(() => setCharCount((n) => n + 1), 56);
      return () => window.clearTimeout(id);
    }

    const id = window.setTimeout(() => setPhase("holding"), 120);
    return () => window.clearTimeout(id);
  }, [paused, phase, charCount, roleIndex]);

  const current = ROLES[roleIndex];
  const visibleText = paused ? current : current.slice(0, charCount);
  const isIdle = phase === "holding" && !paused;

  function togglePause() {
    setCharCount(current.length);
    setPhase("holding");
    setPaused(!paused);
  }

  return (
    <span className={s.roleRow}>
      <span className="sr-only">{ROLES.join(" ")}</span>
      <span className={s.roleTyped} aria-hidden="true">
        {ROLES.map((role) => <span key={role}>{role}</span>)}
        <span>
          {visibleText}
          {!paused && <span className={s.caret} data-blink={isIdle} />}
        </span>
      </span>
      <button
        type="button"
        className={s.roleToggle}
        onClick={togglePause}
        aria-label={paused ? "Play role animation" : "Pause role animation"}
        title={paused ? "Play animation" : "Pause animation"}
      >
        {paused ? (
          <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d="M2.5 1.5 10.5 6 2.5 10.5Z" />
          </svg>
        ) : (
          <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d="M2.5 1.8h2.6v8.4H2.5ZM6.9 1.8h2.6v8.4H6.9Z" />
          </svg>
        )}
      </button>
    </span>
  );
}
