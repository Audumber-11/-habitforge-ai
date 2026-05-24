import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";

const INSIGHT_TEMPLATES = {
  habit_consistency: {
    good: [
      "Great consistency! You've completed {habits_completed} habits this week. Keep up the momentum!",
      "Your habit completion rate is {completion_rate}% this week — that's impressive discipline!",
      "You're building strong routines. {habits_completed} habits logged this week shows real dedication.",
    ],
    needs_improvement: [
      "You've completed {habits_completed} of {total_habits} habits this week. Try focusing on one habit at a time.",
      "Your consistency could improve. Try setting a fixed time for your habits each day.",
      "Small steps lead to big changes. Focus on completing just one habit consistently this week.",
    ],
    warning: [
      "Warning: You've missed {missed_days} days of habit tracking this week. Let's get back on track!",
      "Your habit streak is at risk! Log at least one habit today to keep it alive.",
      "Don't break the chain! You're just {streak_gap} days away from your longest streak.",
    ],
  },
  productivity: {
    high: [
      "Your productivity score of {score} is excellent! You're in the top 25% of users.",
      "Incredible focus! You've logged {focus_minutes} minutes of focused work this week.",
      "You've completed {tasks_done} tasks this week — that's {tasks_over_avg} more than your weekly average!",
    ],
    medium: [
      "Your productivity score is {score}. Try the Pomodoro technique to boost your focus.",
      "You're making steady progress. Aim to complete {tasks_suggestion} more tasks tomorrow.",
      "Good work this week! Try batching similar tasks together to save mental energy.",
    ],
    low: [
      "Start small! Break down your tasks into smaller chunks to make progress easier.",
      "Your productivity score is {score}. Even 5 minutes of focused work is a win!",
      "Try the '2-minute rule': if a task takes less than 2 minutes, do it immediately.",
    ],
  },
  streak: {
    milestone: [
      "🎉 {days}-day streak! You're a habit-forging machine!",
      "Amazing! {days} consecutive days of productivity. You're unstoppable!",
      "🔥 {days}-day streak and counting! Your consistency is inspiring.",
    ],
    recovery: [
      "Almost there! You're just {days_away} days from beating your personal best!",
      "Your current streak of {days} days is building momentum. Keep going!",
      "You're on a roll! {days} days and growing stronger.",
    ],
  },
  burnout_prevention: [
    "You've logged {consecutive_days} consecutive days of activity. Remember to take breaks!",
    "Your focus time has increased {focus_increase}% this week. Make sure to rest adequately.",
    "Taking a day off doesn't mean losing progress. Recovery is part of growth.",
  ],
  schedule_optimization: [
    "You're most productive in the {best_time}. Schedule important tasks during this time.",
    "Your focus quality drops after {hours_active} hours of active work. Take more frequent breaks.",
    "Consider moving your habits to the {suggested_time} — that's when you complete them most consistently.",
  ],
};

function getRandomTemplate(templates: string[]): string {
  return templates[Math.floor(Math.random() * templates.length)];
}

function fillTemplate(template: string, data: Record<string, number | string>): string {
  return template.replace(/\{(.+?)\}/g, (_, key) => {
    const val = data[key];
    return val !== undefined ? String(val) : `{${key}}`;
  });
}

function generateMorningGreeting(name: string | null): string {
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
  const namePart = name ? ` ${name}` : "";

  const greetings = [
    `Good ${timeGreeting},${namePart}! Ready to make today count?`,
    `Rise and shine${namePart}! Another day of growth awaits.`,
    `Good ${timeGreeting},${namePart}! Let's forge some habits today.`,
    `Welcome back${namePart}! Today's a fresh start.`,
    `${timeGreeting === "morning" ? "Good morning! ☀️" : "Hey there!"}${namePart ? ` ${name},` : ""} let's make it productive!`,
  ];

  return greetings[Math.floor(Math.random() * greetings.length)];
}

function generateMotivationalQuote(): { text: string; author: string } {
  const quotes = [
    { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma" },
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
    { text: "You don't have to be extreme, just consistent.", author: "Unknown" },
    { text: "The chains of habit are too weak to be felt until they are too strong to be broken.", author: "Samuel Johnson" },
    { text: "Your habits shape your future. Choose them wisely.", author: "Unknown" },
    { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
    { text: "Motivation gets you started. Habit keeps you going.", author: "Jim Ryun" },
    { text: "The best time to start was yesterday. The next best time is now.", author: "Unknown" },
    { text: "Be the architect of your habits, not the victim of your routines.", author: "Unknown" },
  ];
  return quotes[Math.floor(Math.random() * quotes.length)];
}

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, streak: true, longestStreak: true, xp: true, level: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Gather analytics data
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [habits, tasks, analytics, checkIns, lastInsight] = await Promise.all([
      prisma.habit.findMany({ where: { userId, active: true } }),
      prisma.task.findMany({ where: { userId, status: { not: "ARCHIVED" } } }),
      prisma.productivityAnalytics.findMany({
        where: { userId, date: { gte: weekAgo } },
        orderBy: { date: "asc" },
      }),
      prisma.dailyCheckIn.findMany({
        where: { userId, date: { gte: weekAgo } },
        orderBy: { date: "desc" },
      }),
      prisma.aIInsight.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    // Check if we should generate fresh insights (only if last insight is older than 4 hours)
    const shouldGenerate = !lastInsight ||
      (new Date().getTime() - lastInsight.createdAt.getTime()) > 4 * 60 * 60 * 1000;

    if (!shouldGenerate) {
      const existingInsights = await prisma.aIInsight.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 5,
      });
      return NextResponse.json({
        success: true,
        data: {
          greeting: generateMorningGreeting(user.name),
          quote: generateMotivationalQuote(),
          streak: user.streak,
          longestStreak: user.longestStreak,
          insights: existingInsights.map(i => ({
            id: i.id,
            type: i.type as "insight" | "recommendation" | "warning" | "achievement",
            title: i.title,
            content: i.content,
            createdAt: i.createdAt,
          })),
          stats: {
            totalHabits: habits.length,
            tasksCompleted: analytics.reduce((sum, a) => sum + a.tasksCompleted, 0),
            habitsCompleted: analytics.reduce((sum, a) => sum + a.habitsCompleted, 0),
            focusMinutes: analytics.reduce((sum, a) => sum + a.focusMinutes, 0),
            averageScore: analytics.length > 0
              ? Math.round(analytics.reduce((sum, a) => sum + a.score, 0) / analytics.length)
              : 0,
          },
        },
      });
    }

    // Generate new insights
    const insights: Array<{ type: string; title: string; content: string }> = [];

    // Habit consistency check
    const weekHabitsCompleted = analytics.reduce((sum, a) => sum + a.habitsCompleted, 0);
    const totalHabitsPossible = habits.length * 7;
    const completionRate = totalHabitsPossible > 0
      ? Math.round((weekHabitsCompleted / totalHabitsPossible) * 100)
      : 0;

    if (completionRate >= 70) {
      insights.push({
        type: "achievement",
        title: "Habit Mastery",
        content: fillTemplate(
          getRandomTemplate(INSIGHT_TEMPLATES.habit_consistency.good),
          { habits_completed: weekHabitsCompleted, completion_rate: completionRate }
        ),
      });
    } else if (completionRate >= 40) {
      insights.push({
        type: "insight",
        title: "Consistency Check",
        content: fillTemplate(
          getRandomTemplate(INSIGHT_TEMPLATES.habit_consistency.needs_improvement),
          { habits_completed: weekHabitsCompleted, total_habits: totalHabitsPossible }
        ),
      });
    } else if (habits.length > 0) {
      insights.push({
        type: "warning",
        title: "Habit Streak at Risk",
        content: fillTemplate(
          getRandomTemplate(INSIGHT_TEMPLATES.habit_consistency.warning),
          { missed_days: 7 - weekHabitsCompleted, streak_gap: user.longestStreak - user.streak }
        ),
      });
    }

    // Productivity analysis
    const avgScore = analytics.length > 0
      ? Math.round(analytics.reduce((sum, a) => sum + a.score, 0) / analytics.length)
      : 0;
    const totalFocus = analytics.reduce((sum, a) => sum + a.focusMinutes, 0);
    const tasksDone = analytics.reduce((sum, a) => sum + a.tasksCompleted, 0);

    if (avgScore >= 75) {
      insights.push({
        type: "achievement",
        title: "Top Performer",
        content: fillTemplate(
          getRandomTemplate(INSIGHT_TEMPLATES.productivity.high),
          { score: avgScore, focus_minutes: totalFocus, tasks_done: tasksDone, tasks_over_avg: Math.max(0, tasksDone - 10) }
        ),
      });
    } else if (avgScore >= 40) {
      insights.push({
        type: "recommendation",
        title: "Productivity Tip",
        content: fillTemplate(
          getRandomTemplate(INSIGHT_TEMPLATES.productivity.medium),
          { score: avgScore, tasks_suggestion: Math.max(3, 10 - tasksDone) }
        ),
      });
    } else {
      insights.push({
        type: "recommendation",
        title: "Getting Started",
        content: fillTemplate(
          getRandomTemplate(INSIGHT_TEMPLATES.productivity.low),
          { score: avgScore }
        ),
      });
    }

    // Streak analysis
    if (user.streak >= 7 && user.streak % 7 === 0) {
      insights.push({
        type: "achievement",
        title: "Milestone Streak!",
        content: fillTemplate(
          getRandomTemplate(INSIGHT_TEMPLATES.streak.milestone),
          { days: user.streak }
        ),
      });
    } else if (user.streak >= 3) {
      insights.push({
        type: "achievement",
        title: "Building Momentum",
        content: fillTemplate(
          getRandomTemplate(INSIGHT_TEMPLATES.streak.recovery),
          { days: user.streak, days_away: Math.max(0, user.longestStreak - user.streak) }
        ),
      });
    }

    // Check for burnout risk
    const consecutiveActiveDays = analytics.filter(a => a.score > 0).length;
    if (consecutiveActiveDays >= 6 && totalFocus > 600) {
      insights.push({
        type: "warning",
        title: "Burnout Prevention",
        content: fillTemplate(
          getRandomTemplate(INSIGHT_TEMPLATES.burnout_prevention),
          { consecutive_days: consecutiveActiveDays, focus_increase: 20 }
        ),
      });
    }

    // Save insights to database
    const savedInsights = [];
    for (const insight of insights) {
      const saved = await prisma.aIInsight.create({
        data: {
          userId,
          type: insight.type,
          title: insight.title,
          content: insight.content,
        },
      });
      savedInsights.push(saved);
    }

    return NextResponse.json({
      success: true,
      data: {
        greeting: generateMorningGreeting(user.name),
        quote: generateMotivationalQuote(),
        streak: user.streak,
        longestStreak: user.longestStreak,
        insights: savedInsights.map(i => ({
          id: i.id,
          type: i.type as "insight" | "recommendation" | "warning" | "achievement",
          title: i.title,
          content: i.content,
          createdAt: i.createdAt,
        })),
        stats: {
          totalHabits: habits.length,
          tasksCompleted: tasksDone,
          habitsCompleted: weekHabitsCompleted,
          focusMinutes: totalFocus,
          averageScore: avgScore,
        },
      },
    });
  } catch (error) {
    console.error("Generate insights error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
