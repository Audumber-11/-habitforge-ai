import { authConfig } from "./auth.config";
import NextAuth from "next-auth";
import prisma from "./db";

export const { auth, handlers, signIn, signOut } = NextAuth(authConfig);

export async function getSession() {
  const session = await auth();
  return session;
}

export async function getCurrentUserId(): Promise<string | null> {
  const session = await auth();
  return session?.user?.id ?? null;
}

export async function getCurrentUser() {
  const userId = await getCurrentUserId();
  if (!userId) return null;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      bio: true,
      timezone: true,
      xp: true,
      level: true,
      streak: true,
      longestStreak: true,
      lastActiveAt: true,
      lastCheckInAt: true,
      theme: true,
    },
  });

  return user;
}

export async function requireAuth() {
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("Unauthorized");
  }
  return userId;
}
