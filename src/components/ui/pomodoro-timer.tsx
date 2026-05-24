"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Coffee, Brain, SkipForward, Volume2, VolumeX, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

type TimerPhase = "focus" | "shortBreak" | "longBreak";

const PHASE_CONFIG = {
  focus: { duration: 25, label: "Focus", icon: Brain, color: "text-primary", borderColor: "border-primary/30", bgColor: "bg-primary/10" },
  shortBreak: { duration: 5, label: "Short Break", icon: Coffee, color: "text-emerald-400", borderColor: "border-emerald-500/30", bgColor: "bg-emerald-500/10" },
  longBreak: { duration: 15, label: "Long Break", icon: Coffee, color: "text-amber-400", borderColor: "border-amber-500/30", bgColor: "bg-amber-500/10" },
};

interface PomodoroTimerProps {
  onSessionComplete?: (phase: TimerPhase, duration: number) => void;
  compact?: boolean;
}

export function PomodoroTimer({ onSessionComplete, compact = false }: PomodoroTimerProps) {
  const [phase, setPhase] = useState<TimerPhase>("focus");
  const [timeLeft, setTimeLeft] = useState(PHASE_CONFIG.focus.duration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [focusDuration, setFocusDuration] = useState(25);
  const [shortBreakDuration, setShortBreakDuration] = useState(5);
  const [longBreakDuration, setLongBreakDuration] = useState(15);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getConfig = useCallback(() => {
    const durations = { focus: focusDuration, shortBreak: shortBreakDuration, longBreak: longBreakDuration };
    return { ...PHASE_CONFIG, focus: { ...PHASE_CONFIG.focus, duration: durations.focus }, shortBreak: { ...PHASE_CONFIG.shortBreak, duration: durations.shortBreak }, longBreak: { ...PHASE_CONFIG.longBreak, duration: durations.longBreak } };
  }, [focusDuration, shortBreakDuration, longBreakDuration]);

  const resetTimer = useCallback((newPhase?: TimerPhase) => {
    const p = newPhase || phase;
    setTimeLeft(getConfig()[p].duration * 60);
    setIsRunning(false);
  }, [phase, getConfig]);

  const switchPhase = useCallback((newPhase: TimerPhase) => {
    setPhase(newPhase);
    setTimeLeft(getConfig()[newPhase].duration * 60);
    setIsRunning(false);
  }, [getConfig]);

  const skipPhase = useCallback(() => {
    const phases: TimerPhase[] = ["focus", "shortBreak", "focus", "shortBreak", "focus", "longBreak"];
    const nextPhase = phases[(sessionsCompleted + 1) % phases.length];
    setPhase(nextPhase);
    setTimeLeft(getConfig()[nextPhase].duration * 60);
    setIsRunning(false);
    if (phase === "focus") {
      setSessionsCompleted(s => s + 1);
    }
  }, [phase, sessionsCompleted, getConfig]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (soundEnabled) {
        try {
          const audioCtx = new AudioContext();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.frequency.value = 800;
          osc.type = "sine";
          gain.gain.value = 0.3;
          osc.start();
          setTimeout(() => {
            osc.stop();
            audioCtx.close();
          }, 500);
        } catch {}
      }

      onSessionComplete?.(phase, getConfig()[phase].duration);

      if (phase === "focus") {
        const newCount = sessionsCompleted + 1;
        setSessionsCompleted(newCount);
        if (newCount % 4 === 0) {
          switchPhase("longBreak");
        } else {
          switchPhase("shortBreak");
        }
      } else {
        switchPhase("focus");
      }
    }
  }, [timeLeft, isRunning, phase, sessionsCompleted, soundEnabled, onSessionComplete, switchPhase, getConfig]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const progress = getConfig()[phase].duration > 0
    ? 1 - timeLeft / (getConfig()[phase].duration * 60)
    : 0;

  const config = getConfig()[phase];
  const Icon = config.icon;

  if (compact) {
    return (
      <div className="flex items-center gap-3">
        <button
          onClick={toggleTimer}
          className={cn(
            "h-10 w-10 rounded-full flex items-center justify-center transition-all",
            isRunning ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
          )}
        >
          {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <div>
          <p className="text-lg font-bold font-heading text-foreground tabular-nums">{formatTime(timeLeft)}</p>
          <p className="text-xs text-muted-foreground">{config.label}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("rounded-xl border p-6 transition-all", config.borderColor, config.bgColor)}>
      {/* Phase indicator */}
      <div className="flex items-center justify-center gap-2 mb-4">
        {(Object.keys(PHASE_CONFIG) as TimerPhase[]).map((p) => {
          const cfg = getConfig()[p];
          const PIcon = cfg.icon;
          return (
            <button
              key={p}
              onClick={() => switchPhase(p)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                phase === p
                  ? `${cfg.color} ${cfg.bgColor}`
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <PIcon className="h-3.5 w-3.5" />
              {cfg.label}
            </button>
          );
        })}
      </div>

      {/* Timer display */}
      <div className="relative flex items-center justify-center py-6">
        {/* Progress ring */}
        <svg className="absolute w-48 h-48 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
          <circle
            cx="50" cy="50" r="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className={cn("transition-all duration-1000", config.color)}
            strokeDasharray={`${2 * Math.PI * 44}`}
            strokeDashoffset={`${2 * Math.PI * 44 * (1 - progress)}`}
          />
        </svg>
        <div className="text-center">
          <p className="text-5xl sm:text-6xl font-bold font-heading text-foreground tabular-nums tracking-tight">
            {formatTime(timeLeft)}
          </p>
          <p className="text-sm text-muted-foreground mt-1">{config.label}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => resetTimer()}
          className="text-muted-foreground hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button
          onClick={toggleTimer}
          size="lg"
          variant={isRunning ? "destructive" : "gradient"}
          className="h-14 w-14 rounded-full"
        >
          {isRunning ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-0.5" />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={skipPhase}
          className="text-muted-foreground hover:text-foreground"
        >
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>

      {/* Sessions count */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          {Array.from({ length: Math.min(sessionsCompleted, 4) }).map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-primary" />
          ))}
          {Array.from({ length: Math.max(0, 4 - Math.min(sessionsCompleted, 4)) }).map((_, i) => (
            <div key={i + sessionsCompleted} className="w-2 h-2 rounded-full bg-secondary" />
          ))}
          <span className="ml-1">{sessionsCompleted} sessions</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setSoundEnabled(!soundEnabled)} className="text-muted-foreground hover:text-foreground transition-colors">
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
