"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Target,
  CheckCircle2,
  Circle,
  Calendar,
  Flag,
  TrendingUp,
  MoreHorizontal,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const categories = ["All", "Personal", "Career", "Health", "Learning", "Finance"];

const sampleGoals = [
  {
    id: "1",
    title: "Learn TypeScript Advanced",
    description: "Master advanced TypeScript patterns and generics",
    category: "Learning",
    progress: 35,
    deadline: "Dec 2024",
    milestones: [
      { title: "Complete basics", done: true },
      { title: "Generics mastery", done: false },
      { title: "Build a project", done: false },
    ],
  },
  {
    id: "2",
    title: "Run a Marathon",
    description: "Train and complete a full marathon",
    category: "Health",
    progress: 15,
    deadline: "Jun 2025",
    milestones: [
      { title: "Run 5K", done: true },
      { title: "Run 10K", done: false },
      { title: "Run Half Marathon", done: false },
    ],
  },
];

export default function GoalsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-5xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold font-heading text-foreground">Goals</h1>
            <p className="text-muted-foreground mt-1">Track your long-term goals and milestones</p>
          </div>
          <Button variant="gradient" className="gap-2">
            <Plus className="h-4 w-4" /> New Goal
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Active Goals", value: "2", icon: Target, color: "text-primary" },
            { label: "Completed", value: "0", icon: CheckCircle2, color: "text-emerald-400" },
            { label: "Avg Progress", value: "25%", icon: TrendingUp, color: "text-amber-400" },
          ].map((stat, i) => (
            <Card key={i} className="bg-card/50">
              <CardContent className="p-4 flex items-center gap-3">
                <stat.icon className={cn("h-8 w-8", stat.color)} />
                <div>
                  <p className="text-2xl font-bold font-heading">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-accent"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sampleGoals.map((goal, i) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="group hover:border-border/80 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{goal.title}</CardTitle>
                      <CardDescription className="mt-1">{goal.description}</CardDescription>
                    </div>
                    <Badge variant="secondary">{goal.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{goal.progress}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-purple-600 transition-all duration-500"
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" /> {goal.deadline}
                    </span>
                    <span className="flex items-center gap-1">
                      <Flag className="h-4 w-4" /> {goal.milestones.filter((m) => m.done).length}/{goal.milestones.length}
                    </span>
                  </div>
                  <div className="space-y-2 pt-2 border-t border-border/50">
                    {goal.milestones.map((ms, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm">
                        {ms.done ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                        ) : (
                          <Circle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        )}
                        <span className={cn(ms.done && "line-through text-muted-foreground")}>
                          {ms.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
