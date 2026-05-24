import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const habits = await prisma.habit.findMany({
      where: { userId, active: true },
      orderBy: { createdAt: "desc" },
      include: {
        logs: {
          where: {
            date: {
              gte: new Date(new Date().setHours(0, 0, 0, 0)),
              lte: new Date(new Date().setHours(23, 59, 59, 999)),
            },
          },
        },
      },
    });

    return NextResponse.json({ success: true, data: habits });
  } catch (error) {
    console.error("Fetch habits error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const habit = await prisma.habit.create({
      data: {
        ...body,
        userId,
      },
    });

    return NextResponse.json({ success: true, data: habit });
  } catch (error) {
    console.error("Create habit error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
