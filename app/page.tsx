"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, Play } from "lucide-react";
import Link from "next/link";
import AnimatedBackground from "@/components/AnimatedBackground";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { exercises, categories } from "@/data/exercises";

export default function HomePage() {
  return (
    <>
      <AnimatedBackground />

      <Hero />

      {/* What's Inside - more editorial layout */}
      <motion.section
        className="relative py-20 sm:py-28"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Section heading - left aligned, wide */}
          <div className="max-w-lg mb-12">
            <p className="text-[11px] font-body font-medium text-brand-400/70 uppercase tracking-[0.15em] mb-3">
              What&apos;s Inside
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-snug">
              Built for Guided Recovery
            </h2>
            <p className="text-sm text-slate-400 font-body leading-relaxed mt-3">
              Every exercise includes clear setup instructions, step-by-step
              guidance, breathing cues, and safety notes.
            </p>
          </div>

          {/* Category cards - staggered, not perfectly equal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat, i) => {
              const catExercises = exercises.filter((e) => e.category === cat);
              return (
                <motion.div
                  key={cat}
                  className={`glass rounded-xl p-5 hover:shadow-glow transition-shadow duration-300 ${
                    i === 0 ? "sm:mt-0" : i === 1 ? "sm:mt-6 lg:mt-4" : "sm:mt-0 lg:mt-8"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                >
                  <div className="flex items-baseline justify-between mb-3">
                    <p className="text-[10px] font-body font-medium text-brand-400 uppercase tracking-wider">
                      {cat}
                    </p>
                    <span className="text-xs text-slate-600 font-mono">
                      {catExercises.length} exercises
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {catExercises.map((ex) => (
                      <div
                        key={ex.id}
                        className="flex items-center justify-between py-1"
                      >
                        <span className="text-xs text-slate-300 font-body">
                          {ex.name}
                        </span>
                        <span className="text-[10px] text-slate-600 font-mono ml-3">
                          {ex.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Link to explore */}
          <motion.div
            className="mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-sm font-body font-medium text-slate-400 hover:text-brand-400 transition-colors"
            >
              <Compass className="w-4 h-4" />
              Explore all exercises
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* How It Works - varied layout */}
      <motion.section
        className="relative py-16 sm:py-24"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Left - section title */}
            <div className="lg:col-span-4">
              <p className="text-[11px] font-body font-medium text-brand-400/70 uppercase tracking-[0.15em] mb-3">
                How It Works
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-snug">
                Three steps to better movement
              </h2>
              <p className="text-sm text-slate-500 font-body mt-3 leading-relaxed">
                Browse, build, and follow along at your own pace.
              </p>

              <Link
                href="/routine"
                className="inline-flex items-center gap-2 text-sm font-body font-medium text-brand-400 hover:text-brand-300 transition-colors mt-6"
              >
                <Play className="w-3.5 h-3.5" />
                Go to Routine
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Right - steps, stacked */}
            <div className="lg:col-span-7 lg:col-start-6 space-y-3">
              {[
                {
                  step: "01",
                  title: "Explore Exercises",
                  desc: "Browse the full library with video demos and detailed instructions for each movement.",
                },
                {
                  step: "02",
                  title: "Build Your Routine",
                  desc: "Pick exercises and arrange them into a custom routine. Or load the demo to get started instantly.",
                },
                {
                  step: "03",
                  title: "Follow Along",
                  desc: "Play your routine with auto-advancing exercises, countdown timers, and on-screen guidance.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  className="glass rounded-xl p-5 relative overflow-hidden group hover:shadow-glow transition-shadow duration-300"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <div className="flex gap-4 items-start">
                    <span className="text-xs font-mono text-brand-400/60 mt-0.5 shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-400 font-body leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <Footer />
    </>
  );
}
