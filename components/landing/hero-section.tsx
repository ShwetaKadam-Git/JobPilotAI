"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Sparkles, FileText, Target, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute right-1/4 top-1/2 h-[400px] w-[400px] rounded-full bg-accent/15 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5 text-sm"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">AI-Powered Job Search</span>
            </motion.div>

            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your AI Job Search{" "}
              <span className="gradient-text">&</span>{" "}
              <span className="gradient-text">Application Copilot</span>
            </h1>

            <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Upload your CV, choose your dream role, and let AI help you find jobs, optimize your resume, and apply faster.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/dashboard">
                  Start Applying
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Play className="h-4 w-4" />
                Watch Demo
              </Button>
            </div>
          </motion.div>

          {/* Right dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="glass relative overflow-hidden rounded-2xl p-6">
              {/* Mock dashboard header */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Welcome back</p>
                  <h3 className="text-lg font-semibold">Your Job Search Dashboard</h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                  <Target className="h-5 w-5 text-primary" />
                </div>
              </div>

              {/* Stats row */}
              <div className="mb-6 grid grid-cols-3 gap-4">
                {[
                  { label: "Jobs Found", value: "127", icon: Target },
                  { label: "CV Score", value: "92%", icon: FileText },
                  { label: "Match Rate", value: "85%", icon: TrendingUp },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="rounded-xl bg-secondary/50 p-4"
                  >
                    <stat.icon className="mb-2 h-5 w-5 text-primary" />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Mock job cards */}
              <div className="space-y-3">
                {[
                  { title: "Frontend Developer", company: "TechCorp GmbH", match: 92, location: "Berlin" },
                  { title: "React Engineer", company: "StartupX", match: 88, location: "Munich" },
                  { title: "Full Stack Developer", company: "InnovateTech", match: 85, location: "Hamburg" },
                ].map((job, index) => (
                  <motion.div
                    key={job.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-center justify-between rounded-xl bg-secondary/30 p-4"
                  >
                    <div>
                      <p className="font-medium">{job.title}</p>
                      <p className="text-sm text-muted-foreground">{job.company} • {job.location}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-primary/20 px-3 py-1 text-sm font-medium text-primary">
                        {job.match}% Match
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="absolute -bottom-4 -left-4 rounded-xl border border-border bg-card p-4 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/20">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm font-medium">CV Optimized!</p>
                  <p className="text-xs text-muted-foreground">+15% match score</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
