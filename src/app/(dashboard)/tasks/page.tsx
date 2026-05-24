"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  List,
  Columns3,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle2,
  Circle,
  ArrowUp,
  Trash2,
  Edit3,
  GripVertical,
  Search,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type ViewMode = "list" | "kanban" | "calendar";

const sampleTasks = [
  { id: "1", title: "Review project proposal", status: "TODO" as const, priority: "HIGH" as const, category: "Work", dueDate: "Today" },
  { id: "2", title: "Update team dashboard", status: "IN_PROGRESS" as const, priority: "MEDIUM" as const, category: "Work", dueDate: "Tomorrow" },
  { id: "3", title: "Buy groceries", status: "TODO" as const, priority: "LOW" as const, category: "Personal", dueDate: "Today" },
  { id: "4", title: "Morning workout", status: "DONE" as const, priority: "HIGH" as const, category: "Health", dueDate: "Today" },
  { id: "5", title: "Read chapter 5", status: "TODO" as const, priority: "LOW" as const, category: "Learning", dueDate: "This week" },
  { id: "6", title: "Fix login bug", status: "IN_PROGRESS" as const, priority: "URGENT" as const, category: "Work", dueDate: "Today" },
];

const priorityColors = {
  URGENT: "text-red-400 bg-red-500/10 border-red-500/20",
  HIGH: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  MEDIUM: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  LOW: "text-muted-foreground bg-secondary border-border",
};

const statusColumns = ["TODO", "IN_PROGRESS", "DONE"] as const;

export default function TasksPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [tasks] = useState(sampleTasks);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold font-heading text-foreground">Tasks</h1>
            <p className="text-muted-foreground mt-1">Manage your daily, weekly, and monthly tasks</p>
          </div>
          <div className="flex items-center gap-2">
            {/* View toggle */}
            <div className="flex items-center rounded-lg border border-border bg-secondary p-1">
              {[
                { mode: "list" as ViewMode, icon: List },
                { mode: "kanban" as ViewMode, icon: Columns3 },
                { mode: "calendar" as ViewMode, icon: Calendar },
              ].map(({ mode, icon: Icon }) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={cn(
                    "p-2 rounded-md transition-all",
                    viewMode === mode
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
            <Button variant="gradient" className="gap-2">
              <Plus className="h-4 w-4" /> Add Task
            </Button>
          </div>
        </motion.div>

        {/* Search & Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Badge variant="secondary" className="px-3 py-1.5">{filteredTasks.length} tasks</Badge>
        </div>

        {/* List View */}
        {viewMode === "list" && (
          <div className="space-y-2">
            {filteredTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <CheckCircle2 className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold">No tasks found</h3>
                <p className="text-sm text-muted-foreground mt-2">Create your first task to get started</p>
              </div>
            ) : (
              filteredTasks.map((task, i) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Card className="group hover:border-border/80 transition-all cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <button className="flex-shrink-0">
                          {task.status === "DONE" ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                          ) : (
                            <Circle className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                          )}
                        </button>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className={cn(
                                "text-sm font-medium",
                                task.status === "DONE" && "line-through text-muted-foreground"
                              )}
                            >
                              {task.title}
                            </span>
                            <Badge
                              variant="outline"
                              className={cn("text-[10px] px-1.5 py-0", priorityColors[task.priority])}
                            >
                              {task.priority}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-3 mt-1">
                            <Badge variant="secondary" className="text-[10px]">{task.category}</Badge>
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" /> {task.dueDate}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon-sm"><Edit3 className="h-3.5 w-3.5" /></Button>
                          <Button variant="ghost" size="icon-sm"><Trash2 className="h-3.5 w-3.5 text-destructive" /></Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        )}

        {/* Kanban View */}
        {viewMode === "kanban" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {statusColumns.map((status) => (
              <div key={status} className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-sm font-semibold text-foreground capitalize">
                    {status.replace("_", " ")}
                  </h3>
                  <Badge variant="secondary">{filteredTasks.filter((t) => t.status === status).length}</Badge>
                </div>
                <div className="min-h-[200px] rounded-xl border border-dashed border-border bg-secondary/30 p-3 space-y-3">
                  {filteredTasks
                    .filter((t) => t.status === status)
                    .map((task, i) => (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <Card className="cursor-grab active:cursor-grabbing hover:border-primary/30 transition-all">
                          <CardContent className="p-3">
                            <div className="flex items-start justify-between">
                              <p className="text-sm font-medium text-foreground">{task.title}</p>
                              <Badge
                                variant="outline"
                                className={cn("text-[10px]", priorityColors[task.priority])}
                              >
                                {task.priority}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="secondary" className="text-[10px]">{task.category}</Badge>
                              <span className="text-xs text-muted-foreground">{task.dueDate}</span>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Calendar View */}
        {viewMode === "calendar" && (
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-7 gap-px">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="p-2 text-center text-xs font-medium text-muted-foreground">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 35 }, (_, i) => (
                  <div
                    key={i}
                    className="min-h-[100px] p-2 border border-border/30 rounded-lg transition-colors hover:bg-accent/50 cursor-pointer"
                  >
                    <span className="text-sm font-medium text-muted-foreground">{i + 1}</span>
                    <div className="mt-1 space-y-1">
                      {filteredTasks.slice(0, 2).map((task) => (
                        <div
                          key={task.id}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary truncate"
                        >
                          {task.title}
                        </div>
                      ))}
                      {filteredTasks.length > 2 && (
                        <div className="text-[10px] text-muted-foreground">+{filteredTasks.length - 2} more</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
