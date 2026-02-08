"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { Exercise } from "@/data/exercises";

interface AppState {
  selectedRoutine: Exercise[];
  savedExercises: Exercise[];
  addToRoutine: (exercise: Exercise) => void;
  removeFromRoutine: (id: string) => void;
  clearRoutine: () => void;
  setRoutine: (exercises: Exercise[]) => void;
  reorderRoutine: (from: number, to: number) => void;
  saveExercise: (exercise: Exercise) => void;
  unsaveExercise: (id: string) => void;
  isInRoutine: (id: string) => boolean;
  isSaved: (id: string) => boolean;
}

const AppContext = createContext<AppState | undefined>(undefined);

const ROUTINE_KEY = "align-motion-routine";
const SAVED_KEY = "align-motion-saved";

export function AppProvider({ children }: { children: ReactNode }) {
  const [selectedRoutine, setSelectedRoutine] = useState<Exercise[]>([]);
  const [savedExercises, setSavedExercises] = useState<Exercise[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedRoutine = localStorage.getItem(ROUTINE_KEY);
      const storedSaved = localStorage.getItem(SAVED_KEY);
      if (storedRoutine) setSelectedRoutine(JSON.parse(storedRoutine));
      if (storedSaved) setSavedExercises(JSON.parse(storedSaved));
    } catch {
      /* silent fail on corrupt data */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(ROUTINE_KEY, JSON.stringify(selectedRoutine));
    }
  }, [selectedRoutine, hydrated]);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedExercises));
    }
  }, [savedExercises, hydrated]);

  const addToRoutine = useCallback((exercise: Exercise) => {
    setSelectedRoutine((prev) => {
      if (prev.some((e) => e.id === exercise.id)) return prev;
      return [...prev, exercise];
    });
  }, []);

  const removeFromRoutine = useCallback((id: string) => {
    setSelectedRoutine((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const clearRoutine = useCallback(() => {
    setSelectedRoutine([]);
  }, []);

  const setRoutine = useCallback((exercises: Exercise[]) => {
    setSelectedRoutine(exercises);
  }, []);

  const reorderRoutine = useCallback((from: number, to: number) => {
    setSelectedRoutine((prev) => {
      const updated = [...prev];
      const [moved] = updated.splice(from, 1);
      updated.splice(to, 0, moved);
      return updated;
    });
  }, []);

  const saveExercise = useCallback((exercise: Exercise) => {
    setSavedExercises((prev) => {
      if (prev.some((e) => e.id === exercise.id)) return prev;
      return [...prev, exercise];
    });
  }, []);

  const unsaveExercise = useCallback((id: string) => {
    setSavedExercises((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const isInRoutine = useCallback(
    (id: string) => selectedRoutine.some((e) => e.id === id),
    [selectedRoutine]
  );

  const isSaved = useCallback(
    (id: string) => savedExercises.some((e) => e.id === id),
    [savedExercises]
  );

  return (
    <AppContext.Provider
      value={{
        selectedRoutine,
        savedExercises,
        addToRoutine,
        removeFromRoutine,
        clearRoutine,
        setRoutine,
        reorderRoutine,
        saveExercise,
        unsaveExercise,
        isInRoutine,
        isSaved,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
