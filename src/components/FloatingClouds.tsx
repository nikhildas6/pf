"use client";

import React from "react";

const stars = [
  { top: "12%", left: "22%", size: 14, delay: "0s" },
  { top: "28%", left: "85%", size: 16, delay: "1.5s" },
  { top: "38%", left: "15%", size: 12, delay: "0.8s" },
  { top: "52%", left: "92%", size: 15, delay: "2.2s" },
  { top: "62%", left: "18%", size: 14, delay: "1.1s" },
  { top: "78%", left: "80%", size: 16, delay: "0.4s" },
  { top: "90%", left: "35%", size: 13, delay: "1.8s" },
];

export default function FloatingClouds() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Soft pastel background ambient blobs (plain gradients, no blur filter for smooth scrolling) */}
      <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(217,238,255,0.6)_0%,rgba(234,228,255,0.25)_45%,transparent_70%)]" />
      <div className="absolute top-[30%] -right-[15%] w-[55vw] h-[55vw] rounded-full bg-[radial-gradient(circle,rgba(168,216,240,0.4)_0%,rgba(217,238,255,0.25)_45%,transparent_70%)]" />
      <div className="absolute top-[65%] -left-[10%] w-[45vw] h-[45vw] rounded-full bg-[radial-gradient(circle,rgba(234,228,255,0.5)_0%,rgba(217,238,255,0.2)_45%,transparent_70%)]" />
      <div className="absolute -bottom-[10%] right-[10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(168,216,240,0.5)_0%,rgba(234,246,255,0.25)_45%,transparent_70%)]" />

      {/* Floating Cloud 1 - Top Left */}
      <div
        className="absolute top-[8%] left-[4%] opacity-60 animate-float-slow will-change-transform"
        style={{ animationDelay: "0s" }}
      >
        <CloudShape width={140} height={70} color="#FFFFFF" opacity={0.85} />
      </div>

      {/* Floating Cloud 2 - Top Right */}
      <div
        className="absolute top-[18%] right-[8%] opacity-70 animate-float-delayed will-change-transform"
        style={{ animationDelay: "1s" }}
      >
        <CloudShape width={210} height={95} color="#FFFFFF" opacity={0.9} />
      </div>

      {/* Floating Cloud 3 - Mid Left */}
      <div
        className="absolute top-[45%] left-[2%] opacity-50 animate-float-slow will-change-transform"
        style={{ animationDelay: "3s", animationDuration: "18s" }}
      >
        <CloudShape width={180} height={80} color="#FFFFFF" opacity={0.75} />
      </div>

      {/* Floating Cloud 4 - Mid Right */}
      <div
        className="absolute top-[68%] right-[4%] opacity-65 animate-float-delayed will-change-transform"
        style={{ animationDelay: "2s", animationDuration: "14s" }}
      >
        <CloudShape width={240} height={105} color="#FFFFFF" opacity={0.88} />
      </div>

      {/* Floating Cloud 5 - Bottom Left */}
      <div
        className="absolute top-[88%] left-[6%] opacity-60 animate-float-slow will-change-transform"
        style={{ animationDelay: "0.5s", animationDuration: "15s" }}
      >
        <CloudShape width={160} height={75} color="#FFFFFF" opacity={0.85} />
      </div>

      {/* Tiny Sparkling Stars scattered across */}
      {stars.map((star, idx) => (
        <div
          key={idx}
          className="absolute text-[#A8D8F0] animate-twinkle will-change-transform"
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
          }}
        >
          <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill="#A8D8F0">
            <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
          </svg>
        </div>
      ))}
    </div>
  );
}

function CloudShape({
  width = 160,
  height = 80,
  color = "#FFFFFF",
  opacity = 0.8,
}: {
  width: number;
  height: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 160 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <path
        d="M35 70C21.1929 70 10 58.8071 10 45C10 32.1287 19.7188 21.5283 32.2289 20.1555C36.6347 8.52838 48.0642 0 61.5 0C77.0605 0 89.9216 11.2335 92.5448 25.8679C95.5397 24.6622 98.8147 24 102.25 24C116.609 24 128.25 35.6406 128.25 50C128.25 50.8407 128.21 51.6719 128.131 52.4916C138.647 53.6495 147 62.4849 147 70H35Z"
        fill={color}
      />
    </svg>
  );
}
