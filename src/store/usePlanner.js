import { create } from "zustand";
import { persist } from "zustand/middleware";

export const usePlanner = create(
  persist(
    (set, get) => ({
      tasks: [],
      addTask: (payload) =>
        set((state) => ({ tasks: [...state.tasks, payload] })),
      updateTask: (id, payload) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...payload } : t)),
        })),
      deleteTask: (id) =>
        set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),
      deleteAllTasks: () => set({ tasks: [] }),
      setTasks: (tasks) => set({ tasks }),
    }),
    { name: "planner-storage" }
  )
);
