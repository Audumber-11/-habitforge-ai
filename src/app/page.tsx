"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import {
  Sparkles,
  Flame,
  Target,
  Brain,
  TrendingUp,
  CheckCircle2,
  Zap,
  Shield,
  Users,
  BarChart3,
  Clock,
  Smartphone,
  ChevronRight,
  Star,
  Quote,
  Menu,
  X,
  Layers,
  Trophy,
  Activity,
  Bell,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: Flame,
      title: "Daily Habit Tracking",
      desc: "Build and maintain daily habits with streak tracking, reminders, and visual progress indicators that keep you motivated.",
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      icon: Target,
      title: "Smart Task Management",
      desc: "Organize tasks with Kanban boards, calendar views, priority levels, and smart scheduling powered by AI.",
      color: "text-primary",
      bg: "bg-primary/10",
      border: "border-primary/20",
    },
    {
      icon: Trophy,
      title: "Monthly Goals",
      desc: "Set ambitious monthly goals, track milestones, and watch your progress with beautiful visual indicators.",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      icon: Brain,
      title: "AI Productivity Coach",
      desc: "Get personalized insights, routine suggestions, and smart recommendations to optimize your daily productivity.",
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      desc: "Visualize your productivity with heatmaps, trend charts, and detailed weekly/monthly performance reports.",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      icon: Users,
      title: "Community Challenges",
      desc: "Join accountability groups, participate in challenges, and climb leaderboards with a supportive community.",
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/20",
    },
  ];

  const pricingPlans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      desc: "Get started with the basics",
      features: [
        "Up to 5 habits",
        "10 tasks per month",
        "Basic analytics",
        "Daily streak tracking",
        "Community access",
      ],
      cta: "Get Started Free",
      popular: false,
    },
    {
      name: "Premium",
      price: "$9",
      period: "/month",
      desc: "Unlock your full potential",
      features: [
        "Unlimited habits & tasks",
        "AI productivity coach",
        "Advanced analytics & reports",
        "Pomodoro focus timer",
        "Team collaboration",
        "Priority support",
        "Custom themes",
      ],
      cta: "Start Premium",
      popular: true,
    },
    {
      name: "Lifetime",
      price: "$99",
      period: "one-time",
      desc: "Invest in yourself forever",
      features: [
        "Everything in Premium",
        "Lifetime updates",
        "Early access features",
        "Beta program access",
        "Personal AI assistant",
        "VIP support",
      ],
      cta: "Get Lifetime",
      popular: false,
    },
  ];

  const faqs = [
    {
      q: "What is HabitForge AI?",
      a: "HabitForge AI is a daily-use productivity operating system that helps you track habits, manage tasks, monitor goals, and build discipline with AI-powered insights and a supportive community.",
    },
    {
      q: "How does the AI coach work?",
      a: "Our AI analyzes your performance patterns, detects inconsistencies, and provides personalized recommendations to optimize your routines and prevent burnout.",
    },
    {
      q: "Is my data secure?",
      a: "Absolutely. We use industry-standard encryption, secure authentication via NextAuth, and never share your personal data with third parties.",
    },
    {
      q: "Can I collaborate with others?",
      a: "Yes! Premium users can create accountability groups, join challenges, and participate in community leaderboards to stay motivated together.",
    },
    {
      q: "What platforms are supported?",
      a: "HabitForge AI works on any modern browser. It's also a Progressive Web App (PWA), so you can install it on your phone or desktop for a native-like experience.",
    },
    {
      q: "Can I upgrade or downgrade anytime?",
      a: "Yes, you can change your plan at any time. If you downgrade, you'll retain Premium features until the end of your billing period.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Software Engineer",
      avatar: "SC",
      content: "HabitForge AI completely transformed my daily routine. The streak system and AI insights keep me accountable in a way no other app has.",
      rating: 5,
    },
    {
      name: "Marcus Williams",
      role: "Freelance Designer",
      avatar: "MW",
      content: "The task management with Kanban views and the Pomodoro timer are game-changers. I've doubled my productivity since starting.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      role: "Student",
      avatar: "PS",
      content: "As a student, staying organized is crucial. HabitForge helps me balance studies, health, and personal goals effortlessly.",
      rating: 5,
    },
  ];

  const stats = [
    { label: "Active Users", value: "10,000+", icon: Users },
    { label: "Habits Tracked", value: "500K+", icon: CheckCircle2 },
    { label: "Tasks Completed", value: "2M+", icon: Target },
    { label: "Streak Records", value: "50K+", icon: Flame },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/50"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-600">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold font-heading text-foreground">
                HabitForge
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
              <Link href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Testimonials
              </Link>
              <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                FAQ
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/auth/signin">
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button variant="gradient" size="sm" className="gap-2">
                  Get Started <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
              <button
                className="md:hidden ml-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6 text-foreground" />
                ) : (
                  <Menu className="h-6 w-6 text-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border/50 py-4 space-y-2"
            >
              <Link href="#features" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>Features</Link>
              <Link href="#pricing" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
              <Link href="#testimonials" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>Testimonials</Link>
              <Link href="#faq" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      >
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/5 via-purple-600/5 to-transparent rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              AI-Powered Productivity OS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold font-heading text-foreground leading-[1.1] tracking-tight mb-6"
          >
            Build Habits That
            <br />
            <span className="bg-gradient-to-r from-primary via-purple-400 to-amber-400 bg-clip-text text-transparent">
              Forge Your Future
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Transform your daily routine with AI-powered habit tracking, smart task management,
            and a supportive community. Your personal productivity operating system.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/auth/signup">
              <Button size="xl" variant="gradient" className="gap-3 text-base group">
                Start Building Habits
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="xl" variant="outline" className="text-base">
                See Features
              </Button>
            </Link>
          </motion.div>

          {/* Live Preview Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 relative mx-auto max-w-5xl"
          >
            <div className="relative rounded-2xl border border-border/50 bg-gradient-to-b from-card to-background p-2 shadow-2xl">
              <div className="rounded-xl overflow-hidden bg-background/50 backdrop-blur-sm">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border/30">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <div className="ml-4 flex-1 max-w-md mx-auto">
                    <div className="h-7 rounded-lg bg-secondary/50 flex items-center justify-center text-xs text-muted-foreground">
                      habitforge.app /dashboard
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-4 gap-3 mb-6">
                    {["Tasks", "Habits", "Focus", "Goals"].map((label, i) => (
                      <div key={label} className="rounded-lg border border-border/30 p-3 bg-card/50">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={cn(
                            "w-2 h-2 rounded-full",
                            i === 0 ? "bg-primary" : i === 1 ? "bg-amber-400" : i === 2 ? "bg-emerald-400" : "bg-purple-400"
                          )} />
                          <span className="text-xs text-muted-foreground">{label}</span>
                        </div>
                        <p className="text-lg font-bold font-heading text-foreground">
                          {["4/6", "3/5", "25m", "2"][i]}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="h-32 rounded-lg bg-gradient-to-r from-primary/5 via-purple-600/5 to-amber-500/5 border border-border/30 flex items-center justify-center">
                    <div className="flex items-center gap-8">
                      {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                          <div
                            className="w-6 rounded-full bg-gradient-to-t from-primary to-purple-600 transition-all"
                            style={{ height: `${h * 0.6}px` }}
                          />
                          <span className="text-[10px] text-muted-foreground">
                            {["M","T","W","T","F","S","S"][i]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Counter */}
      <section className="py-20 border-y border-border/30">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <Icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <p className="text-3xl font-bold font-heading text-foreground mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-heading text-foreground mb-4">
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                Stay Productive
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete productivity OS with tools designed to help you build habits, manage tasks, and achieve your goals.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  className={cn(
                    "group relative rounded-xl border p-6 transition-all duration-300 hover:scale-[1.02] cursor-default",
                    feature.bg,
                    feature.border
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110",
                    feature.bg
                  )}>
                    <Icon className={cn("h-6 w-6", feature.color)} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-card/30">
        <div className="mx-auto max-w-6xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-heading text-foreground mb-4">
              Loved by{" "}
              <span className="bg-gradient-to-r from-amber-400 to-primary bg-clip-text text-transparent">
                Productive People
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how HabitForge AI is helping people transform their daily routines.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative rounded-xl border border-border/50 bg-card p-6"
              >
                <Quote className="h-8 w-8 text-primary/20 absolute top-4 right-4" />
                <div className="flex items-center gap-2 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  &ldquo;{t.content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-sm font-semibold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-heading text-foreground mb-4">
              Simple,{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-primary bg-clip-text text-transparent">
                Transparent Pricing
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start free and upgrade when you&apos;re ready for more power.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "relative rounded-xl border p-8 transition-all duration-300",
                  plan.popular
                    ? "border-primary/40 bg-gradient-to-b from-primary/10 to-card shadow-xl scale-105"
                    : "border-border/50 bg-card hover:border-border/80"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-primary to-purple-600 px-4 py-1 text-xs font-semibold text-white shadow-lg">
                      <Zap className="h-3 w-3" /> Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-foreground mb-1">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.desc}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold font-heading text-foreground">{plan.price}</span>
                    <span className="text-sm text-muted-foreground">/{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/auth/signup">
                  <Button
                    variant={plan.popular ? "gradient" : "outline"}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/10 via-purple-600/10 to-amber-500/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-heading text-foreground mb-4">
              Ready to Transform Your Life?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Join thousands of users who have already transformed their daily routines.
              Start building better habits today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/signup">
                <Button size="xl" variant="gradient" className="gap-3 text-base group">
                  Start Free <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="xl" variant="outline" className="text-base">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-card/30">
        <div className="mx-auto max-w-3xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-heading text-foreground mb-4">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-xl border border-border/50 bg-card overflow-hidden"
              >
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer text-sm font-medium text-foreground hover:text-primary transition-colors [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-open:rotate-90 transition-transform flex-shrink-0" />
                </summary>
                <div className="px-6 pb-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-600">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-bold font-heading text-foreground">
                HabitForge AI
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} HabitForge AI. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
