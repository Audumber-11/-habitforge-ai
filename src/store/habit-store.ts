import { create } from "zustand";
import type { Habit, HabitLog, HabitWithStats } from "@/types";

interface HabitState {
  habits: Habit[];
  logs: HabitLog[];
  loading: boolean;
  error: string | null;
  fetchHabits: () => Promise<void>;
  addHabit: (habit: Omit<Habit, "id" | "userId" | "createdAt" | "updatedAt">) => Promise<void>;
  updateHabit: (id: string, data: Partial<Habit>) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  logHabit: (habitId: string, date: Date, count?: number, note?: string) => Promise<void>;
  fetchLogs: (startDate: Date, endDate: Date) => Promise<void>;
}

export const useHabitStore = create<HabitState>()((set, get) => ({
  habits: [],
  logs: [],
  loading: false,
  error: null,

  fetchHabits: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch("/api/habits");
      const data = await res.json();
      if (data.success) {
        set({ habits: data.data });
      }
    } catch (err) {
      set({ error: "Failed to fetch habits" });
    } finally {
      set({ loading: false });
    }
  },

  addHabit: async (habit) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch("/api/habits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(habit),
      });
      const data = await res.json();
      if (data.success) {
        set((state) => ({ habits: [...state.habits, data.data] }));
      }
    } catch (err) {
      set({ error: "Failed to add habit" });
    } finally {
      set({ loading: false });
    }
  },

  updateHabit: async (id, data) => {
    try {
      const res = await fetch(`/api/habits/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        set((state) => ({
          habits: state.habits.map((h) => (h.id === id ? { ...h, ...result.data } : h)),
        }));
      }
    } catch (err) {
      set({ error: "Failed to update habit" });
    }
  },

  deleteHabit: async (id) => {
    try {
      const res = await fetch(`/api/habits/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        set((state) => ({ habits: state.habits.filter((h) => h.id !== id) }));
      }
    } catch (err) {
      set({ error: "Failed to delete habit" });
    }
  },

  logHabit: async (habitId, date, count = 1, note) => {
    try {
      const res = await fetch(`/api/habits/${habitId}/log`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, count, note }),
      });
      const data = await res.json();
      if (data.success) {
        set((state) => ({ logs: [...state.logs, data.data] }));
      }
    } catch (err) {
      set({ error: "Failed to log habit" });
    }
  },

  fetchLogs: async (startDate, endDate) => {
    try {
      const res = await fetch(
        `/api/habits/logs?start=${startDate.toISOString()}&end=${endDate.toISOString()}`
      );
      const data = await res.json();
      if (data.success) {
        set({ logs: data.data });
      }
    } catch (err) {
      set({ error: "Failed to fetch logs" });
    }
  },
}));
