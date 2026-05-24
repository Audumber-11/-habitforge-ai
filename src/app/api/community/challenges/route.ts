import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const challenges = await prisma.challenge.findMany({
      where: { status: "ACTIVE" },
      include: {
        _count: { select: { participants: true } },
        participants: {
          where: { userId },
          include: { user: { select: { id: true, name: true, image: true } } },
        },
      },
      orderBy: { endsAt: "asc" },
      take: 20,
    });

    const formatted = challenges.map((c) => ({
      ...c,
      participantCount: c._count.participants,
      isParticipating: c.participants.length > 0,
    }));

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error("Fetch challenges error:", error);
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
    const challenge = await prisma.challenge.create({
      data: {
        ...body,
        createdById: userId,
        participants: {
          create: { userId },
        },
        progress: {
          create: { userId, progress: 0 },
        },
      },
      include: { _count: { select: { participants: true } } },
    });

    return NextResponse.json({
      success: true,
      data: { ...challenge, participantCount: challenge._count.participants },
    });
  } catch (error) {
    console.error("Create challenge error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
