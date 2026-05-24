// ─── User & Auth ─────────────────────────────────────────────
export interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  bio: string | null;
  timezone: string;
  xp: number;
  level: number;
  streak: number;
  longestStreak: number;
  lastActiveAt: Date;
  lastCheckInAt: Date | null;
  theme: string;
}

// ─── Habits ──────────────────────────────────────────────────
export type HabitFrequency = "DAILY" | "WEEKLY" | "MONTHLY";

export interface Habit {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  icon: string;
  color: string;
  frequency: HabitFrequency;
  targetCount: number;
  timeOfDay: string | null;
  daysOfWeek: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  logs?: HabitLog[];
  streak?: number;
}

export interface HabitLog {
  id: string;
  habitId: string;
  userId: string;
  date: Date;
  count: number;
  note: string | null;
  createdAt: Date;
}

export interface HabitWithStats extends Habit {
  logs: HabitLog[];
  currentStreak: number;
  longestStreak: number;
  completionRate: number;
}

// ─── Tasks ───────────────────────────────────────────────────
export type TaskType = "DAILY" | "WEEKLY" | "MONTHLY" | "ONETIME" | "RECURRING";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE" | "ARCHIVED";

export interface TaskCategory {
  id: string;
  userId: string;
  name: string;
  color: string;
  icon: string;
}

export interface Subtask {
  id: string;
  taskId: string;
  title: string;
  completed: boolean;
  position: number;
}

export interface TaskNote {
  id: string;
  taskId: string;
  content: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  userId: string;
  categoryId: string | null;
  title: string;
  description: string | null;
  type: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: Date | null;
  completedAt: Date | null;
  estimatedMinutes: number | null;
  actualMinutes: number | null;
  recurringId: string | null;
  position: number;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  category?: TaskCategory | null;
  subtasks?: Subtask[];
  notes?: TaskNote[];
}

// ─── Monthly Goals ───────────────────────────────────────────
export interface MonthlyGoal {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  month: number;
  year: number;
  progress: number;
  completed: boolean;
  createdAt: Date;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  goalId: string;
  title: string;
  completed: boolean;
  dueDate: Date | null;
}

// ─── Long-term Goals ─────────────────────────────────────────
export interface Goal {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  targetDate: Date | null;
  completed: boolean;
  createdAt: Date;
  milestones: Milestone[];
}

// ─── Daily Check-in ──────────────────────────────────────────
export interface DailyCheckIn {
  id: string;
  userId: string;
  date: Date;
  mood: number | null;
  energy: number | null;
  focusScore: number | null;
  productivityScore: number | null;
  sleepHours: number | null;
  gratitude: string | null;
  reflection: string | null;
}

// ─── Mood ────────────────────────────────────────────────────
export interface MoodEntry {
  id: string;
  userId: string;
  mood: number;
  energy: number;
  note: string | null;
  createdAt: Date;
}

// ─── Analytics ───────────────────────────────────────────────
export interface ProductivityAnalytics {
  id: string;
  userId: string;
  date: Date;
  score: number;
  tasksCompleted: number;
  habitsCompleted: number;
  focusMinutes: number;
  xpEarned: number;
}

export interface WeeklyReport {
  weekStart: Date;
  weekEnd: Date;
  totalScore: number;
  averageScore: number;
  tasksCompleted: number;
  habitsCompleted: number;
  focusMinutes: number;
  xpEarned: number;
  bestDay: string;
  worstDay: string;
}

// ─── AI ──────────────────────────────────────────────────────
export type AIInsightType = "insight" | "recommendation" | "warning" | "achievement";

export interface AIInsight {
  id: string;
  userId: string;
  type: AIInsightType;
  title: string;
  content: string;
  read: boolean;
  createdAt: Date;
}

// ─── Gamification ────────────────────────────────────────────
export interface Achievement {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  icon: string;
  category: string;
  earnedAt: Date;
}

export interface XPTransaction {
  id: string;
  userId: string;
  amount: number;
  reason: string;
  createdAt: Date;
}

// ─── Focus ───────────────────────────────────────────────────
export interface FocusSession {
  id: string;
  userId: string;
  duration: number;
  taskId: string | null;
  startedAt: Date;
  endedAt: Date | null;
  completed: boolean;
}

// ─── Reminders ───────────────────────────────────────────────
export interface Reminder {
  id: string;
  userId: string;
  habitId: string | null;
  title: string;
  time: string;
  daysOfWeek: number;
  active: boolean;
}

// ─── Community ───────────────────────────────────────────────
export type MembershipRole = "MEMBER" | "ADMIN" | "MODERATOR";

export interface CommunityGroup {
  id: string;
  name: string;
  description: string | null;
  icon: string;
  isPublic: boolean;
  memberCount?: number;
  members: GroupMember[];
}

export interface GroupMember {
  id: string;
  groupId: string;
  userId: string;
  role: MembershipRole;
  user?: UserProfile;
}

export interface GroupMessage {
  id: string;
  groupId: string;
  userId: string;
  content: string;
  createdAt: Date;
  user?: UserProfile;
}

// ─── Challenges ──────────────────────────────────────────────
export type ChallengeStatus = "ACTIVE" | "COMPLETED" | "CANCELLED";

export interface Challenge {
  id: string;
  groupId: string | null;
  title: string;
  description: string | null;
  type: string;
  target: number;
  duration: number;
  startsAt: Date;
  endsAt: Date;
  status: ChallengeStatus;
  participantCount?: number;
  participants: ChallengeParticipant[];
}

export interface ChallengeParticipant {
  id: string;
  challengeId: string;
  userId: string;
  joinedAt: Date;
  user?: UserProfile;
  progress?: ChallengeProgress;
}

export interface ChallengeProgress {
  id: string;
  challengeId: string;
  userId: string;
  progress: number;
}

// ─── Leaderboard ─────────────────────────────────────────────
export interface LeaderboardEntry {
  id: string;
  userId: string;
  period: "daily" | "weekly" | "monthly" | "all_time";
  score: number;
  rank: number | null;
  user?: UserProfile;
}

// ─── Dashboard ───────────────────────────────────────────────
export interface DashboardData {
  user: UserProfile;
  todayHabits: HabitWithStats[];
  pendingTasks: Task[];
  dailyCheckIn: DailyCheckIn | null;
  activeStreak: number;
  todayXP: number;
  productivityScore: number;
  focusMinutesToday: number;
  insights: AIInsight[];
  achievements: Achievement[];
  monthlyGoals: MonthlyGoal[];
}

// ─── API Response Types ──────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
}
