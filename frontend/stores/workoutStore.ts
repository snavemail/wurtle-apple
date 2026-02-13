import { create } from "zustand";
import { WorkoutExercise, WorkoutSet } from "@/types";

interface WorkoutStore {
  name: string;
  exercises: WorkoutExercise[];
  setName: (name: string) => void;
  addExercise: (exerciseId: string, exerciseName: string) => void;
  removeExercise: (index: number) => void;
  addSet: (exerciseIndex: number) => void;
  updateSet: (
    exerciseIndex: number,
    setIndex: number,
    field: keyof WorkoutSet,
    value: number
  ) => void;
  removeSet: (exerciseIndex: number, setIndex: number) => void;
  reset: () => void;
}

export const useWorkoutStore = create<WorkoutStore>((set) => ({
  name: "",
  exercises: [],

  setName: (name) => set({ name }),

  addExercise: (exerciseId, exerciseName) =>
    set((state) => ({
      exercises: [
        ...state.exercises,
        {
          exercise_id: exerciseId,
          exercise_name: exerciseName,
          sets: [{ weight: 0, reps: 0 }],
        },
      ],
    })),

  removeExercise: (index) =>
    set((state) => ({
      exercises: state.exercises.filter((_, i) => i !== index),
    })),

  addSet: (exerciseIndex) =>
    set((state) => {
      const exercises = [...state.exercises];
      exercises[exerciseIndex] = {
        ...exercises[exerciseIndex],
        sets: [...exercises[exerciseIndex].sets, { weight: 0, reps: 0 }],
      };
      return { exercises };
    }),

  updateSet: (exerciseIndex, setIndex, field, value) =>
    set((state) => {
      const exercises = [...state.exercises];
      const sets = [...exercises[exerciseIndex].sets];
      sets[setIndex] = { ...sets[setIndex], [field]: value };
      exercises[exerciseIndex] = { ...exercises[exerciseIndex], sets };
      return { exercises };
    }),

  removeSet: (exerciseIndex, setIndex) =>
    set((state) => {
      const exercises = [...state.exercises];
      exercises[exerciseIndex] = {
        ...exercises[exerciseIndex],
        sets: exercises[exerciseIndex].sets.filter((_, i) => i !== setIndex),
      };
      return { exercises };
    }),

  reset: () => set({ name: "", exercises: [] }),
}));
