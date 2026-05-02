"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Target,
  FileText,
  TrendingUp,
  Clock,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"

const stats = [
  {
    title: "Jobs Matched",
    value: "127",
    change: "+12 this week",
    icon: Target,
    color: "text-primary",
  },
  {
    title: "CV Score",
    value: "92%",
    change: "+5% after optimization",
    icon: FileText,
    color: "text-green-500",
  },
  {
    title: "Applications",
    value: "24",
    change: "8 pending responses",
    icon: Briefcase,
    color: "text-blue-500",
  },
  {
    title: "Avg Response Time",
    value: "3.2 days",
    change: "Based on 16 responses",
    icon: Clock,
    color: "text-orange-500",
  },
]

const recentJobs = [
  {
    title: "Senior Frontend Developer",
    company: "TechCorp GmbH",
    location: "Berlin, Germany",
    match: 94,
    applied: true,
  },
  {
    title: "React Engineer",
    company: "StartupX",
    location: "Munich, Germany",
    match: 88,
    applied: false,
  },
  {
    title: "Full Stack Developer",
    company: "InnovateTech AG",
    location: "Hamburg, Germany",
    match: 85,
    applied: false,
  },
]

const applicationStatus = [
  { stage: "Saved", count: 45, color: "bg-muted" },
  { stage: "Applied", count: 24, color: "bg-primary" },
  { stage: "Interview", count: 6, color: "bg-blue-500" },
  { stage: "Offer", count: 2, color: "bg-green-500" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back, John</h1>
          <p className="text-muted-foreground">
            Here&apos;s what&apos;s happening with your job search today.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/jobs" className="gap-2">
            Find New Jobs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </motion.div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent job matches */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Job Matches</CardTitle>
                <CardDescription>Jobs that match your profile</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/jobs">View all</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentJobs.map((job) => (
                <div
                  key={job.title}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{job.title}</h4>
                      {job.applied && (
                        <span className="flex items-center gap-1 text-xs text-green-500">
                          <CheckCircle2 className="h-3 w-3" />
                          Applied
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {job.company} • {job.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                      {job.match}%
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Application pipeline */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Application Pipeline</CardTitle>
              <CardDescription>Track your application progress</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {applicationStatus.map((status) => (
                <div key={status.stage} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>{status.stage}</span>
                    <span className="font-medium">{status.count}</span>
                  </div>
                  <Progress
                    value={(status.count / 45) * 100}
                    className="h-2"
                  />
                </div>
              ))}
              <Button variant="outline" className="w-full" asChild>
                <Link href="/dashboard/applications">
                  View All Applications
                </Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with your job search</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <Button variant="outline" className="h-auto flex-col gap-2 py-6" asChild>
                <Link href="/dashboard/cv">
                  <FileText className="h-6 w-6 text-primary" />
                  <span>Optimize CV</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-auto flex-col gap-2 py-6" asChild>
                <Link href="/dashboard/cover-letter">
                  <TrendingUp className="h-6 w-6 text-primary" />
                  <span>Generate Cover Letter</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-auto flex-col gap-2 py-6" asChild>
                <Link href="/dashboard/insights">
                  <AlertCircle className="h-6 w-6 text-primary" />
                  <span>Germany Insights</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
