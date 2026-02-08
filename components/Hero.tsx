"use client";

import { motion } from "framer-motion";
import { Activity, Clock, Zap, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] },
  },
};

function FloatingCard() {
  return (
    <motion.div
      className="relative w-full max-w-[280px]"
      animate={{
        y: [0, -8, 0, 5, 0],
        rotate: [0, 0.4, 0, -0.3, 0],
      }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute -inset-4 bg-brand-400/8 rounded-3xl blur-2xl" />

      <div className="relative glass rounded-2xl p-4 shadow-glow">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-500/20 flex items-center justify-center">
              <Activity className="w-3.5 h-3.5 text-brand-400" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-body">Now Playing</p>
              <p className="text-xs font-heading font-semibold text-white">
                Wall Slides
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono text-brand-400 bg-brand-400/10 px-1.5 py-0.5 rounded">
            45s
          </span>
        </div>

        <div className="h-1 bg-surface-200 rounded-full overflow-hidden mb-3">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-500 to-brand-400 rounded-full"
            animate={{ width: ["0%", "65%", "65%", "0%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="space-y-1.5">
          {[
            "Goalpost position against wall",
            "Slide arms upward slowly",
            "Return to starting position",
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7px] font-bold ${
                  i === 0
                    ? "bg-brand-500/30 text-brand-300"
                    : "bg-surface-200 text-slate-500"
                }`}
              >
                {i + 1}
              </div>
              <span
                className={`text-[10px] ${
                  i === 0 ? "text-slate-300" : "text-slate-500"
                }`}
              >
                {step}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5">
          <div className="flex items-center gap-1 text-brand-400">
            <Zap className="w-2.5 h-2.5" />
            <span className="text-[9px] font-medium">3 / 10</span>
          </div>
          <div className="flex items-center gap-0.5 text-slate-500 text-[9px]">
            <span>Next</span>
            <ChevronRight className="w-2.5 h-2.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-0">
        {/* Brand name - large, offset to the left */}
        <motion.div
          className="mb-12 lg:mb-16"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[0.95]">
            Align
            <span className="text-gradient">Motion</span>
          </h1>
          <div className="mt-3 ml-1">
            <span className="inline-flex items-center gap-2 text-[11px] font-body font-medium text-brand-400/70 uppercase tracking-[0.2em]">
              <Activity className="w-3 h-3" />
              Guided Movement Experience
            </span>
          </div>
        </motion.div>

        {/* Main content - asymmetric layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-start">
          {/* Left side - description and CTA */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.15, delayChildren: 0.4 } },
            }}
          >
            <motion.p
              variants={fadeUp}
              className="text-base sm:text-lg text-slate-400 font-body max-w-md leading-relaxed"
            >
              Recovery-focused exercises with video guidance, step-by-step
              instructions, and breathing cues. Built so you can move at your own
              pace.
            </motion.p>

            <motion.div variants={fadeUp}>
              <Link
                href="/explore"
                className="inline-flex items-center gap-2.5 text-sm font-body font-medium text-white bg-brand-500 hover:bg-brand-600 px-5 py-2.5 rounded-lg transition-colors"
              >
                Start Exploring
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>

            {/* Stats - compact row */}
            <motion.div
              variants={fadeUp}
              className="flex gap-6 pt-4 border-t border-white/[0.05]"
            >
              {[
                { icon: Activity, label: "Exercises", value: "10" },
                { icon: Clock, label: "Avg Duration", value: "~35s" },
                { icon: Zap, label: "Categories", value: "3" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <p className="text-lg font-heading font-bold text-white">
                    {value}
                  </p>
                  <p className="text-[10px] text-slate-500 font-body mt-0.5">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Spacer column */}
          <div className="hidden lg:block lg:col-span-2" />

          {/* Right side - floating card, pushed up for overlap feel */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-start lg:-mt-8"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.9,
              delay: 0.6,
              ease: [0.25, 0.4, 0.25, 1],
            }}
          >
            <FloatingCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
