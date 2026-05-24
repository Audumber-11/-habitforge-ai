"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Zap,
  Target,
  Brain,
  Sparkles,
  Calendar,
  Clock,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Trophy,
  BarChart3,
  ArrowRight,
  Sun,
  Moon,
  Smile,
  Meh,
  Frown,
  Star,
  Sunrise,
  Sunset,
  Award,
  Gauge,
  ChevronRight,
  Quote,
  ListTodo,
  ListChecks,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { PomodoroTimer } from "@/components/ui/pomodoro-timer";
import Link from "next/link";

interface HabitData {
  id: string;
  title: string;
  description: string | null;
  icon: string;
  color: string;
  frequency: string;
  timeOfDay: string | null;
  logs: Array<{ id: string; date: string; count: number }>;
}

interface TaskData {
  id: string;
  title: string;
  description: string | null;
  type: string;
  priority: string;
  status: string;
  dueDate: string | null;
  tags: string[];
  category?: { name: string; color: string } | null;
}

type MoodLevel = 1 | 2 | 3 | 4 | 5;

const moodOptions: Array<{ value: MoodLevel; icon: typeof Smile; label: string; color: string }> = [
  { value: 1, icon: Frown, label: "Terrible", color: "text-red-400" },
  { value: 2, icon: Meh, label: "Bad", color: "text-orange-400" },
  { value: 3, icon: Smile, label: "Okay", color: "text-yellow-400" },
  { value: 4, icon: Smile, label: "Good", color: "text-lime-400" },
  { value: 5, icon: Star, label: "Great!", color: "text-emerald-400" },
];

const energyOptions = [
  { value: 1, label: "Exhausted", emoji: "😴" },
  { value: 2, label: "Tired", emoji: "😪" },
  { value: 3, label: "Normal", emoji: "🙂" },
  { value: 4, label: "Energetic", emoji: "⚡" },
  { value: 5, label: "Hyper", emoji: "🔥" },
];

const quotes = [
  { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "You don't have to be extreme, just consistent.", author: "Unknown" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
];

const priorityColors: Record<string, string> = {
  URGENT: "text-red-400 bg-red-500/10 border-red-500/20",
  HIGH: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  MEDIUM: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  LOW: "text-muted-foreground bg-secondary border-border",
};

export default function DashboardPage() {
  const { data: session } = useSession();
  const [greeting, setGreeting] = useState("Good morning");
  const [greetingIcon, setGreetingIcon] = useState<typeof Sun>(Sun);
  const [quote, setQuote] = useState(quotes[0]);
  const [mounted, setMounted] = useState(false);
  const [mood, setMood] = useState<MoodLevel | null>(null);
  const [energy, setEnergy] = useState<number | null>(null);
  const [showCheckIn, setShowCheckIn] = useState(true);
  const [focusText, setFocusText] = useState("");
  const [focusGoals, setFocusGoals] = useState<string[]>([]);
  const [showFocusInput, setShowFocusInput] = useState(false);
  const [streakAnimation, setStreakAnimation] = useState(false);
  const [loading, setLoading] = useState(true);
  const streakTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Real data states
  const [userStreak, setUserStreak] = useState(0);
  const [userXp, setUserXp] = useState(0);
  const [userLevel, setUserLevel] = useState(1);
  const [todayHabits, setTodayHabits] = useState<HabitData[]>([]);
  const [todayTasks, setTodayTasks] = useState<TaskData[]>([]);
  const [overdueTasks, setOverdueTasks] = useState<TaskData[]>([]);
  const [pendingTasks, setPendingTasks] = useState<TaskData[]>([]);
  const [aiInsights, setAiInsights] = useState<Array<{
    id: string;
    type: string;
    title: string;
    content: string;
    createdAt: string;
  }>>([]);
  const [dailyStats, setDailyStats] = useState({
    totalHabits: 0,
    tasksCompleted: 0,
    habitsCompleted: 0,
    focusMinutes: 0,
    averageScore: 0,
  });

  useEffect(() => {
    setMounted(true);
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good morning");
      setGreetingIcon(Sun);
    } else if (hour < 17) {
      setGreeting("Good afternoon");
      setGreetingIcon(Sun);
    } else if (hour < 21) {
      setGreeting("Good evening");
      setGreetingIcon(Sunset);
    } else {
      setGreeting("Good night");
      setGreetingIcon(Moon);
    }
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);

    // Load focus goals
    const savedFocus = localStorage.getItem("habitforge-focus-" + new Date().toDateString());
    if (savedFocus) {
      setFocusGoals(JSON.parse(savedFocus));
    }

    // Fetch all data in parallel
    const fetchAllData = async () => {
      try {
        const [insightsRes, habitsRes, tasksRes, streakRes, checkinRes] = await Promise.all([
          fetch("/api/ai/generate-insights"),
          fetch("/api/habits"),
          fetch("/api/tasks"),
          fetch("/api/user/streak"),
          fetch("/api/user/checkin"),
        ]);

        const [insightsData, habitsData, tasksData, streakData, checkinData] = await Promise.all([
          insightsRes.json(),
          habitsRes.json(),
          tasksRes.json(),
          streakRes.json(),
          checkinRes.json(),
        ]);

        // Process AI insights
        if (insightsData.success) {
          setAiInsights(insightsData.data.insights || []);
          if (insightsData.data.stats) {
            setDailyStats(insightsData.data.stats);
          }
          setUserStreak(insightsData.data.streak || 0);
          if (insightsData.data.streak > 0 && insightsData.data.streak % 7 === 0) {
            setStreakAnimation(true);
            streakTimeout.current = setTimeout(() => setStreakAnimation(false), 3000);
          }
        }

        // Process habits
        if (habitsData.success) {
          setTodayHabits(habitsData.data || []);
        }

        // Process tasks
        if (tasksData.success) {
          const allTasks: TaskData[] = tasksData.data || [];
          const now = new Date();
          const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          const todayEnd = new Date(today.getTime() + 86400000);

          const overdue = allTasks.filter(t => {
            if (t.status === "DONE" || t.status === "ARCHIVED") return false;
            if (!t.dueDate) return false;
            const due = new Date(t.dueDate);
            return due < today;
          });

          const pending = allTasks.filter(t => {
            if (t.status === "DONE" || t.status === "ARCHIVED") return false;
            if (!t.dueDate) return true;
            const due = new Date(t.dueDate);
            return due >= today;
          });

          const todayItems = allTasks.filter(t => {
            if (t.status === "ARCHIVED") return false;
            if (!t.dueDate) return false;
            const due = new Date(t.dueDate);
            return due >= today && due < todayEnd;
          });

          setOverdueTasks(overdue);
          setPendingTasks(pending);
          setTodayTasks(todayItems);
        }

        // Process streak data
        if (streakData.success && streakData.data) {
          setUserStreak(streakData.data.streak || 0);
          setUserXp(streakData.data.xp || 0);
          setUserLevel(streakData.data.level || 1);
        }

        // Check if already checked in today
        if (checkinData.success && checkinData.data) {
          setShowCheckIn(false);
          setMood(checkinData.data.mood);
          setEnergy(checkinData.data.energy);
        } else {
          // Also check localStorage as fallback
          const checkedIn = localStorage.getItem("habitforge-checkin-" + new Date().toDateString());
          if (checkedIn) {
            setShowCheckIn(false);
            const saved = JSON.parse(checkedIn);
            setMood(saved.mood);
            setEnergy(saved.energy);
          }
        }
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();

    return () => {
      if (streakTimeout.current) clearTimeout(streakTimeout.current);
    };
  }, []);

  const handleCheckIn = useCallback(() => {
    if (!mood || !energy) return;

    setShowCheckIn(false);
    localStorage.setItem(
      "habitforge-checkin-" + new Date().toDateString(),
      JSON.stringify({ mood, energy, date: new Date().toISOString() })
    );

    fetch("/api/user/checkin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood, energy, focusScore: 50, productivityScore: 50 }),
    }).catch(console.error);
  }, [mood, energy]);

  const addFocusGoal = useCallback(() => {
    if (!focusText.trim()) return;
    const newGoals = [...focusGoals, focusText.trim()];
    setFocusGoals(newGoals);
    setFocusText("");
    setShowFocusInput(false);
    localStorage.setItem("habitforge-focus-" + new Date().toDateString(), JSON.stringify(newGoals));
  }, [focusText, focusGoals]);

  const toggleGoalComplete = useCallback((index: number) => {
    const newGoals = [...focusGoals];
    newGoals[index] = "✓ " + newGoals[index].replace(/^✓ /, "");
    setFocusGoals(newGoals);
    localStorage.setItem("habitforge-focus-" + new Date().toDateString(), JSON.stringify(newGoals));
  }, [focusGoals]);

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const userName = session?.user?.name || "Forger";
  const streak = userStreak;
  const level = userLevel;

  // Compute derived stats
  const tasksDoneToday = todayTasks.filter(t => t.status === "DONE").length;
  const tasksPendingToday = todayTasks.filter(t => t.status !== "DONE" && t.status !== "ARCHIVED").length;
  const totalTodayTasks = todayTasks.length;
  const habitsDoneToday = todayHabits.filter(h => h.logs && h.logs.length > 0).length;
  const totalTodayHabits = todayHabits.length;
  const productivityScore = dailyStats.averageScore > 0 ? dailyStats.averageScore : 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl p-4 sm:p-6 space-y-6">
        {/* Welcome Banner with Streak Celebration */}
        <AnimatePresence>
          {streakAnimation && streak > 0 && streak % 7 === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-600/20 to-rose-600/20 border border-amber-500/30 p-6 text-center"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.15),transparent_60%)]" />
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block"
                >
                  <Flame className="h-12 w-12 text-amber-400 mx-auto mb-2" />
                </motion.div>
                <h2 className="text-2xl font-bold font-heading text-foreground mb-1">
                  {streak}-Day Streak! 🔥
                </h2>
                <p className="text-sm text-muted-foreground">
                  You&apos;re on fire! Keep the momentum going!
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Daily Check-in Modal */}
        <AnimatePresence>
          {showCheckIn && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/15 via-purple-600/10 to-background border border-primary/20 p-6 sm:p-8"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.12),transparent_50%)]" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <Sunrise className="h-5 w-5 text-primary" />
                  <span className="text-xs font-medium text-primary uppercase tracking-wider">
                    Morning Check-in
                  </span>
                </div>
                <h2 className="text-2xl font-bold font-heading text-foreground mb-1">
                  How are you feeling today?
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Set your intention for the day ahead.
                </p>

                {/* Mood Selection */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-foreground mb-3">Your Mood</p>
                  <div className="flex gap-3">
                    {moodOptions.map((option) => {
                      const Icon = option.icon;
                      return (
                        <button
                          key={option.value}
                          onClick={() => setMood(option.value)}
                          className={cn(
                            "flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all duration-200",
                            mood === option.value
                              ? "bg-primary/20 border border-primary/40 scale-110"
                              : "bg-secondary/50 border border-border/30 hover:bg-accent"
                          )}
                        >
                          <Icon className={cn("h-6 w-6", mood === option.value ? option.color : "text-muted-foreground")} />
                          <span className="text-[10px] text-muted-foreground">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Energy Selection */}
                <div className="mb-6">
                  <p className="text-sm font-medium text-foreground mb-3">Energy Level</p>
                  <div className="flex gap-2">
                    {energyOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setEnergy(option.value)}
                        className={cn(
                          "flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-200",
                          energy === option.value
                            ? "bg-primary/20 border border-primary/40 scale-110"
                            : "bg-secondary/50 border border-border/30 hover:bg-accent"
                        )}
                      >
                        <span className="text-xl">{option.emoji}</span>
                        <span className="text-[10px] text-muted-foreground">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleCheckIn}
                  disabled={!mood || !energy}
                  variant="gradient"
                  className="gap-2"
                >
                  <Sparkles className="h-4 w-4" /> Start My Day
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Welcome + Quote */}
        {!showCheckIn && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-purple-600/10 to-background border border-border/50 p-6 sm:p-8"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_50%)]" />
            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {(() => {
                      const Icon = greetingIcon;
                      return <Icon className="h-7 w-7 text-primary" />;
                    })()}
                    <h1 className="text-2xl sm:text-3xl font-bold font-heading text-foreground">
                      {greeting}, {userName} 👋
                    </h1>
                  </div>
                  <div className="flex items-start gap-2 max-w-2xl">
                    <Quote className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground italic">
                      &ldquo;{quote.text}&rdquo; — {quote.author}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <div className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-full border transition-all",
                      streak > 0 ? "bg-amber-500/10 border-amber-500/20" : "bg-secondary border-border/50"
                    )}>
                      <Flame className={cn("h-5 w-5", streak > 0 ? "text-amber-400" : "text-muted-foreground")} />
                      <span className={cn("text-sm font-semibold", streak > 0 ? "text-amber-400" : "text-muted-foreground")}>
                        {streak > 0 ? `${streak}-day streak` : "No streak yet"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                      <Zap className="h-5 w-5 text-primary" />
                      <span className="text-sm font-semibold text-primary">
                        Level {level}
                      </span>
                    </div>
                    {mood && (
                      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/30">
                        {mood >= 4 ? <Smile className="h-4 w-4 text-emerald-400" /> :
                         mood >= 3 ? <Meh className="h-4 w-4 text-yellow-400" /> :
                         <Frown className="h-4 w-4 text-red-400" />}
                        <span className="text-sm text-muted-foreground">
                          Mood: {moodOptions.find(m => m.value === mood)?.label}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: CheckCircle2, label: "Today's Tasks", value: `${tasksDoneToday}/${totalTodayTasks}`, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
            { icon: Flame, label: "Habits Done", value: `${habitsDoneToday}/${totalTodayHabits}`, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
            { icon: Brain, label: "Focus Score", value: productivityScore > 0 ? `${productivityScore}` : "--", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
            { icon: Gauge, label: "Productivity", value: productivityScore > 0 ? `${productivityScore}%` : "0%", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                className={cn(
                  "rounded-xl border p-4 sm:p-5 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] cursor-pointer",
                  stat.bg, stat.border
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className={cn("h-6 w-6 sm:h-8 sm:w-8", stat.color)} />
                  <Badge variant="secondary" className="text-[10px]">Today</Badge>
                </div>
                <p className="text-xl sm:text-2xl font-bold font-heading text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Today's Focus & Habits */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Focus Goals */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    Today&apos;s Focus
                  </CardTitle>
                  <CardDescription>
                    Your top priorities for today
                  </CardDescription>
                </div>
                {!showFocusInput && (
                  <Button variant="ghost" size="sm" onClick={() => setShowFocusInput(true)}>
                    + Add Goal
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {focusGoals.length === 0 && !showFocusInput ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="mb-3 rounded-full bg-secondary p-3">
                      <Target className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <p className="text-sm font-medium text-foreground">No focus goals yet</p>
                    <p className="text-xs text-muted-foreground mt-1 mb-4">
                      Set 3 priorities to make today productive
                    </p>
                    <Button variant="outline" size="sm" onClick={() => setShowFocusInput(true)}>
                      Add Your First Goal
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {showFocusInput && (
                      <div className="flex gap-2 mb-2">
                        <Input
                          placeholder="What's your focus today?"
                          value={focusText}
                          onChange={(e) => setFocusText(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && addFocusGoal()}
                          autoFocus
                          className="flex-1"
                        />
                        <Button size="sm" onClick={addFocusGoal} disabled={!focusText.trim()}>
                          Add
                        </Button>
                      </div>
                    )}
                    {focusGoals.map((goal, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-border/30 group hover:bg-accent/50 transition-colors cursor-pointer"
                        onClick={() => toggleGoalComplete(i)}
                      >
                        <div className={cn(
                          "h-5 w-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                          goal.startsWith("✓ ")
                            ? "border-emerald-400 bg-emerald-400/20"
                            : "border-muted-foreground"
                        )}>
                          {goal.startsWith("✓ ") && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                        </div>
                        <span className={cn(
                          "text-sm flex-1",
                          goal.startsWith("✓ ") ? "line-through text-muted-foreground" : "text-foreground"
                        )}>
                          {goal.replace(/^✓ /, "")}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Today's Habits */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Today&apos;s Habits</CardTitle>
                  <CardDescription>Track your daily habits</CardDescription>
                </div>
                <Link href="/habits">
                  <Button variant="ghost" size="sm">
                    View all <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {todayHabits.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <div className="mb-4 rounded-full bg-primary/10 p-4">
                      <Sparkles className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">No habits yet</h3>
                    <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                      Create your first habit to start tracking daily progress.
                    </p>
                    <Link href="/habits">
                      <Button className="mt-6" variant="gradient">
                        Create Your First Habit
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {todayHabits.map((habit, i) => {
                      const isDone = habit.logs && habit.logs.length > 0;
                      return (
                        <motion.div
                          key={habit.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.03 }}
                          className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-border/30"
                        >
                          <div
                            className={cn(
                              "h-8 w-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0",
                              isDone ? "bg-emerald-500/20" : "bg-secondary"
                            )}
                          >
                            {habit.icon ? (
                              <span>{habit.icon}</span>
                            ) : (
                              <CheckCircle2 className={cn("h-4 w-4", isDone ? "text-emerald-400" : "text-muted-foreground")} />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={cn(
                              "text-sm font-medium truncate",
                              isDone ? "text-muted-foreground line-through" : "text-foreground"
                            )}>
                              {habit.title}
                            </p>
                            {habit.description && (
                              <p className="text-xs text-muted-foreground truncate">{habit.description}</p>
                            )}
                          </div>
                          <div className={cn(
                            "h-5 w-5 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                            isDone ? "border-emerald-400 bg-emerald-400/20" : "border-muted-foreground"
                          )}>
                            {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Pomodoro Timer */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Brain className="h-4 w-4 text-primary" />
                    Focus Timer
                  </CardTitle>
                  <Badge variant="secondary" className="text-[10px]">Pomodoro</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <PomodoroTimer compact />
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  <CardTitle className="text-sm">AI Insights</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {aiInsights.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Start tracking habits and tasks to receive personalized AI insights.
                  </p>
                ) : (
                  aiInsights.slice(0, 2).map((insight) => (
                    <div
                      key={insight.id}
                      className={cn(
                        "rounded-lg border p-3 text-sm",
                        insight.type === "warning"
                          ? "border-red-500/20 bg-red-500/5"
                          : insight.type === "achievement"
                          ? "border-emerald-500/20 bg-emerald-500/5"
                          : "border-primary/10 bg-primary/5"
                      )}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        {insight.type === "warning" ? (
                          <AlertCircle className="h-3.5 w-3.5 text-red-400" />
                        ) : insight.type === "achievement" ? (
                          <Award className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Brain className="h-3.5 w-3.5 text-primary" />
                        )}
                        <span className="font-medium text-foreground text-xs">{insight.title}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{insight.content}</p>
                    </div>
                  ))
                )}
                {aiInsights.length > 2 && (
                  <Link href="/analytics">
                    <Button variant="ghost" size="sm" className="w-full text-xs">
                      View all insights <ChevronRight className="h-3 w-3 ml-1" />
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>

            {/* Level Progress */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Level Progress</CardTitle>
                  <Badge variant="premium">
                    Lvl {level}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{userXp} XP</span>
                    <span className="text-muted-foreground">{(level + 1) * 100} XP</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: `${(userXp % 100)}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-purple-600"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground text-center mt-2">
                    Complete habits and tasks to earn XP!
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/habits">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <CheckCircle2 className="mr-2 h-4 w-4" /> Log a Habit
                  </Button>
                </Link>
                <Link href="/tasks">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Target className="mr-2 h-4 w-4" /> Add Task
                  </Button>
                </Link>
                <Link href="/goals">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Trophy className="mr-2 h-4 w-4" /> Set a Goal
                  </Button>
                </Link>
                <Link href="/analytics">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <BarChart3 className="mr-2 h-4 w-4" /> View Analytics
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Overdue & Upcoming */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Overdue &amp; Upcoming</CardTitle>
              <CardDescription>Tasks that need your attention</CardDescription>
            </div>
            {overdueTasks.length > 0 && (
              <Badge variant="destructive">{overdueTasks.length} overdue</Badge>
            )}
          </CardHeader>
          <CardContent>
            {overdueTasks.length === 0 && pendingTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="mb-3 rounded-full bg-secondary p-3">
                  <ListChecks className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">
                  No overdue tasks. You&apos;re all caught up! 🎉
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {overdueTasks.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <AlertCircle className="h-3 w-3" /> Overdue ({overdueTasks.length})
                    </h4>
                    <div className="space-y-1.5">
                      {overdueTasks.slice(0, 5).map((task) => (
                        <div key={task.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-red-500/5 border border-red-500/10">
                          <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-foreground truncate">{task.title}</p>
                            <p className="text-xs text-muted-foreground">
                              Due {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No date"}
                            </p>
                          </div>
                          {task.priority && (
                            <Badge
                              variant="outline"
                              className={cn("text-[10px]", priorityColors[task.priority] || "")}
                            >
                              {task.priority}
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {pendingTasks.length > 0 && (
                  <div className="mt-3">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Upcoming ({pendingTasks.length})
                    </h4>
                    <div className="space-y-1.5">
                      {pendingTasks.slice(0, 5).map((task) => (
                        <div key={task.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-secondary/30 border border-border/30">
                          <ListTodo className="h-4 w-4 text-primary flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-foreground truncate">{task.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No deadline"}
                            </p>
                          </div>
                          {task.priority && (
                            <Badge
                              variant="outline"
                              className={cn("text-[10px]", priorityColors[task.priority] || "")}
                            >
                              {task.priority}
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
