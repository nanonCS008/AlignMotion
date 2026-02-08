"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import {
  Play,
  Trash2,
  GripVertical,
  Clock,
  Plus,
  ListChecks,
  X,
  Sparkles,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { getDemoRoutine } from "@/data/exercises";
import RoutinePlayer from "@/components/RoutinePlayer";
import Footer from "@/components/Footer";

export default function RoutinePage() {
  const { selectedRoutine, removeFromRoutine, clearRoutine, setRoutine } =
    useApp();
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);

  const totalDuration = selectedRoutine.reduce(
    (acc, ex) => acc + ex.durationSec,
    0
  );

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  };

  const handleLoadDemo = useCallback(() => {
    setIsLoadingDemo(true);
    // Brief loading feel, then set the routine
    setTimeout(() => {
      const demoExercises = getDemoRoutine();
      setRoutine(demoExercises);
      setIsLoadingDemo(false);
    }, 600);
  }, [setRoutine]);

  return (
    <>
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-body font-medium text-brand-400 uppercase tracking-wider mb-2">
                Your Routine
              </p>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-1">
                Current Routine
              </h1>
              <p className="text-sm text-slate-400 font-body">
                {selectedRoutine.length === 0
                  ? "No exercises selected yet"
                  : `${selectedRoutine.length} exercises · ${formatDuration(totalDuration)}`}
              </p>
            </div>

            {selectedRoutine.length > 0 && (
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={clearRoutine}
                  className="flex items-center gap-1.5 text-xs font-body font-medium px-3 py-2 rounded-lg glass text-slate-400 hover:text-red-400 hover:border-red-400/20 transition-all"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
                <button
                  onClick={() => setIsPlayerOpen(true)}
                  className="flex items-center gap-1.5 text-xs font-body font-semibold px-4 py-2 rounded-lg bg-brand-500 text-white hover:bg-brand-600 transition-colors shadow-glow"
                >
                  <Play className="w-3.5 h-3.5" />
                  Play
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Exercise list */}
        {selectedRoutine.length > 0 ? (
          <Reorder.Group
            axis="y"
            values={selectedRoutine}
            onReorder={setRoutine}
            className="space-y-2"
          >
            <AnimatePresence>
              {selectedRoutine.map((exercise, i) => (
                <Reorder.Item
                  key={exercise.id}
                  value={exercise}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.25 }}
                  className="group"
                >
                  <div className="glass rounded-xl p-3.5 flex items-center gap-3 border border-white/[0.04] hover:border-brand-400/15 hover:shadow-glow transition-all duration-200 cursor-grab active:cursor-grabbing">
                    {/* Drag handle */}
                    <div className="shrink-0 text-slate-600 group-hover:text-slate-400 transition-colors">
                      <GripVertical className="w-4 h-4" />
                    </div>

                    {/* Order number */}
                    <span className="shrink-0 w-6 h-6 rounded-full bg-brand-500/15 text-brand-400 text-[10px] font-bold flex items-center justify-center font-mono">
                      {i + 1}
                    </span>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-heading font-semibold text-white truncate">
                        {exercise.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-slate-500 font-body">
                          {exercise.category}
                        </span>
                        <span className="text-slate-700 text-[8px]">·</span>
                        <span className="flex items-center gap-0.5 text-[10px] text-slate-500 font-mono">
                          <Clock className="w-2.5 h-2.5" />
                          {exercise.duration}
                        </span>
                      </div>
                    </div>

                    {/* Cues */}
                    <div className="hidden sm:flex gap-1 shrink-0">
                      {exercise.cues.slice(0, 2).map((cue) => (
                        <span
                          key={cue}
                          className="text-[9px] px-1.5 py-0.5 rounded bg-surface-200/80 text-slate-500 font-body"
                        >
                          {cue}
                        </span>
                      ))}
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromRoutine(exercise.id)}
                      className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-slate-600 hover:text-red-400 hover:bg-red-400/10 transition-all"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </Reorder.Item>
              ))}
            </AnimatePresence>
          </Reorder.Group>
        ) : (
          <motion.div
            className="text-center py-20 glass rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-surface-50 flex items-center justify-center">
              <ListChecks className="w-6 h-6 text-slate-500" />
            </div>
            <h3 className="font-heading text-base font-semibold text-white mb-2">
              No exercises in your routine
            </h3>
            <p className="text-sm text-slate-500 font-body mb-6 max-w-sm mx-auto">
              Browse exercises to add them, or load the demo routine to get
              started right away.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleLoadDemo}
                disabled={isLoadingDemo}
                className="inline-flex items-center justify-center gap-2 text-sm font-body font-semibold px-5 py-2.5 rounded-lg bg-brand-500 text-white hover:bg-brand-600 transition-colors disabled:opacity-60"
              >
                {isLoadingDemo ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Load Demo Routine
                  </>
                )}
              </button>
              <Link
                href="/explore"
                className="inline-flex items-center justify-center gap-2 text-sm font-body font-medium text-slate-400 hover:text-brand-400 transition-colors glass px-5 py-2.5 rounded-lg"
              >
                <Plus className="w-4 h-4" />
                Browse Exercises
              </Link>
            </div>
          </motion.div>
        )}

        {/* Summary bar */}
        {selectedRoutine.length > 0 && (
          <motion.div
            className="mt-6 glass rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-4">
              <div>
                <p className="text-[10px] text-slate-500 font-body uppercase tracking-wider">
                  Exercises
                </p>
                <p className="text-lg font-heading font-bold text-white">
                  {selectedRoutine.length}
                </p>
              </div>
              <div className="w-px h-8 bg-white/[0.06]" />
              <div>
                <p className="text-[10px] text-slate-500 font-body uppercase tracking-wider">
                  Total Time
                </p>
                <p className="text-lg font-heading font-bold text-white">
                  {formatDuration(totalDuration)}
                </p>
              </div>
              <div className="w-px h-8 bg-white/[0.06]" />
              <div>
                <p className="text-[10px] text-slate-500 font-body uppercase tracking-wider">
                  Categories
                </p>
                <p className="text-lg font-heading font-bold text-white">
                  {new Set(selectedRoutine.map((e) => e.category)).size}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsPlayerOpen(true)}
              className="flex items-center gap-2 text-sm font-heading font-semibold px-6 py-2.5 rounded-xl bg-brand-500 text-white hover:bg-brand-600 transition-colors shadow-glow"
            >
              <Play className="w-4 h-4" />
              Start Routine
            </button>
          </motion.div>
        )}

        {/* Tip / Load demo when routine has exercises */}
        <div className="flex items-center justify-between mt-6">
          <motion.p
            className="text-xs text-slate-600 font-body flex items-center gap-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <GripVertical className="w-3 h-3" />
            Drag exercises to reorder your routine
          </motion.p>

          {selectedRoutine.length > 0 && (
            <button
              onClick={handleLoadDemo}
              disabled={isLoadingDemo}
              className="text-xs text-slate-500 hover:text-brand-400 font-body transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3" />
              {isLoadingDemo ? "Loading..." : "Load Demo"}
            </button>
          )}
        </div>
      </div>

      <Footer />

      <AnimatePresence>
        {isPlayerOpen && (
          <RoutinePlayer
            exercises={selectedRoutine}
            isOpen={isPlayerOpen}
            onClose={() => setIsPlayerOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
