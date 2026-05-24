import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();

    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const updateData: Record<string, unknown> = { ...body };

    if (body.status === "DONE" && task.status !== "DONE") {
      updateData.completedAt = new Date();

      // Add XP for completing a task
      await prisma.user.update({
        where: { id: userId },
        data: { xp: { increment: 25 } },
      });

      await prisma.xPTransaction.create({
        data: { userId, amount: 25, reason: "task_completed" },
      });

      // Update daily analytics
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayEnd = new Date(today);
      todayEnd.setHours(23, 59, 59, 999);

      const analytics = await prisma.productivityAnalytics.findFirst({
        where: { userId, date: { gte: today, lte: todayEnd } },
      });

      if (analytics) {
        await prisma.productivityAnalytics.update({
          where: { id: analytics.id },
          data: { tasksCompleted: { increment: 1 }, xpEarned: { increment: 25 } },
        });
      } else {
        await prisma.productivityAnalytics.create({
          data: { userId, date: today, tasksCompleted: 1, xpEarned: 25, score: 0, habitsCompleted: 0, focusMinutes: 0 },
        });
      }
    }

    const updated = await prisma.task.update({
      where: { id },
      data: updateData,
      include: { category: true, subtasks: true },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Update task error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    await prisma.task.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete task error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
