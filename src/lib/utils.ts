import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function getRelativeDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diff = d.getTime() - now.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days === -1) return "Yesterday";
  if (days < 0) return `${Math.abs(days)} days ago`;
  return `In ${days} days`;
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

export function isToday(date: Date): boolean {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

export function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear()
  );
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export function getStreakEmoji(days: number): string {
  if (days === 0) return "🔥";
  if (days < 3) return "🔥";
  if (days < 7) return "⚡";
  if (days < 14) return "💪";
  if (days < 30) return "🌟";
  if (days < 60) return "🏆";
  if (days < 100) return "👑";
  return "💎";
}

export function getLevelInfo(xp: number) {
  const level = Math.floor(Math.sqrt(xp / 100)) + 1;
  const currentLevelXP = (level - 1) ** 2 * 100;
  const nextLevelXP = level ** 2 * 100;
  const progress = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
  return { level, currentLevelXP, nextLevelXP, progress: Math.min(progress, 100) };
}

export function getMoodEmoji(mood: number): string {
  const emojis = ["", "😞", "😕", "😐", "🙂", "😄"];
  return emojis[mood] || "😐";
}

export function getMoodColor(mood: number): string {
  const colors = ["", "#ef4444", "#f97316", "#eab308", "#22c55e", "#10b981"];
  return colors[mood] || "#6b7280";
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

export function calculateProductivityScore(
  habitsCompleted: number,
  totalHabits: number,
  tasksCompleted: number,
  totalTasks: number,
  focusMinutes: number
): number {
  const habitScore = totalHabits > 0 ? (habitsCompleted / totalHabits) * 40 : 0;
  const taskScore = totalTasks > 0 ? (tasksCompleted / totalTasks) * 40 : 0;
  const focusScore = Math.min(focusMinutes / 120, 1) * 20;
  return Math.round(habitScore + taskScore + focusScore);
}
