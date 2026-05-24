import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";

export async function GET() {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const groups = await prisma.communityGroup.findMany({
      where: { isPublic: true },
      include: {
        members: {
          include: {
            user: { select: { id: true, name: true, image: true } },
          },
        },
        _count: { select: { members: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    const formatted = groups.map((g) => ({
      ...g,
      memberCount: g._count.members,
    }));

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error("Fetch groups error:", error);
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
    const group = await prisma.communityGroup.create({
      data: {
        ...body,
        members: {
          create: {
            userId,
            role: "ADMIN",
          },
        },
      },
      include: {
        members: true,
        _count: { select: { members: true } },
      },
    });

    return NextResponse.json({
      success: true,
      data: { ...group, memberCount: group._count.members },
    });
  } catch (error) {
    console.error("Create group error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
