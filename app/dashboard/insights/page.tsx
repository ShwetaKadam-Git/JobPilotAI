"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Languages,
  CreditCard,
  Euro,
  Plane,
  Building2,
  CheckCircle2,
  AlertCircle,
  Info,
  TrendingUp,
  MapPin,
} from "lucide-react"

const languageStats = [
  { level: "No German Required", jobs: 45, percentage: 35 },
  { level: "German B1", jobs: 25, percentage: 20 },
  { level: "German B2", jobs: 38, percentage: 30 },
  { level: "German C1", jobs: 19, percentage: 15 },
]

const cityStats = [
  { city: "Berlin", jobs: 892, avgSalary: "€72,000", growth: "+12%" },
  { city: "Munich", jobs: 654, avgSalary: "€78,000", growth: "+8%" },
  { city: "Hamburg", jobs: 423, avgSalary: "€68,000", growth: "+15%" },
  { city: "Frankfurt", jobs: 389, avgSalary: "€75,000", growth: "+6%" },
  { city: "Stuttgart", jobs: 312, avgSalary: "€74,000", growth: "+10%" },
]

const insights = [
  {
    icon: Languages,
    title: "Language Level Required",
    description: "Most tech jobs in Germany require German B2 or accept English-only candidates",
    badge: "B2 Most Common",
    badgeColor: "bg-primary/20 text-primary",
  },
  {
    icon: CreditCard,
    title: "Blue Card Eligible",
    description: "78% of matched jobs meet Blue Card salary threshold (€45,552/year for IT)",
    badge: "78% Eligible",
    badgeColor: "bg-green-500/20 text-green-500",
  },
  {
    icon: Euro,
    title: "Salary Threshold",
    description: "Average salary for your profile: €65,000 - €85,000 per year",
    badge: "Above Average",
    badgeColor: "bg-primary/20 text-primary",
  },
  {
    icon: Plane,
    title: "Relocation Friendly",
    description: "62% of companies offer relocation assistance or remote start",
    badge: "62% Offer Support",
    badgeColor: "bg-blue-500/20 text-blue-500",
  },
  {
    icon: Building2,
    title: "English-friendly Companies",
    description: "124 companies in your search actively hire English-speaking developers",
    badge: "124 Companies",
    badgeColor: "bg-orange-500/20 text-orange-500",
  },
]

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold tracking-tight">Germany Job Market Insights</h1>
        <p className="text-muted-foreground">
          Smart insights tailored for international job seekers in Germany.
        </p>
      </motion.div>

      {/* Key Insights Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {insights.map((insight, index) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
          >
            <Card className="h-full">
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <insight.icon className="h-5 w-5 text-primary" />
                  </div>
                  <Badge className={insight.badgeColor}>{insight.badge}</Badge>
                </div>
                <h3 className="mb-2 font-semibold">{insight.title}</h3>
                <p className="text-sm text-muted-foreground">{insight.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Language Requirements */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Languages className="h-5 w-5 text-primary" />
                Language Requirements
              </CardTitle>
              <CardDescription>
                Distribution of German language requirements in tech jobs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {languageStats.map((stat) => (
                <div key={stat.level} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>{stat.level}</span>
                    <span className="font-medium">{stat.jobs} jobs ({stat.percentage}%)</span>
                  </div>
                  <Progress value={stat.percentage} className="h-2" />
                </div>
              ))}

              <div className="mt-6 rounded-lg bg-secondary/50 p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-medium">Tip for Job Seekers</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Even if German is not required, having basic German (A2-B1) significantly improves your daily life and career opportunities in Germany.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* City Analysis */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Top Cities for Tech Jobs
              </CardTitle>
              <CardDescription>
                Job availability and salary data by city
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cityStats.map((city, index) => (
                  <div
                    key={city.city}
                    className="flex items-center justify-between rounded-lg border border-border p-3"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {index + 1}
                      </span>
                      <div>
                        <h4 className="font-medium">{city.city}</h4>
                        <p className="text-sm text-muted-foreground">{city.jobs} open positions</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{city.avgSalary}</p>
                      <p className="flex items-center justify-end gap-1 text-xs text-green-500">
                        <TrendingUp className="h-3 w-3" />
                        {city.growth}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Blue Card Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              EU Blue Card Requirements for Germany
            </CardTitle>
            <CardDescription>
              Key information for non-EU job seekers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <h4 className="font-medium">Salary Threshold</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  €45,552/year for IT professionals (reduced threshold for shortage occupations)
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <h4 className="font-medium">Education</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  University degree recognized in Germany or 3+ years of professional experience
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <h4 className="font-medium">Job Offer</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Valid employment contract or binding job offer for at least 6 months
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  <h4 className="font-medium">Processing Time</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  4-12 weeks depending on embassy and document completeness
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
