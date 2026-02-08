"use client";

import { motion } from "framer-motion";
import { Clock, Plus, Check } from "lucide-react";
import { Exercise } from "@/data/exercises";
import { useApp } from "@/context/AppContext";

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
  onOpen: (exercise: Exercise) => void;
}

export default function ExerciseCard({
  exercise,
  index,
  onOpen,
}: ExerciseCardProps) {
  const { addToRoutine, removeFromRoutine, isInRoutine } = useApp();
  const inRoutine = isInRoutine(exercise.id);

  const handleToggleRoutine = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inRoutine) {
      removeFromRoutine(exercise.id);
    } else {
      addToRoutine(exercise);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative cursor-pointer"
      onClick={() => onOpen(exercise)}
    >
      {/* Glow layer */}
      <div className="absolute -inset-px rounded-xl bg-brand-400/0 group-hover:bg-brand-400/[0.08] transition-all duration-300 blur-sm" />

      <div className="relative glass rounded-xl p-3.5 sm:p-4 h-full flex flex-col gap-2.5 border border-white/[0.04] group-hover:border-brand-400/20 group-hover:shadow-glow transition-all duration-300">
        {/* Top row: category + duration */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-body font-medium text-brand-400/80 uppercase tracking-wider">
            {exercise.category}
          </span>
          <span className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
            <Clock className="w-2.5 h-2.5" />
            {exercise.duration}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-heading font-semibold text-sm text-white leading-tight group-hover:text-brand-100 transition-colors">
          {exercise.name}
        </h3>

        {/* Cue chips */}
        <div className="flex flex-wrap gap-1">
          {exercise.cues.map((cue) => (
            <span
              key={cue}
              className="text-[9px] px-1.5 py-0.5 rounded bg-surface-200/80 text-slate-400 font-body"
            >
              {cue}
            </span>
          ))}
        </div>

        {/* Add to routine button */}
        <div className="mt-auto pt-1">
          <button
            onClick={handleToggleRoutine}
            className={`flex items-center gap-1.5 text-[10px] font-medium font-body px-2.5 py-1 rounded-md transition-all duration-200 ${
              inRoutine
                ? "bg-brand-500/20 text-brand-300 border border-brand-400/30"
                : "bg-surface-200/60 text-slate-400 hover:bg-brand-500/10 hover:text-brand-400 border border-transparent"
            }`}
          >
            {inRoutine ? (
              <>
                <Check className="w-3 h-3" /> In Routine
              </>
            ) : (
              <>
                <Plus className="w-3 h-3" /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
