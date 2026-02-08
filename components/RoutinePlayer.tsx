"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  X,
  RotateCcw,
  Check,
  PartyPopper,
} from "lucide-react";
import { Exercise } from "@/data/exercises";

interface RoutinePlayerProps {
  exercises: Exercise[];
  isOpen: boolean;
  onClose: () => void;
}

function Confetti() {
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 1.5 + Math.random() * 1.5,
    size: 4 + Math.random() * 6,
    color: [
      "#22d3ee",
      "#38bdf8",
      "#06b6d4",
      "#a78bfa",
      "#34d399",
      "#fbbf24",
    ][Math.floor(Math.random() * 6)],
    rotation: Math.random() * 360,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-[200]">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}%`,
            top: "-2%",
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          initial={{ y: 0, opacity: 1, rotate: 0 }}
          animate={{
            y: "110vh",
            opacity: [1, 1, 0],
            rotate: p.rotation + 720,
            x: [0, (Math.random() - 0.5) * 100],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

export default function RoutinePlayer({
  exercises,
  isOpen,
  onClose,
}: RoutinePlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const countdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countdownIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  );

  const total = exercises.length;
  const current = exercises[currentIndex];
  const progress =
    total > 0 ? ((currentIndex + (completed ? 1 : 0)) / total) * 100 : 0;

  // ── Clear any running countdown ──
  const clearAllTimers = useCallback(() => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    if (countdownTimerRef.current) {
      clearTimeout(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    setCountdown(null);
  }, []);

  // ── Navigate directly — no AnimatePresence blocking ──
  function goTo(index: number) {
    clearAllTimers();
    if (index >= total) {
      setCompleted(true);
      setShowConfetti(true);
      setIsPlaying(false);
      setTimeout(() => setShowConfetti(false), 3500);
    } else if (index >= 0) {
      setCurrentIndex(index);
      setVideoError(false);
      setIsPlaying(true);
    }
  }

  function handleNext() {
    goTo(currentIndex + 1);
  }

  function handlePrev() {
    if (currentIndex > 0) {
      goTo(currentIndex - 1);
    }
  }

  // ── Countdown then advance ──
  function startCountdown() {
    clearAllTimers();
    let remaining = 3;
    setCountdown(remaining);

    countdownIntervalRef.current = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearAllTimers();
        goTo(currentIndex + 1);
      } else {
        setCountdown(remaining);
      }
    }, 1000);
  }

  function handleVideoEnded() {
    setIsPlaying(false);
    startCountdown();
  }

  function handleVideoError() {
    setVideoError(true);
    setIsPlaying(false);
    countdownTimerRef.current = setTimeout(() => {
      startCountdown();
    }, 1200);
  }

  // ── Play / pause the video element ──
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoError) return;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isPlaying, currentIndex, videoError]);

  // ── Reset everything when player opens ──
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
      setIsPlaying(false);
      setCompleted(false);
      setShowConfetti(false);
      setVideoError(false);
      clearAllTimers();
    }
  }, [isOpen, clearAllTimers]);

  // ── Lock body scroll ──
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ── Cleanup on unmount ──
  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  if (!isOpen || exercises.length === 0) return null;

  return (
    <>
      {showConfetti && <Confetti />}

      <motion.div
        className="fixed inset-0 z-[80] bg-base"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ display: "flex", flexDirection: "column", height: "100dvh" }}
      >
        {/* ── Top bar ── */}
        <div
          className="flex items-center justify-between px-4 border-b border-white/[0.06]"
          style={{ height: 52, flexShrink: 0 }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div>
              <p className="text-xs text-slate-500 font-body">
                Routine Player
              </p>
              <p className="text-sm text-white font-heading font-semibold">
                {completed
                  ? "Complete!"
                  : `${currentIndex + 1} of ${total}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-32 h-1.5 bg-surface-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-500 to-cyan-400 rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <span className="text-xs text-slate-500 font-mono">
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* ── Scrollable content area ── */}
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
          <div className="max-w-2xl mx-auto px-4 py-4 sm:px-6 sm:py-6">
            {completed ? (
              <div className="text-center space-y-4 py-16">
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <PartyPopper className="w-9 h-9 text-emerald-400" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-white">
                  Routine Complete
                </h2>
                <p className="text-sm text-slate-400 font-body max-w-sm mx-auto">
                  Great work completing all {total} exercises. Remember to
                  hydrate and rest as needed.
                </p>
                <div className="flex gap-3 justify-center pt-2">
                  <button
                    onClick={() => {
                      setCurrentIndex(0);
                      setCompleted(false);
                      setIsPlaying(false);
                      setVideoError(false);
                      clearAllTimers();
                    }}
                    className="flex items-center gap-2 text-sm font-body font-medium px-5 py-2.5 rounded-xl glass glass-hover text-slate-300"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restart
                  </button>
                  <button
                    onClick={onClose}
                    className="flex items-center gap-2 text-sm font-body font-medium px-5 py-2.5 rounded-xl bg-brand-500 text-white hover:bg-brand-600 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Video */}
                <div className="relative w-full rounded-xl overflow-hidden bg-black">
                  {!videoError ? (
                    <video
                      ref={videoRef}
                      key={`video-${currentIndex}`}
                      src={current.videoSrc}
                      controls
                      playsInline
                      preload="metadata"
                      onEnded={handleVideoEnded}
                      onError={handleVideoError}
                      style={{ width: "100%", maxHeight: "40vh" }}
                      className="object-contain mx-auto block"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center py-14 gap-2">
                      <Play className="w-8 h-8 text-slate-500" />
                      <p className="text-sm text-slate-400 font-body">
                        Video not available — advancing automatically
                      </p>
                    </div>
                  )}

                  {/* Countdown overlay */}
                  <AnimatePresence>
                    {countdown !== null && (
                      <motion.div
                        className="absolute inset-0 bg-black/70 flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="text-center">
                          <motion.span
                            key={countdown}
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-5xl font-heading font-bold text-brand-400 block"
                          >
                            {countdown}
                          </motion.span>
                          <p className="text-sm text-slate-400 font-body mt-2">
                            Next exercise...
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Exercise info */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-body font-medium text-brand-400 uppercase tracking-wider mb-1">
                      {current.category}
                    </p>
                    <h2 className="font-heading text-xl font-bold text-white">
                      {current.name}
                    </h2>
                    <p className="text-sm text-slate-400 font-body mt-1">
                      {current.setup}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-mono text-brand-400 bg-brand-400/10 px-2.5 py-1 rounded-lg">
                    {current.duration}
                  </span>
                </div>

                {/* Steps */}
                <div className="space-y-1.5">
                  {current.steps.map((step, i) => (
                    <div key={i} className="flex gap-2.5">
                      <span className="shrink-0 w-5 h-5 rounded-full bg-brand-500/15 text-brand-400 text-[10px] font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-sm text-slate-300 font-body">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Breathe cue */}
                <div className="glass rounded-lg px-3 py-2 text-xs text-slate-400 font-body">
                  <span className="text-brand-400 font-medium">
                    Breathe:
                  </span>{" "}
                  {current.breatheCue}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Bottom controls — fixed height, always visible ── */}
        {!completed && (
          <div
            className="border-t border-white/[0.06] bg-base px-4"
            style={{ flexShrink: 0, height: 80 }}
          >
            <div className="max-w-2xl mx-auto h-full flex items-center justify-between">
              {/* Step dots */}
              <div className="hidden sm:flex items-center gap-1">
                {exercises.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
                      i === currentIndex
                        ? "bg-brand-400"
                        : i < currentIndex
                          ? "bg-brand-400/30"
                          : "bg-surface-200"
                    }`}
                  />
                ))}
              </div>

              {/* Prev / Play / Next */}
              <div className="flex items-center gap-4 mx-auto sm:mx-0">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                <button
                  onClick={() => {
                    clearAllTimers();
                    setIsPlaying((p) => !p);
                  }}
                  className="w-14 h-14 rounded-full bg-brand-500 flex items-center justify-center text-white hover:bg-brand-600 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6 ml-0.5" />
                  )}
                </button>

                <button
                  onClick={handleNext}
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white transition-all"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
}
