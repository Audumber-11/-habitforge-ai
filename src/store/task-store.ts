import { create } from "zustand";
import type { Task, TaskCategory } from "@/types";

interface TaskState {
  tasks: Task[];
  categories: TaskCategory[];
  loading: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  addTask: (task: Omit<Task, "id" | "userId" | "createdAt" | "updatedAt">) => Promise<void>;
  updateTask: (id: string, data: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
}

export const useTaskStore = create<TaskState>()((set) => ({
  tasks: [],
  categories: [],
  loading: false,
  error: null,

  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch("/api/tasks");
      const data = await res.json();
      if (data.success) {
        set({ tasks: data.data });
      }
    } catch {
      set({ error: "Failed to fetch tasks" });
    } finally {
      set({ loading: false });
    }
  },

  addTask: async (task) => {
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task),
      });
      const data = await res.json();
      if (data.success) {
        set((state) => ({ tasks: [...state.tasks, data.data] }));
      }
    } catch {
      set({ error: "Failed to add task" });
    }
  },

  updateTask: async (id, data) => {
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...result.data } : t)),
        }));
      }
    } catch {
      set({ error: "Failed to update task" });
    }
  },

  deleteTask: async (id) => {
    try {
      await fetch(`/api/tasks/${id}`, { method: "DELETE" });
      set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) }));
    } catch {
      set({ error: "Failed to delete task" });
    }
  },

  fetchCategories: async () => {
    try {
      const res = await fetch("/api/tasks/categories");
      const data = await res.json();
      if (data.success) {
        set({ categories: data.data });
      }
    } catch {
      set({ error: "Failed to fetch categories" });
    }
  },
}));
