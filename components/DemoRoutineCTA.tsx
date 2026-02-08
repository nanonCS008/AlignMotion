"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Check,
  Sparkles,
  X,
  RotateCcw,
  ChevronDown,
} from "lucide-react";
import { getDemoRoutine, Exercise } from "@/data/exercises";
import { useApp } from "@/context/AppContext";

type DemoStage = "idle" | "loading" | "ready" | "playing";

export default function DemoRoutineCTA() {
  const [stage, setStage] = useState<DemoStage>("idle");
  const [loadedCount, setLoadedCount] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { setRoutine } = useApp();
  const demoExercises = getDemoRoutine();

  const handleLoadDemo = useCallback(() => {
    setStage("loading");
    setLoadedCount(0);

    let count = 0;
    const interval = setInterval(() => {
      count++;
      setLoadedCount(count);
      if (count >= demoExercises.length) {
        clearInterval(interval);
        setRoutine(demoExercises);
        setTimeout(() => setStage("ready"), 300);
      }
    }, 120);
  }, [demoExercises, setRoutine]);

  const handleConfirm = useCallback(() => {
    setStage("playing");
    setIsVideoOpen(true);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setIsVideoOpen(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, []);

  const handleRestart = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, []);

  useEffect(() => {
    if (isVideoOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isVideoOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isVideoOpen) handleCloseVideo();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isVideoOpen, handleCloseVideo]);

  return (
    <>
      <motion.section
        className="relative py-16 sm:py-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Section header */}
          <div className="max-w-2xl mb-10">
            <motion.p
              className="text-xs font-body font-medium text-brand-400 uppercase tracking-wider mb-2"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Quick Start
            </motion.p>
            <motion.h2
              className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Try the Full Demo Routine
            </motion.h2>
            <motion.p
              className="text-sm text-slate-400 font-body leading-relaxed"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              10 exercises covering upper body, lower body, and hip mobility. Load the pre-built routine to see Align Motion in action.
            </motion.p>
          </div>

          {/* CTA Area */}
          <div className="relative">
            {/* Ambient glow */}
            <div className="absolute -inset-8 bg-brand-500/5 rounded-3xl blur-3xl pointer-events-none" />

            <div className="relative glass rounded-2xl p-6 sm:p-8 border border-white/[0.06]">
              <AnimatePresence mode="wait">
                {/* IDLE STATE */}
                {stage === "idle" && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
                  >
                    <div className="flex-1">
                      <p className="text-sm text-slate-300 font-body mb-1">
                        Pre-built routine with{" "}
                        <span className="text-brand-400 font-medium">
                          10 exercises
                        </span>
                      </p>
                      <p className="text-xs text-slate-500 font-body">
                        Shoulder Rolls → Arm Circles → Wall Slides → Heel Slides → ... → Mini Squats
                      </p>
                    </div>

                    <button
                      onClick={handleLoadDemo}
                      className="relative group shrink-0"
                    >
                      {/* Pulsing glow */}
                      <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-brand-500 to-cyan-400 opacity-60 blur-md group-hover:opacity-80 animate-pulse-glow transition-opacity" />

                      {/* Shimmer layer */}
                      <div
                        className="absolute inset-0 rounded-xl overflow-hidden"
                        style={{ zIndex: 1 }}
                      >
                        <div
                          className="absolute inset-0 animate-shimmer"
                          style={{
                            backgroundImage:
                              "linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.08) 50%, transparent 75%)",
                            backgroundSize: "200% 100%",
                          }}
                        />
                      </div>

                      {/* Button face */}
                      <span className="relative z-[2] flex items-center gap-2.5 bg-gradient-to-r from-brand-500 to-cyan-500 text-white font-heading font-semibold text-sm px-7 py-3.5 rounded-xl shadow-glow-btn">
                        <Sparkles className="w-4 h-4" />
                        Load Demo Routine
                      </span>
                    </button>
                  </motion.div>
                )}

                {/* LOADING STATE */}
                {stage === "loading" && (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-2 border-brand-400 border-t-transparent animate-spin" />
                      <p className="text-sm text-slate-300 font-body">
                        Loading exercises...{" "}
                        <span className="text-brand-400 font-mono">
                          {loadedCount}/{demoExercises.length}
                        </span>
                      </p>
                    </div>

                    {/* Progress bar */}
                    <div className="h-1 bg-surface-200 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-brand-500 to-cyan-400 rounded-full"
                        animate={{
                          width: `${(loadedCount / demoExercises.length) * 100}%`,
                        }}
                        transition={{ duration: 0.15 }}
                      />
                    </div>

                    {/* Exercise names appearing */}
                    <div className="flex flex-wrap gap-1.5">
                      {demoExercises.slice(0, loadedCount).map((ex, i) => (
                        <motion.span
                          key={ex.id}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-[10px] px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 font-body border border-brand-400/20"
                        >
                          {ex.name}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* READY STATE */}
                {(stage === "ready" || stage === "playing") && (
                  <motion.div
                    key="ready"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-5"
                  >
                    {/* Confirmation bar */}
                    <motion.div
                      className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-4 py-2.5"
                      initial={{ opacity: 0, scaleX: 0.8 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <Check className="w-4 h-4 text-emerald-400" />
                      <p className="text-sm text-emerald-300 font-body font-medium">
                        Demo routine ready
                      </p>
                      <span className="text-xs text-emerald-400/60 font-mono ml-auto">
                        {demoExercises.length} exercises
                      </span>
                    </motion.div>

                    {/* Exercise list */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                      {demoExercises.map((ex, i) => (
                        <motion.div
                          key={ex.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15 + i * 0.04 }}
                          className="flex items-center gap-2 glass rounded-lg px-2.5 py-1.5"
                        >
                          <span className="w-4 h-4 rounded-full bg-brand-500/20 text-brand-400 text-[9px] font-bold flex items-center justify-center shrink-0">
                            {i + 1}
                          </span>
                          <span className="text-[11px] text-slate-300 font-body truncate">
                            {ex.name}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Confirm button */}
                    <motion.button
                      onClick={handleConfirm}
                      className="relative group w-full sm:w-auto"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-brand-500 to-emerald-500 opacity-40 blur-md group-hover:opacity-60 transition-opacity" />
                      <span className="relative flex items-center justify-center gap-2.5 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-heading font-semibold text-sm px-8 py-3.5 rounded-xl">
                        <Play className="w-4 h-4" />
                        Confirm & Play Run-through
                      </span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Scroll hint */}
          <motion.div
            className="flex justify-center mt-12"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5 text-slate-600" />
          </motion.div>
        </div>
      </motion.section>

      {/* Fullscreen Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Controls */}
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              <button
                onClick={handleRestart}
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                title="Restart"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={handleCloseVideo}
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title */}
            <div className="absolute top-4 left-4 z-10">
              <p className="text-xs text-white/50 font-body">
                Align Motion Demo
              </p>
              <p className="text-sm text-white font-heading font-semibold">
                Full Run-through
              </p>
            </div>

            {/* Video */}
            <motion.div
              className="w-full max-w-5xl mx-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ delay: 0.1 }}
            >
              <video
                ref={videoRef}
                src="/videos/run-through.mp4"
                controls
                playsInline
                preload="metadata"
                autoPlay
                className="w-full rounded-xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
