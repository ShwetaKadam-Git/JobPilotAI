"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  X,
  CheckCircle2,
  AlertCircle,
  FileText,
  PenTool,
  Languages,
  Plane,
  Target,
} from "lucide-react"
import { type Job } from "@/lib/mock-data"
import Link from "next/link"

interface JobInsightsProps {
  job: Job
  onClose: () => void
}

export function JobInsights({ job, onClose }: JobInsightsProps) {
  return (
    <Card className="h-fit">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">AI Requirement Analysis</CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Match Score */}
        <div className="flex flex-col items-center rounded-xl bg-secondary/50 p-6">
          <div className="relative mb-2">
            <svg className="h-24 w-24 -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-secondary"
              />
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={2 * Math.PI * 40}
                strokeDashoffset={2 * Math.PI * 40 * (1 - job.match / 100)}
                className="text-primary"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold">{job.match}%</span>
            </div>
          </div>
          <p className="text-sm font-medium">Match Score</p>
          <p className="text-xs text-muted-foreground">Based on your CV and skills</p>
        </div>

        {/* Top Skills Needed */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 font-medium">
            <Target className="h-4 w-4 text-primary" />
            Top Skills Needed
          </h4>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Requirements */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-green-500" />
            Must Have
          </h4>
          <ul className="space-y-2">
            {job.requirements.map((req, index) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                {req}
              </li>
            ))}
          </ul>
        </div>

        {/* Nice to Have */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 font-medium">
            <AlertCircle className="h-4 w-4 text-orange-500" />
            Nice to Have
          </h4>
          <ul className="space-y-2">
            {job.niceToHave.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <Separator />

        {/* Germany-specific insights */}
        <div className="space-y-3">
          <h4 className="font-medium">Germany Insights</h4>
          
          <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
            <div className="flex items-center gap-2">
              <Languages className="h-4 w-4 text-primary" />
              <span className="text-sm">Language Requirement</span>
            </div>
            <Badge variant={job.germanLevel === "None" ? "outline" : "secondary"}>
              {job.germanLevel === "None" ? "English Only" : `German ${job.germanLevel}`}
            </Badge>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
            <div className="flex items-center gap-2">
              <Plane className="h-4 w-4 text-primary" />
              <span className="text-sm">Visa Sponsorship</span>
            </div>
            <Badge variant={job.visaSponsorship ? "default" : "outline"}>
              {job.visaSponsorship ? "Available" : "Not Available"}
            </Badge>
          </div>
        </div>

        <Separator />

        {/* Action Buttons */}
        <div className="space-y-2">
          <Button className="w-full gap-2" asChild>
            <Link href="/dashboard/cv">
              <FileText className="h-4 w-4" />
              Optimize CV for This Job
            </Link>
          </Button>
          <Button variant="outline" className="w-full gap-2" asChild>
            <Link href="/dashboard/cover-letter">
              <PenTool className="h-4 w-4" />
              Generate Cover Letter
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
