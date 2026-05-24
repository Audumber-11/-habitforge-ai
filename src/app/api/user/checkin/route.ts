import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayEnd = new Date(today);
    todayEnd.setHours(23, 59, 59, 999);

    const existing = await prisma.dailyCheckIn.findFirst({
      where: { userId, date: { gte: today, lte: todayEnd } },
    });

    let checkin;
    if (existing) {
      checkin = await prisma.dailyCheckIn.update({
        where: { id: existing.id },
        data: body,
      });
    } else {
      checkin = await prisma.dailyCheckIn.create({
        data: {
          userId,
          date: today,
          ...body,
        },
      });

      // Update streak
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      const yesterdayCheckin = await prisma.dailyCheckIn.findFirst({
        where: { userId, date: { gte: yesterday, lte: new Date(yesterday.setHours(23, 59, 59, 999)) } },
      });

      const user = await prisma.user.findUnique({ where: { id: userId } });
      let newStreak = user?.streak || 0;

      if (yesterdayCheckin || newStreak === 0) {
        newStreak += 1;
      }

      const longestStreak = Math.max(newStreak, user?.longestStreak || 0);

      await prisma.user.update({
        where: { id: userId },
        data: {
          streak: newStreak,
          longestStreak,
          lastCheckInAt: new Date(),
          lastActiveAt: new Date(),
          xp: { increment: 5 },
        },
      });

      await prisma.xPTransaction.create({
        data: { userId, amount: 5, reason: "daily_checkin" },
      });
    }

    return NextResponse.json({ success: true, data: checkin });
  } catch (error) {
    console.error("Check-in error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayEnd = new Date(today);
    todayEnd.setHours(23, 59, 59, 999);

    const checkin = await prisma.dailyCheckIn.findFirst({
      where: { userId, date: { gte: today, lte: todayEnd } },
    });

    return NextResponse.json({ success: true, data: checkin });
  } catch (error) {
    console.error("Fetch check-in error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
