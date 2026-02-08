"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Clock,
  Wind,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Plus,
  Check,
  Bookmark,
  BookmarkCheck,
  Play,
} from "lucide-react";
import { Exercise } from "@/data/exercises";
import { useApp } from "@/context/AppContext";

interface ExerciseModalProps {
  exercise: Exercise | null;
  isOpen: boolean;
  onClose: () => void;
}

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const panel = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: [0.25, 0.4, 0.25, 1] },
  },
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.97,
    transition: { duration: 0.2 },
  },
};

export default function ExerciseModal({
  exercise,
  isOpen,
  onClose,
}: ExerciseModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const {
    addToRoutine,
    removeFromRoutine,
    isInRoutine,
    saveExercise,
    unsaveExercise,
    isSaved,
  } = useApp();

  const inRoutine = exercise ? isInRoutine(exercise.id) : false;
  const saved = exercise ? isSaved(exercise.id) : false;

  // Reset video error state when exercise changes
  useEffect(() => {
    setVideoError(false);
  }, [exercise?.id]);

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

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!exercise) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          variants={backdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            variants={panel}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-surface border border-white/[0.06] shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Video */}
            <div className="relative w-full aspect-video bg-base rounded-t-2xl sm:rounded-t-2xl overflow-hidden">
              {!videoError ? (
                <video
                  ref={videoRef}
                  key={exercise.videoSrc}
                  src={exercise.videoSrc}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                  onError={() => setVideoError(true)}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-surface-50">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-surface-200 flex items-center justify-center">
                      <Play className="w-5 h-5 text-slate-500" />
                    </div>
                    <p className="text-sm text-slate-400 font-body">
                      Video coming soon
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6 space-y-5">
              {/* Header */}
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-body font-medium text-brand-400 uppercase tracking-wider mb-1">
                      {exercise.category}
                    </p>
                    <h2 className="font-heading text-xl font-bold text-white">
                      {exercise.name}
                    </h2>
                  </div>
                  <span className="shrink-0 flex items-center gap-1.5 text-xs font-mono text-brand-400 bg-brand-400/10 px-2.5 py-1 rounded-lg">
                    <Clock className="w-3 h-3" />
                    {exercise.duration}
                  </span>
                </div>

                {/* Cues */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {exercise.cues.map((cue) => (
                    <span
                      key={cue}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-surface-200 text-slate-400 font-body"
                    >
                      {cue}
                    </span>
                  ))}
                </div>
              </div>

              {/* Setup */}
              <div className="glass rounded-lg p-3">
                <p className="text-[10px] font-body font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  Setup
                </p>
                <p className="text-sm text-slate-300 font-body leading-relaxed">
                  {exercise.setup}
                </p>
              </div>

              {/* Steps */}
              <div>
                <p className="text-[10px] font-body font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Steps
                </p>
                <ol className="space-y-2">
                  {exercise.steps.map((step, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="shrink-0 w-5 h-5 rounded-full bg-brand-500/15 text-brand-400 text-[10px] font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-sm text-slate-300 font-body leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Breathe cue */}
              <div className="flex items-start gap-2.5 glass rounded-lg p-3">
                <Wind className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-body font-semibold text-brand-400 uppercase tracking-wider mb-0.5">
                    Breathing
                  </p>
                  <p className="text-sm text-slate-300 font-body">
                    {exercise.breatheCue}
                  </p>
                </div>
              </div>

              {/* Do / Avoid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <p className="text-[10px] font-body font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Do
                  </p>
                  {exercise.doTips.map((tip, i) => (
                    <p
                      key={i}
                      className="text-xs text-slate-400 font-body leading-relaxed"
                    >
                      {tip}
                    </p>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <p className="text-[10px] font-body font-semibold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Avoid
                  </p>
                  {exercise.avoidTips.map((tip, i) => (
                    <p
                      key={i}
                      className="text-xs text-slate-400 font-body leading-relaxed"
                    >
                      {tip}
                    </p>
                  ))}
                </div>
              </div>

              {/* Safety note */}
              <div className="flex items-start gap-2.5 bg-amber-500/5 border border-amber-500/10 rounded-lg p-3">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-200/70 font-body leading-relaxed">
                  {exercise.safetyNote}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-1">
                <button
                  onClick={() =>
                    inRoutine
                      ? removeFromRoutine(exercise.id)
                      : addToRoutine(exercise)
                  }
                  className={`flex-1 flex items-center justify-center gap-2 text-sm font-body font-medium px-4 py-2.5 rounded-xl transition-all duration-200 ${
                    inRoutine
                      ? "bg-brand-500/20 text-brand-300 border border-brand-400/30"
                      : "bg-brand-500 text-white hover:bg-brand-600"
                  }`}
                >
                  {inRoutine ? (
                    <>
                      <Check className="w-4 h-4" /> In Routine
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" /> Add to Routine
                    </>
                  )}
                </button>

                <button
                  onClick={() =>
                    saved
                      ? unsaveExercise(exercise.id)
                      : saveExercise(exercise)
                  }
                  className={`flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-200 ${
                    saved
                      ? "bg-brand-500/20 text-brand-300 border border-brand-400/30"
                      : "glass glass-hover text-slate-400 hover:text-brand-400"
                  }`}
                >
                  {saved ? (
                    <BookmarkCheck className="w-4 h-4" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
