import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { date, count = 1, note } = await req.json();

    const habit = await prisma.habit.findFirst({
      where: { id, userId },
    });

    if (!habit) {
      return NextResponse.json({ error: "Habit not found" }, { status: 404 });
    }

    const logDate = new Date(date);
    logDate.setHours(0, 0, 0, 0);

    const log = await prisma.habitLog.upsert({
      where: {
        habitId_userId_date: {
          habitId: id,
          userId,
          date: logDate,
        },
      },
      update: {
        count,
        note,
      },
      create: {
        habitId: id,
        userId,
        date: logDate,
        count,
        note,
      },
    });

    // Update streak
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const todayLog = await prisma.habitLog.findFirst({
      where: {
        userId,
        date: today,
      },
    });

    const yesterdayLog = await prisma.habitLog.findFirst({
      where: {
        userId,
        date: yesterday,
      },
    });

    const user = await prisma.user.findUnique({ where: { id: userId } });
    let newStreak = user?.streak || 0;

    if (todayLog) {
      if (yesterdayLog || newStreak === 0) {
        newStreak += 1;
      }
    }

    const longestStreak = Math.max(newStreak, user?.longestStreak || 0);

    await prisma.user.update({
      where: { id: userId },
      data: {
        streak: newStreak,
        longestStreak,
        xp: { increment: 10 },
        lastActiveAt: new Date(),
      },
    });

    // Create XP transaction
    await prisma.xPTransaction.create({
      data: {
        userId,
        amount: 10,
        reason: "habit_completed",
      },
    });

    // Create daily analytics entry
    const todayStart = new Date(today);
    const todayEnd = new Date(today);
    todayEnd.setHours(23, 59, 59, 999);

    const analytics = await prisma.productivityAnalytics.findFirst({
      where: {
        userId,
        date: { gte: todayStart, lte: todayEnd },
      },
    });

    if (analytics) {
      await prisma.productivityAnalytics.update({
        where: { id: analytics.id },
        data: { habitsCompleted: { increment: 1 }, xpEarned: { increment: 10 } },
      });
    } else {
      await prisma.productivityAnalytics.create({
        data: {
          userId,
          date: today,
          habitsCompleted: 1,
          xpEarned: 10,
          score: 0,
          tasksCompleted: 0,
          focusMinutes: 0,
        },
      });
    }

    return NextResponse.json({ success: true, data: log });
  } catch (error) {
    console.error("Log habit error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
