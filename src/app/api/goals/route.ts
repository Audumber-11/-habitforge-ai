import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const goals = await prisma.goal.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        milestones: { orderBy: { createdAt: "asc" } },
      },
    });

    return NextResponse.json({ success: true, data: goals });
  } catch (error) {
    console.error("Fetch goals error:", error);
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
    const goal = await prisma.goal.create({
      data: { ...body, userId },
      include: { milestones: true },
    });

    return NextResponse.json({ success: true, data: goal });
  } catch (error) {
    console.error("Create goal error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
