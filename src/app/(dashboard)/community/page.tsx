"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Trophy,
  Target,
  Medal,
  Sparkles,
  TrendingUp,
  Flame,
  Crown,
  MessageCircle,
  UserPlus,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const tabs = ["Groups", "Challenges", "Leaderboard"];

const leaderboardData = [
  { name: "Alex Johnson", xp: 12850, level: 12, streak: 45, rank: 1 },
  { name: "Sarah Chen", xp: 11200, level: 10, streak: 38, rank: 2 },
  { name: "Marcus Williams", xp: 9800, level: 9, streak: 30, rank: 3 },
  { name: "Emily Rodriguez", xp: 8700, level: 8, streak: 25, rank: 4 },
  { name: "David Kim", xp: 7200, level: 7, streak: 20, rank: 5 },
];

const challenges = [
  {
    title: "30-Day Streak Challenge",
    participants: 24,
    daysLeft: 18,
    type: "Streak",
    icon: Flame,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    title: "Complete 100 Tasks",
    participants: 15,
    daysLeft: 25,
    type: "Tasks",
    icon: Target,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Focus Time Marathon",
    participants: 31,
    daysLeft: 12,
    type: "Focus",
    icon: TrendingUp,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
];

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState("Leaderboard");

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-5xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold font-heading text-foreground">Community</h1>
            <p className="text-muted-foreground mt-1">Compete, collaborate, and stay motivated together</p>
          </div>
          <Button variant="gradient" className="gap-2">
            <UserPlus className="h-4 w-4" /> Find Group
          </Button>
        </motion.div>

        <div className="flex items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-accent"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Leaderboard" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[2, 1, 3].map((pos) => {
                const user = leaderboardData[pos - 1];
                const isFirst = pos === 1;
                return (
                  <Card
                    key={pos}
                    className={cn(
                      "relative overflow-hidden text-center",
                      isFirst && "border-primary/30 bg-gradient-to-b from-primary/10 to-transparent"
                    )}
                  >
                    <CardContent className="p-6">
                      {isFirst && (
                        <Crown className="h-8 w-8 text-amber-400 mx-auto mb-2" />
                      )}
                      <Avatar name={user.name} size="xl" className="mx-auto mb-3" />
                      <p className="font-semibold text-foreground">{user.name}</p>
                      <div className="flex items-center justify-center gap-2 mt-2">
                        <Badge variant="premium">Level {user.level}</Badge>
                        <span className="flex items-center gap-1 text-xs text-amber-400">
                          <Flame className="h-3 w-3" /> {user.streak}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-primary mt-3">
                        {user.xp.toLocaleString()} <span className="text-sm text-muted-foreground">XP</span>
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Global Rankings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {leaderboardData.map((user, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-sm font-bold text-foreground">
                        {user.rank}
                      </div>
                      <Avatar name={user.name} size="sm" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">Level {user.level}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-xs text-amber-400">
                          <Flame className="h-3 w-3" /> {user.streak}
                        </span>
                        <span className="text-sm font-semibold text-foreground">
                          {user.xp.toLocaleString()} XP
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === "Challenges" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {challenges.map((challenge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group hover:border-primary/30 transition-all cursor-pointer">
                  <CardContent className="p-6">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", challenge.bg)}>
                      <challenge.icon className={cn("h-6 w-6", challenge.color)} />
                    </div>
                    <h3 className="font-semibold text-foreground">{challenge.title}</h3>
                    <div className="flex items-center gap-3 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" /> {challenge.participants}
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame className="h-4 w-4" /> {challenge.daysLeft} days left
                      </span>
                    </div>
                    <Button className="mt-4 w-full" variant="outline" size="sm">
                      Join Challenge
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "Groups" && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Users className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground">No groups yet</h3>
            <p className="text-sm text-muted-foreground mt-2 mb-6">
              Join or create a group to collaborate with others
            </p>
            <Button variant="gradient">Create a Group</Button>
          </div>
        )}
      </div>
    </div>
  );
}
