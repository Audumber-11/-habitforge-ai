import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const insights = await prisma.aIInsight.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return NextResponse.json({ success: true, data: insights });
  } catch (error) {
    console.error("Fetch insights error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { type, title, content } = await req.json();

    const insight = await prisma.aIInsight.create({
      data: {
        userId,
        type: type || "insight",
        title,
        content,
      },
    });

    return NextResponse.json({ success: true, data: insight });
  } catch (error) {
    console.error("Create insight error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, read } = await req.json();

    const insight = await prisma.aIInsight.findFirst({
      where: { id, userId },
    });

    if (!insight) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const updated = await prisma.aIInsight.update({
      where: { id },
      data: { read },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Update insight error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
