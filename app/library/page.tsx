"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookMarked,
  Bookmark,
  Plus,
  Clock,
  X,
  Check,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { Exercise } from "@/data/exercises";
import { useApp } from "@/context/AppContext";
import ExerciseModal from "@/components/ExerciseModal";
import Footer from "@/components/Footer";

export default function LibraryPage() {
  const {
    savedExercises,
    unsaveExercise,
    addToRoutine,
    removeFromRoutine,
    isInRoutine,
  } = useApp();
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedExercise(null), 300);
  };

  return (
    <>
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-xs font-body font-medium text-brand-400 uppercase tracking-wider mb-2">
            Saved
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-1">
            Your Library
          </h1>
          <p className="text-sm text-slate-400 font-body">
            {savedExercises.length === 0
              ? "Bookmark exercises to save them here"
              : `${savedExercises.length} saved exercise${savedExercises.length !== 1 ? "s" : ""}`}
          </p>
        </motion.div>

        {savedExercises.length > 0 ? (
          <div className="space-y-2">
            <AnimatePresence>
              {savedExercises.map((exercise, i) => {
                const inRoutine = isInRoutine(exercise.id);

                return (
                  <motion.div
                    key={exercise.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.03 }}
                    className="group glass rounded-xl p-4 flex items-center gap-4 border border-white/[0.04] hover:border-brand-400/15 hover:shadow-glow transition-all duration-200 cursor-pointer"
                    onClick={() => handleOpenModal(exercise)}
                  >
                    {/* Bookmark icon */}
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-brand-500/10 flex items-center justify-center">
                      <BookMarked className="w-4 h-4 text-brand-400" />
                    </div>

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
                      {exercise.cues.map((cue) => (
                        <span
                          key={cue}
                          className="text-[9px] px-1.5 py-0.5 rounded bg-surface-200/80 text-slate-500 font-body"
                        >
                          {cue}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div
                      className="flex items-center gap-1.5 shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() =>
                          inRoutine
                            ? removeFromRoutine(exercise.id)
                            : addToRoutine(exercise)
                        }
                        className={`flex items-center gap-1 text-[10px] font-medium font-body px-2 py-1 rounded-md transition-all duration-200 ${
                          inRoutine
                            ? "bg-brand-500/20 text-brand-300 border border-brand-400/30"
                            : "bg-surface-200/60 text-slate-400 hover:bg-brand-500/10 hover:text-brand-400 border border-transparent"
                        }`}
                      >
                        {inRoutine ? (
                          <>
                            <Check className="w-3 h-3" /> Added
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" /> Routine
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => unsaveExercise(exercise.id)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-600 hover:text-red-400 hover:bg-red-400/10 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            className="text-center py-20 glass rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-surface-50 flex items-center justify-center">
              <Bookmark className="w-6 h-6 text-slate-500" />
            </div>
            <h3 className="font-heading text-base font-semibold text-white mb-2">
              No saved exercises yet
            </h3>
            <p className="text-sm text-slate-500 font-body mb-5 max-w-sm mx-auto">
              Bookmark exercises from the Explore page to quickly access them
              later.
            </p>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-sm font-body font-medium text-brand-400 hover:text-brand-300 transition-colors bg-brand-400/10 px-4 py-2 rounded-lg"
            >
              <Plus className="w-4 h-4" />
              Browse Exercises
            </Link>
          </motion.div>
        )}
      </div>

      <Footer />

      <ExerciseModal
        exercise={selectedExercise}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
