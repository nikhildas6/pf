"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only enable custom cursor if fine pointer (mouse) is detected
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const target = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let isPointer = false;
    let rafId = 0;

    const applyRingSize = () => {
      const size = isPointer ? 44 : 28;
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;
    };
    applyRingSize();

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      dot.style.transform = `translate3d(${e.clientX - 5}px, ${e.clientY - 5}px, 0)`;

      // Check if hovering interactive element
      const el = e.target as HTMLElement | null;
      const nextPointer = Boolean(
        el &&
          (el.tagName === "BUTTON" ||
            el.tagName === "A" ||
            el.closest("button") ||
            el.closest("a") ||
            el.classList.contains("interactive-cursor"))
      );
      if (nextPointer !== isPointer) {
        isPointer = nextPointer;
        applyRingSize();
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const updateTrail = () => {
      trail.x += (target.x - trail.x) * 0.22;
      trail.y += (target.y - trail.y) * 0.22;
      const half = (isPointer ? 44 : 28) / 2;
      ring.style.transform = `translate3d(${trail.x - half}px, ${trail.y - half}px, 0)`;
      rafId = requestAnimationFrame(updateTrail);
    };
    rafId = requestAnimationFrame(updateTrail);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 hidden md:block">
      {/* Outer soft pastel ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full border-2 border-[#A8D8F0]/70 bg-[#D9EEFF]/20 pointer-events-none will-change-transform"
        style={{
          width: 28,
          height: 28,
          transition: "width 0.2s ease, height 0.2s ease",
        }}
      />
      {/* Inner sparkle dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#326789] pointer-events-none will-change-transform"
      />
    </div>
  );
}
