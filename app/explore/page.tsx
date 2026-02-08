"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { exercises, categories } from "@/data/exercises";
import { Exercise } from "@/data/exercises";
import ExerciseCard from "@/components/ExerciseCard";
import ExerciseModal from "@/components/ExerciseModal";
import Footer from "@/components/Footer";

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = useMemo(() => {
    return exercises.filter((ex) => {
      const matchesSearch =
        search === "" ||
        ex.name.toLowerCase().includes(search.toLowerCase()) ||
        ex.cues.some((c) => c.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory =
        !activeCategory || ex.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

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
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-body font-medium text-brand-400 uppercase tracking-wider mb-2">
            Exercise Library
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-1">
            Explore Exercises
          </h1>
          <p className="text-sm text-slate-400 font-body">
            {exercises.length} guided exercises across {categories.length}{" "}
            categories
          </p>
        </motion.div>

        {/* Search + Filters */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 mb-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search exercises or cues..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 text-sm font-body text-white bg-surface-50 border border-white/[0.06] rounded-xl placeholder:text-slate-600 focus:outline-none focus:border-brand-400/40 focus:ring-1 focus:ring-brand-400/20 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <button
              onClick={() => setActiveCategory(null)}
              className={`text-xs font-body font-medium px-3 py-1.5 rounded-lg transition-all duration-200 ${
                !activeCategory
                  ? "bg-brand-500/20 text-brand-300 border border-brand-400/30"
                  : "text-slate-400 bg-surface-50 border border-white/[0.04] hover:border-white/[0.08]"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() =>
                  setActiveCategory(activeCategory === cat ? null : cat)
                }
                className={`text-xs font-body font-medium px-3 py-1.5 rounded-lg transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-brand-500/20 text-brand-300 border border-brand-400/30"
                    : "text-slate-400 bg-surface-50 border border-white/[0.04] hover:border-white/[0.08]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"
            >
              {filtered.map((exercise, index) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  index={index}
                  onOpen={handleOpenModal}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-sm text-slate-500 font-body">
                No exercises match your search.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory(null);
                }}
                className="mt-3 text-xs text-brand-400 hover:text-brand-300 font-body font-medium"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results count */}
        {filtered.length > 0 && (
          <p className="text-xs text-slate-600 font-body mt-6">
            Showing {filtered.length} of {exercises.length} exercises
          </p>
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
