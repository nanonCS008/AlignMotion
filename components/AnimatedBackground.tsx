"use client";

import { motion } from "framer-motion";

/*
  Layered dynamic background:
  1. Breathing gradient blobs — large blurred shapes that pulse in opacity & scale
  2. Pulse rings — expanding circles that radiate outward on a loop
  3. Slow-drifting accent lines
  4. Noise texture for grain
*/

const blobs = [
  {
    size: 650,
    x: "-5%",
    y: "-10%",
    color: "rgba(6, 182, 212, 0.09)",
    pulse: { scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] },
    duration: 8,
    delay: 0,
  },
  {
    size: 500,
    x: "55%",
    y: "5%",
    color: "rgba(56, 189, 248, 0.07)",
    pulse: { scale: [1, 1.2, 0.95, 1], opacity: [0.5, 0.9, 0.5] },
    duration: 10,
    delay: 2,
  },
  {
    size: 420,
    x: "25%",
    y: "-20%",
    color: "rgba(59, 130, 246, 0.06)",
    pulse: { scale: [1, 1.1, 1.05, 1], opacity: [0.7, 1, 0.4, 0.7] },
    duration: 12,
    delay: 4,
  },
  {
    size: 350,
    x: "75%",
    y: "35%",
    color: "rgba(14, 165, 233, 0.05)",
    pulse: { scale: [0.95, 1.2, 1], opacity: [0.4, 0.8, 0.4] },
    duration: 9,
    delay: 1,
  },
  {
    size: 280,
    x: "40%",
    y: "50%",
    color: "rgba(6, 182, 212, 0.04)",
    pulse: { scale: [1, 1.25, 0.95, 1], opacity: [0.3, 0.7, 0.3] },
    duration: 14,
    delay: 6,
  },
];

const pulseRings = [
  { delay: 0, duration: 6, x: "20%", y: "30%" },
  { delay: 3, duration: 7, x: "65%", y: "15%" },
  { delay: 5, duration: 8, x: "45%", y: "60%" },
];

export default function AnimatedBackground() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none select-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* ── Breathing gradient blobs ── */}
      {blobs.map((blob, i) => (
        <motion.div
          key={`blob-${i}`}
          className="absolute rounded-full will-change-transform"
          style={{
            width: blob.size,
            height: blob.size,
            left: blob.x,
            top: blob.y,
            background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
            filter: "blur(60px)",
          }}
          animate={{
            scale: blob.pulse.scale,
            opacity: blob.pulse.opacity,
            x: [0, 15 * (i % 2 === 0 ? 1 : -1), -10 * (i % 3 === 0 ? 1 : -1), 0],
            y: [0, -12 * (i % 2 === 0 ? -1 : 1), 8 * (i % 3 === 0 ? 1 : -1), 0],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: blob.delay,
          }}
        />
      ))}

      {/* ── Pulse rings — expanding circles that fade out ── */}
      {pulseRings.map((ring, i) => (
        <div
          key={`ring-${i}`}
          className="absolute"
          style={{ left: ring.x, top: ring.y, transform: "translate(-50%, -50%)" }}
        >
          <motion.div
            className="rounded-full border will-change-transform"
            style={{
              width: 40,
              height: 40,
              borderColor: "rgba(34, 211, 238, 0.15)",
            }}
            animate={{
              scale: [1, 18],
              opacity: [0.4, 0],
              borderWidth: ["1.5px", "0.5px"],
            }}
            transition={{
              duration: ring.duration,
              repeat: Infinity,
              ease: "easeOut",
              delay: ring.delay,
            }}
          />
        </div>
      ))}

      {/* ── Slow drifting accent streaks ── */}
      <motion.div
        className="absolute w-[500px] h-[1px] will-change-transform"
        style={{
          top: "28%",
          left: "10%",
          background:
            "linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.08), transparent)",
          transformOrigin: "left center",
        }}
        animate={{
          scaleX: [0, 1, 0.6, 0],
          opacity: [0, 0.6, 0.3, 0],
          x: [0, 80, 160, 240],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute w-[400px] h-[1px] will-change-transform"
        style={{
          top: "62%",
          right: "5%",
          background:
            "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.06), transparent)",
          transformOrigin: "right center",
        }}
        animate={{
          scaleX: [0, 0.8, 1, 0],
          opacity: [0, 0.4, 0.5, 0],
          x: [0, -60, -120, -200],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />

      {/* ── Floating micro-dots ── */}
      {[
        { x: "15%", y: "20%", dur: 16, size: 3 },
        { x: "70%", y: "40%", dur: 20, size: 2 },
        { x: "45%", y: "70%", dur: 18, size: 2.5 },
        { x: "85%", y: "25%", dur: 22, size: 2 },
        { x: "30%", y: "55%", dur: 15, size: 3 },
      ].map((dot, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute rounded-full will-change-transform"
          style={{
            width: dot.size,
            height: dot.size,
            left: dot.x,
            top: dot.y,
            background: "rgba(34, 211, 238, 0.25)",
          }}
          animate={{
            y: [0, -30, 10, -15, 0],
            x: [0, 15, -10, 20, 0],
            opacity: [0.15, 0.5, 0.2, 0.45, 0.15],
          }}
          transition={{
            duration: dot.dur,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 1.5,
          }}
        />
      ))}

      {/* ── Noise texture overlay ── */}
      <div
        className="absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* ── Fade-out gradient at bottom ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent via-60% to-base" />
    </div>
  );
}
