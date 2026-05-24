"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Brain,
  BarChart3,
  Download,
  Flame,
  Target,
  Award,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Link from "next/link";

// Inline Sparkline chart (svg-based, no dependencies needed)
function SparklineChart({ data, color = "rgb(99,102,241)", height = 60 }: { data: number[]; color?: string; height?: number }) {
  if (data.length === 0) return null;
  const width = 160;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const padding = 4;
  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((d - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width={width} height={height} className="w-full" viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon
        points={`${padding},${height - padding} ${points} ${width - padding},${height - padding}`}
        fill={`url(#grad-${color})`}
      />
    </svg>
  );
}

// Bar Chart component
function BarChart({ data, labels, height = 200, color = "rgb(99,102,241)", showValues = false }: {
  data: number[]; labels: string[]; height?: number; color?: string; showValues?: boolean;
}) {
  const max = Math.max(...data, 1);

  return (
    <div className="relative" style={{ height }}>
      {/* Y-axis grid lines */}
      {[0, 25, 50, 75, 100].map((pct) => (
        <div
          key={pct}
          className="absolute left-0 right-0 border-t border-border/20"
          style={{ bottom: `${pct}%` }}
        >
          <span className="absolute -top-3 left-0 text-[10px] text-muted-foreground">{Math.round(max * (100 - pct) / 100)}</span>
        </div>
      ))}
      {/* Bars */}
      <div className="absolute inset-0 flex items-end">
        {data.map((d, i) => {
          const pct = (d / max) * 100;
          return (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full px-0.5">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${pct}%` }}
                transition={{ duration: 0.6, delay: i * 0.03 }}
                className="w-full rounded-t-sm transition-all hover:opacity-80 cursor-pointer relative group"
                style={{ backgroundColor: color, minHeight: d > 0 ? 2 : 0 }}
              >
                {showValues && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-medium text-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {d}
                  </div>
                )}
              </motion.div>
              <span className="text-[9px] text-muted-foreground mt-1 truncate w-full text-center">
                {labels[i]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Doughnut chart
function DoughnutChart({ data, labels, colors, size = 160 }: {
  data: number[]; labels: string[]; colors: string[]; size?: number;
}) {
  const total = data.reduce((a, b) => a + b, 0);
  if (total === 0) {
    return (
      <div className="flex flex-col items-center py-8">
        <p className="text-sm text-muted-foreground">No data yet</p>
      </div>
    );
  }
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox="0 0 120 120" className="-rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="15" />
        {data.map((d, i) => {
          const pct = d / total;
          const dashLength = circumference * pct;
          const dashOffset = -offset;
          offset += dashLength;
          return d > 0 ? (
            <circle
              key={i}
              cx="60" cy="60" r={radius}
              fill="none"
              stroke={colors[i]}
              strokeWidth="15"
              strokeDasharray={`${dashLength} ${circumference - dashLength}`}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              className="transition-all duration-700"
            />
          ) : null;
        })}
      </svg>
      <div className="mt-4 space-y-1.5 w-full">
        {labels.map((label, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors[i] }} />
              <span className="text-muted-foreground">{label}</span>
            </div>
            <span className="font-medium text-foreground">
              {total > 0 ? Math.round((data[i] / total) * 100) : 0}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Heatmap component using real habit log data
function HabitHeatmap({ habitData }: {
  habitData: Array<{ id: string; title: string; logs: Array<{ id: string; date: string; count: number }> }>;
}) {
  const colors = ["bg-zinc-800", "bg-primary/15", "bg-primary/30", "bg-primary/50", "bg-primary/70", "bg-primary"];
  const weeks = 12;

  if (habitData.length === 0) {
    return (
      <div className="flex items-center justify-center py-8">
        <p className="text-sm text-muted-foreground">No habit data yet</p>
      </div>
    );
  }

  // Build a lookup of date strings by habit ID
  const logDatesByHabit = habitData.map(h => ({
    id: h.id,
    title: h.title,
    logDates: new Set(h.logs.map(l => new Date(l.date).toISOString().slice(0, 10))),
  }));

  // Generate last N days
  const today = new Date();
  const totalDays = weeks * 7;
  const days: string[] = [];
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }

  return (
    <div className="space-y-1.5">
      {logDatesByHabit.map((habit) => (
        <div key={habit.id} className="flex items-center gap-2">
          <span className="w-16 text-[10px] text-muted-foreground truncate flex-shrink-0">{habit.title}</span>
          <div className="flex gap-0.5">
            {days.map((dateStr, col) => {
              const hasLog = habit.logDates.has(dateStr);
              const level = hasLog ? 5 : 0;
              return (
                <div
                  key={col}
                  className={cn(
                    "w-[5px] h-[5px] sm:w-[7px] sm:h-[7px] md:w-[9px] md:h-[9px] rounded-[2px] transition-colors",
                    colors[level],
                    level > 0 && "hover:opacity-80 cursor-pointer"
                  )}
                  title={`${dateStr}: ${level > 0 ? "Completed" : "Missed"}`}
                />
              );
            })}
          </div>
        </div>
      ))}
      <div className="flex items-center gap-1 pt-2 justify-end">
        <span className="text-[9px] text-muted-foreground">Less</span>
        {colors.map((c, i) => (
          <div key={i} className={cn("w-2.5 h-2.5 rounded-[2px]", c)} />
        ))}
        <span className="text-[9px] text-muted-foreground">More</span>
      </div>
    </div>
  );
}

// ─── Types ───────────────────────────────────────────────────
interface AnalyticsDay {
  id: string;
  date: string;
  score: number;
  tasksCompleted: number;
  habitsCompleted: number;
  focusMinutes: number;
  xpEarned: number;
}

interface HabitData {
  id: string;
  title: string;
  logs: Array<{ id: string; date: string; count: number }>;
}

interface TaskData {
  id: string;
  title: string;
  type: string;
  status: string;
}

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [loading, setLoading] = useState(true);
  const [dailyData, setDailyData] = useState<AnalyticsDay[]>([]);
  const [habits, setHabits] = useState<HabitData[]>([]);
  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [userData, setUserData] = useState<{ xp: number; level: number; streak: number; longestStreak: number } | null>(null);
  const [aiInsights, setAiInsights] = useState<Array<{
    id: string; type: string; title: string; content: string; createdAt: string;
  }>>([]);

  useEffect(() => {
    setLoading(true);
    const fetchAllData = async () => {
      try {
        const [analyticsRes, habitsRes, tasksRes, insightsRes] = await Promise.all([
          fetch(`/api/analytics?period=${selectedPeriod}`),
          fetch("/api/habits"),
          fetch("/api/tasks"),
          fetch("/api/ai/generate-insights"),
        ]);

        const [analyticsData, habitsData, tasksData, insightsData] = await Promise.all([
          analyticsRes.json(),
          habitsRes.json(),
          tasksRes.json(),
          insightsRes.json(),
        ]);

        if (analyticsData.success) {
          setDailyData(analyticsData.data.daily || []);
          setUserData(analyticsData.data.user || null);
        }

        if (habitsData.success) {
          setHabits(habitsData.data || []);
        }

        if (tasksData.success) {
          setTasks(tasksData.data || []);
        }

        if (insightsData.success) {
          setAiInsights(insightsData.data.insights || []);
        }
      } catch (err) {
        console.error("Failed to load analytics data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [selectedPeriod]);

  // Compute derived stats
  const totalTasksDone = tasks.filter(t => t.status === "DONE").length;
  const totalTasks = tasks.length;
  const tasksCompletionRate = totalTasks > 0 ? Math.round((totalTasksDone / totalTasks) * 100) : 0;

  const weekData = dailyData.filter(d => {
    const diff = new Date().getTime() - new Date(d.date).getTime();
    return diff <= 7 * 24 * 60 * 60 * 1000;
  });

  const monthData = dailyData;

  const dailyScores = weekData.length >= 7
    ? weekData.slice(-7).map(d => d.score)
    : weekData.length > 0
    ? weekData.map(d => d.score)
    : [];

  // Pad to 7 days if needed
  while (dailyScores.length < 7) {
    dailyScores.push(0);
  }

  const totalHabitsCompleted = monthData.reduce((sum, d) => sum + d.habitsCompleted, 0);
  const totalFocusMinutes = monthData.reduce((sum, d) => sum + d.focusMinutes, 0);
  const totalXpEarned = monthData.reduce((sum, d) => sum + d.xpEarned, 0);
  const avgScore = monthData.length > 0
    ? Math.round(monthData.reduce((sum, d) => sum + d.score, 0) / monthData.length)
    : 0;

  // Task type distribution
  const dailyTasksTotal = tasks.filter(t => t.type === "DAILY" && t.status !== "ARCHIVED").length;
  const dailyTasksDone = tasks.filter(t => t.type === "DAILY" && t.status === "DONE").length;
  const weeklyTasksTotal = tasks.filter(t => t.type === "WEEKLY" && t.status !== "ARCHIVED").length;
  const weeklyTasksDone = tasks.filter(t => t.type === "WEEKLY" && t.status === "DONE").length;
  const monthlyTasksTotal = tasks.filter(t => t.type === "MONTHLY" && t.status !== "ARCHIVED").length;
  const monthlyTasksDone = tasks.filter(t => t.type === "MONTHLY" && t.status === "DONE").length;
  const onetimeTasksTotal = tasks.filter(t => t.type === "ONETIME" && t.status !== "ARCHIVED").length;
  const onetimeTasksDone = tasks.filter(t => t.type === "ONETIME" && t.status === "DONE").length;

  const taskDistribution = [
    {
      label: "Daily Tasks",
      value: dailyTasksTotal > 0 ? Math.round((dailyTasksDone / dailyTasksTotal) * 100) : 0,
      color: "bg-primary",
      count: `${dailyTasksDone}/${dailyTasksTotal}`,
    },
    {
      label: "Weekly Tasks",
      value: weeklyTasksTotal > 0 ? Math.round((weeklyTasksDone / weeklyTasksTotal) * 100) : 0,
      color: "bg-emerald-400",
      count: `${weeklyTasksDone}/${weeklyTasksTotal}`,
    },
    {
      label: "Monthly Tasks",
      value: monthlyTasksTotal > 0 ? Math.round((monthlyTasksDone / monthlyTasksTotal) * 100) : 0,
      color: "bg-amber-400",
      count: `${monthlyTasksDone}/${monthlyTasksTotal}`,
    },
    {
      label: "One-time Tasks",
      value: onetimeTasksTotal > 0 ? Math.round((onetimeTasksDone / onetimeTasksTotal) * 100) : 0,
      color: "bg-purple-400",
      count: `${onetimeTasksDone}/${onetimeTasksTotal}`,
    },
  ];

  // Time distribution (from daily data — morning vs afternoon vs evening)
  const timeBuckets = dailyData.filter(d => d.score > 0).reduce(
    (acc, d) => {
      const hour = new Date(d.date).getHours();
      if (hour < 12) acc.morning += d.score;
      else if (hour < 17) acc.afternoon += d.score;
      else if (hour < 21) acc.evening += d.score;
      else acc.night += d.score;
      return acc;
    },
    { morning: 0, afternoon: 0, evening: 0, night: 0 }
  );

  const distributionTotal = Object.values(timeBuckets).reduce((a, b) => a + b, 0);
  const distributionData = distributionTotal > 0
    ? [
        { label: "Morning", value: Math.round((timeBuckets.morning / distributionTotal) * 100), color: "#58a6ff" },
        { label: "Afternoon", value: Math.round((timeBuckets.afternoon / distributionTotal) * 100), color: "#a2c9ff" },
        { label: "Evening", value: Math.round((timeBuckets.evening / distributionTotal) * 100), color: "#ffba42" },
        { label: "Night", value: Math.round((timeBuckets.night / distributionTotal) * 100), color: "#353940" },
      ]
    : [];

  // Best day computation
  const bestDay = monthData.length > 0
    ? monthData.reduce((best, curr) => (curr.score > best.score ? curr : best), monthData[0])
    : null;
  const bestDayName = bestDay
    ? new Date(bestDay.date).toLocaleDateString("en-US", { weekday: "long" })
    : "--";

  // Weekly growth
  const lastWeek = dailyData.filter(d => {
    const diff = new Date().getTime() - new Date(d.date).getTime();
    return diff <= 7 * 24 * 60 * 60 * 1000 && diff > 0;
  });
  const prevWeek = dailyData.filter(d => {
    const diff = new Date().getTime() - new Date(d.date).getTime();
    return diff <= 14 * 24 * 60 * 60 * 1000 && diff > 7 * 24 * 60 * 60 * 1000;
  });
  const lastWeekAvg = lastWeek.length > 0
    ? Math.round(lastWeek.reduce((s, d) => s + d.score, 0) / lastWeek.length)
    : 0;
  const prevWeekAvg = prevWeek.length > 0
    ? Math.round(prevWeek.reduce((s, d) => s + d.score, 0) / prevWeek.length)
    : 0;
  const weeklyGrowth = prevWeekAvg > 0
    ? `+${Math.round(((lastWeekAvg - prevWeekAvg) / prevWeekAvg) * 100)}%`
    : lastWeekAvg > 0 ? "New" : "--";

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading text-foreground">Analytics</h1>
            <p className="text-sm text-muted-foreground mt-1">Track your productivity and progress over time</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-lg border border-border bg-secondary p-1">
              {["week", "month", "year"].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-xs font-medium transition-all capitalize",
                    selectedPeriod === period
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {period}
                </button>
              ))}
            </div>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-3.5 w-3.5" /> Export
            </Button>
          </div>
        </motion.div>

        {/* Score Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: "Avg. Productivity", value: `${avgScore}`, suffix: "%", icon: Brain, color: "text-primary", change: weeklyGrowth, positive: !weeklyGrowth.startsWith("-") && weeklyGrowth !== "--" },
            { label: "Tasks Done", value: `${totalTasksDone}`, suffix: `/${totalTasks}`, icon: BarChart3, color: "text-emerald-400", change: `${tasksCompletionRate}%`, positive: tasksCompletionRate >= 50 },
            { label: "Habit Consistency", value: `${totalHabitsCompleted}`, suffix: "", icon: Activity, color: "text-amber-400", change: habits.length > 0 ? `${Math.round((totalHabitsCompleted / (habits.length * monthData.length || 1)) * 100)}%` : "0%", positive: true },
            { label: "Focus Hours", value: `${(totalFocusMinutes / 60).toFixed(1)}`, suffix: "h", icon: TrendingUp, color: "text-purple-400", change: `${totalFocusMinutes}m`, positive: true },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-center justify-between mb-3">
                      <Icon className={cn("h-5 w-5", stat.color)} />
                      <span className={cn(
                        "flex items-center gap-1 text-[11px] font-medium",
                        stat.positive ? "text-emerald-400" : "text-red-400"
                      )}>
                        {stat.positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold font-heading text-foreground">
                      {stat.value}<span className="text-xs text-muted-foreground">{stat.suffix}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Productivity Trend */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Productivity Trend</CardTitle>
                  <CardDescription>Your productivity over time</CardDescription>
                </div>
                <SparklineChart data={dailyScores} color="rgb(99,102,241)" />
              </div>
            </CardHeader>
            <CardContent>
              {dailyScores.every(s => s === 0) ? (
                <div className="h-[200px] flex items-center justify-center">
                  <p className="text-sm text-muted-foreground">No data for this period</p>
                </div>
              ) : (
                <div className="h-[200px]">
                  <BarChart
                    data={dailyScores}
                    labels={weekDays.slice(0, dailyScores.length)}
                    height={180}
                    color="rgb(99,102,241)"
                    showValues
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Time Distribution */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Time Distribution</CardTitle>
              <CardDescription>When you&apos;re most productive</CardDescription>
            </CardHeader>
            <CardContent>
              <DoughnutChart
                data={distributionData.map(d => d.value)}
                labels={distributionData.map(d => d.label)}
                colors={distributionData.map(d => d.color)}
                size={160}
              />
            </CardContent>
          </Card>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Habit Heatmap */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Habit Heatmap</CardTitle>
                  <CardDescription>Consistency overview</CardDescription>
                </div>
                <Badge variant="secondary" className="text-[10px]">Last 12 weeks</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <HabitHeatmap habitData={habits} />
            </CardContent>
          </Card>

          {/* Task Completion Rate */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Completion Rate</CardTitle>
              <CardDescription>By task type</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {taskDistribution.every(t => t.value === 0 && t.count === "0/0") ? (
                <div className="flex items-center justify-center py-8">
                  <p className="text-sm text-muted-foreground">No tasks yet</p>
                </div>
              ) : (
                taskDistribution.map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-muted-foreground">{item.label} ({item.count})</span>
                      <span className="font-medium text-foreground">{item.value}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={cn("h-full rounded-full transition-all duration-500", item.color)}
                      />
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Performance Overview */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Performance Overview</CardTitle>
            <CardDescription>Your achievements this period</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Target, label: "Best Day", value: bestDayName, sub: bestDay ? `Score: ${bestDay.score}` : "--" },
                { icon: Flame, label: "Longest Streak", value: userData ? `${userData.longestStreak} days` : "--", sub: userData ? `Current: ${userData.streak}` : "--" },
                { icon: Award, label: "XP Earned", value: `${totalXpEarned}`, sub: userData ? `Level ${userData.level}` : "--" },
                { icon: TrendingUp, label: "Weekly Growth", value: weeklyGrowth, sub: "vs last week" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="rounded-lg border border-border/30 bg-card/50 p-4">
                    <Icon className="h-5 w-5 text-primary mb-2" />
                    <p className="text-[11px] text-muted-foreground mb-0.5">{item.label}</p>
                    <p className="text-lg font-bold font-heading text-foreground">{item.value}</p>
                    <p className="text-[10px] text-muted-foreground">{item.sub}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <CardTitle>AI Insights &amp; Recommendations</CardTitle>
              <CardDescription className="ml-2">Personalized for your productivity</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {aiInsights.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                Start tracking habits and tasks to receive personalized AI insights.
              </p>
            ) : (
              <div className="space-y-4">
                {aiInsights.map((insight) => (
                  <div key={insight.id} className={cn(
                    "rounded-lg border p-4 transition-all hover:border-border/60",
                    insight.type === "warning" ? "border-red-500/20 bg-red-500/5" :
                    insight.type === "achievement" ? "border-emerald-500/20 bg-emerald-500/5" :
                    insight.type === "recommendation" ? "border-amber-500/20 bg-amber-500/5" :
                    "border-primary/10 bg-primary/5"
                  )}>
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        "rounded-full p-2 flex-shrink-0",
                        insight.type === "warning" ? "bg-red-500/10" :
                        insight.type === "achievement" ? "bg-emerald-500/10" :
                        insight.type === "recommendation" ? "bg-amber-500/10" :
                        "bg-primary/10"
                      )}>
                        {insight.type === "warning" ? <AlertCircle className="h-4 w-4 text-red-400" /> :
                         insight.type === "achievement" ? <Award className="h-4 w-4 text-emerald-400" /> :
                         insight.type === "recommendation" ? <Brain className="h-4 w-4 text-amber-400" /> :
                         <Sparkles className="h-4 w-4 text-primary" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{insight.title}</p>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{insight.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
