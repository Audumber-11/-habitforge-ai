"use client";

import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/ui-store";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  Target,
  BarChart3,
  Users,
  Settings,
  Sparkles,
  Flame,
  Trophy,
  ChevronLeft,
  Menu,
  LogOut,
  Clock,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { signOut, useSession } from "next-auth/react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/habits", label: "Habits", icon: CheckSquare },
  { href: "/tasks", label: "Tasks", icon: Target },
  { href: "/goals", label: "Goals", icon: Trophy },
  { href: "/focus", label: "Focus Mode", icon: Clock },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/community", label: "Community", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { data: session } = useSession();

  return (
    <>
      {/* Mobile overlay */}
      {!sidebarCollapsed && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-full flex-col border-r border-border/50 bg-sidebar transition-all duration-300 ease-in-out",
          sidebarCollapsed ? "w-[72px]" : "w-[260px]"
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-border/50 px-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-600">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span
              className={cn(
                "text-lg font-bold font-heading text-foreground transition-opacity duration-200",
                sidebarCollapsed && "opacity-0 w-0 overflow-hidden"
              )}
            >
              HabitForge
            </span>
          </div>
          <button
            onClick={toggleSidebar}
            className="hidden md:flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          >
            <ChevronLeft
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                sidebarCollapsed && "rotate-180"
              )}
            />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-3 sidebar-scroll">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-primary/20 to-purple-600/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 flex-shrink-0 transition-transform duration-200",
                    isActive && "scale-110"
                  )}
                />
                <span
                  className={cn(
                    "transition-opacity duration-200",
                    sidebarCollapsed && "opacity-0 w-0 overflow-hidden"
                  )}
                >
                  {item.label}
                </span>
                {isActive && (
                  <div className="ml-auto h-2 w-2 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Streak display */}
        <div
          className={cn(
            "mx-3 mb-2 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-600/10 border border-amber-500/20 p-3 transition-all duration-200",
            sidebarCollapsed && "p-2 flex justify-center"
          )}
        >
          <div className="flex items-center gap-3">
            <Flame className="h-6 w-6 text-amber-400" />
            {!sidebarCollapsed && (
              <div>
                <p className="text-sm font-semibold text-amber-400">0-day streak</p>
                <p className="text-xs text-muted-foreground">Keep going!</p>
              </div>
            )}
          </div>
        </div>

        {/* User section */}
        <div className="border-t border-border/50 p-3">
          <div className="flex items-center gap-3">
            <Avatar
              name={session?.user?.name || "User"}
              image={session?.user?.image}
              size="sm"
            />
            {!sidebarCollapsed && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-foreground truncate">
                  {session?.user?.name || "User"}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  Level 1 · 0 XP
                </p>
              </div>
            )}
            {!sidebarCollapsed && (
              <button
                onClick={() => signOut()}
                className="h-8 w-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-destructive transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
