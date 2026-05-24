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
    const start = searchParams.get("start");
    const end = searchParams.get("end");

    const logs = await prisma.habitLog.findMany({
      where: {
        userId,
        date: {
          gte: start ? new Date(start) : new Date(new Date().setDate(new Date().getDate() - 30)),
          lte: end ? new Date(end) : new Date(),
        },
      },
      orderBy: { date: "desc" },
    });

    return NextResponse.json({ success: true, data: logs });
  } catch (error) {
    console.error("Fetch logs error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
