"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  CheckCircle2,
  Circle,
  Flame,
  MoreHorizontal,
  Edit3,
  Trash2,
  Clock,
  Calendar,
  TrendingUp,
  Filter,
  Search,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const sampleHabits = [
  {
    id: "1",
    title: "Morning Meditation",
    description: "10 minutes of mindfulness meditation",
    icon: "🧘",
    color: "#6366f1",
    frequency: "Daily",
    streak: 0,
    timeOfDay: "morning",
  },
  {
    id: "2",
    title: "Read 30 Minutes",
    description: "Read a book for at least 30 minutes",
    icon: "📚",
    color: "#10b981",
    frequency: "Daily",
    streak: 0,
    timeOfDay: "evening",
  },
  {
    id: "3",
    title: "Exercise",
    description: "Work out for at least 45 minutes",
    icon: "💪",
    color: "#f59e0b",
    frequency: "Daily",
    streak: 0,
    timeOfDay: "morning",
  },
  {
    id: "4",
    title: "Drink 8 Glasses of Water",
    description: "Stay hydrated throughout the day",
    icon: "💧",
    color: "#3b82f6",
    frequency: "Daily",
    streak: 0,
    timeOfDay: "anytime",
  },
];

const timeFilters = ["All", "Morning", "Afternoon", "Evening", "Anytime"];

export default function HabitsPage() {
  const [habits] = useState(sampleHabits);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredHabits = habits.filter((h) => {
    if (activeFilter === "All") return true;
    return h.timeOfDay.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold font-heading text-foreground">
              Habits
            </h1>
            <p className="text-muted-foreground mt-1">
              Track and build consistent daily habits
            </p>
          </div>
          <Button variant="gradient" className="gap-2">
            <Plus className="h-4 w-4" /> New Habit
          </Button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Habits", value: "0", icon: CheckCircle2, color: "text-primary" },
            { label: "Today Done", value: "0", icon: Flame, color: "text-amber-400" },
            { label: "Best Streak", value: "0 days", icon: TrendingUp, color: "text-emerald-400" },
            { label: "Completion", value: "0%", icon: Calendar, color: "text-purple-400" },
          ].map((stat, i) => (
            <Card key={i} className="bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <stat.icon className={cn("h-8 w-8", stat.color)} />
                <div>
                  <p className="text-2xl font-bold font-heading text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Time Filters */}
        <div className="flex items-center gap-2">
          {timeFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-accent"
              )}
            >
              {filter}
            </button>
          ))}
          <div className="ml-auto">
            <Button variant="ghost" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Habits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredHabits.map((habit, i) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="group relative overflow-hidden border-border/50 hover:border-border transition-all cursor-pointer">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
                        style={{ backgroundColor: `${habit.color}20` }}
                      >
                        {habit.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{habit.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{habit.description}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <Badge variant="secondary" className="text-xs">
                            <Clock className="mr-1 h-3 w-3" />
                            {habit.timeOfDay}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {habit.frequency}
                          </Badge>
                          <span className="flex items-center gap-1 text-xs text-amber-400">
                            <Flame className="h-3 w-3" /> {habit.streak}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon-sm">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      </Button>
                      <Button variant="ghost" size="icon-sm">
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon-sm">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>

                  {/* Today's progress indicator */}
                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: "0%", backgroundColor: habit.color }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">0/{habit.frequency === "Daily" ? 1 : 3}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty state if no habits match filter */}
        {filteredHabits.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 rounded-full bg-secondary p-4">
              <CheckCircle2 className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">No habits found</h3>
            <p className="text-sm text-muted-foreground mt-2">
              {activeFilter === "All"
                ? "Create your first habit to start tracking"
                : `No ${activeFilter.toLowerCase()} habits yet`}
            </p>
            <Button className="mt-6" variant="gradient">
              <Plus className="mr-2 h-4 w-4" /> Create Habit
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
