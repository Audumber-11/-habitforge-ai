"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Clock,
  Coffee,
  TrendingUp,
  BarChart3,
  History,
  Gauge,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PomodoroTimer } from "@/components/ui/pomodoro-timer";
import { cn } from "@/lib/utils";

type TabType = "timer" | "history" | "stats";

const sessionHistory = [
  { id: "1", type: "Focus", duration: 25, task: "Review project proposal", completedAt: "10:30 AM" },
  { id: "2", type: "Short Break", duration: 5, task: null, completedAt: "10:55 AM" },
  { id: "3", type: "Focus", duration: 25, task: "Update dashboard UI", completedAt: "11:30 AM" },
  { id: "4", type: "Long Break", duration: 15, task: null, completedAt: "11:55 AM" },
  { id: "5", type: "Focus", duration: 25, task: "Write API documentation", completedAt: "12:30 PM" },
];

export default function FocusPage() {
  const [activeTab, setActiveTab] = useState<TabType>("timer");

  const tabs = [
    { id: "timer" as TabType, label: "Timer", icon: Clock },
    { id: "history" as TabType, label: "History", icon: History },
    { id: "stats" as TabType, label: "Stats", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading text-foreground">Focus Mode</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Stay in the zone with timed focus sessions
            </p>
          </div>
          <div className="flex items-center rounded-lg border border-border bg-secondary p-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                    activeTab === tab.id
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {activeTab === "timer" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Timer */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6 sm:p-8">
                  <PomodoroTimer />
                </CardContent>
              </Card>
            </div>

            {/* Tips & Stats */}
            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Brain className="h-4 w-4 text-primary" />
                    Today&apos;s Focus Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Sessions</span>
                    <span className="text-sm font-semibold text-foreground">5</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Total Focus Time</span>
                    <span className="text-sm font-semibold text-foreground">1h 25m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Tasks Completed</span>
                    <span className="text-sm font-semibold text-foreground">3</span>
                  </div>
                  <div className="h-px bg-border/50" />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Productivity Score</span>
                    <Badge variant="success" className="text-[10px]">85%</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Zap className="h-4 w-4 text-amber-400" />
                    Pro Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <p>• Take a 5-min break after each session</p>
                  <p>• Every 4 sessions, take a longer 15-min break</p>
                  <p>• Remove distractions during focus time</p>
                  <p>• Stay hydrated between sessions</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "history" && (
          <Card>
            <CardHeader>
              <CardTitle>Session History</CardTitle>
              <CardDescription>Your recent focus sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {sessionHistory.map((session, i) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20 border border-border/30 hover:bg-accent/50 transition-colors"
                  >
                    <div className={cn(
                      "h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0",
                      session.type === "Focus" ? "bg-primary/10" : "bg-emerald-500/10"
                    )}>
                      {session.type === "Focus" ? (
                        <Brain className="h-5 w-5 text-primary" />
                      ) : (
                        <Coffee className="h-5 w-5 text-emerald-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{session.type}</p>
                      {session.task && (
                        <p className="text-xs text-muted-foreground truncate">{session.task}</p>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-semibold text-foreground">{session.duration}m</p>
                      <p className="text-xs text-muted-foreground">{session.completedAt}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "stats" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Total Focus Time", value: "12h 30m", sub: "This week", icon: Clock, color: "text-primary", bg: "bg-primary/10" },
              { label: "Avg. Session", value: "24m", sub: "Per focus session", icon: Gauge, color: "text-emerald-400", bg: "bg-emerald-500/10" },
              { label: "Consistency", value: "85%", sub: "Daily focus rate", icon: TrendingUp, color: "text-amber-400", bg: "bg-amber-500/10" },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className={cn("border", stat.bg)}>
                    <CardContent className="p-5">
                      <Icon className={cn("h-8 w-8 mb-3", stat.color)} />
                      <p className="text-2xl font-bold font-heading text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                      <p className="text-[10px] text-muted-foreground">{stat.sub}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
