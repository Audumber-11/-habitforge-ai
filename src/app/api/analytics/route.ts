import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const period = searchParams.get("period") || "week";
    const startDate = new Date();
    const endDate = new Date();

    switch (period) {
      case "week":
        startDate.setDate(startDate.getDate() - 7);
        break;
      case "month":
        startDate.setMonth(startDate.getMonth() - 1);
        break;
      case "year":
        startDate.setFullYear(startDate.getFullYear() - 1);
        break;
      default:
        startDate.setDate(startDate.getDate() - 7);
    }

    const analytics = await prisma.productivityAnalytics.findMany({
      where: {
        userId,
        date: { gte: startDate, lte: endDate },
      },
      orderBy: { date: "asc" },
    });

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        xp: true,
        level: true,
        streak: true,
        longestStreak: true,
      },
    });

    // Calculate totals
    const totals = analytics.reduce(
      (acc, curr) => ({
        tasksCompleted: acc.tasksCompleted + curr.tasksCompleted,
        habitsCompleted: acc.habitsCompleted + curr.habitsCompleted,
        focusMinutes: acc.focusMinutes + curr.focusMinutes,
        xpEarned: acc.xpEarned + curr.xpEarned,
        totalScore: acc.totalScore + curr.score,
      }),
      { tasksCompleted: 0, habitsCompleted: 0, focusMinutes: 0, xpEarned: 0, totalScore: 0 }
    );

    return NextResponse.json({
      success: true,
      data: {
        daily: analytics,
        totals,
        averageScore: analytics.length > 0 ? Math.round(totals.totalScore / analytics.length) : 0,
        user,
      },
    });
  } catch (error) {
    console.error("Fetch analytics error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
