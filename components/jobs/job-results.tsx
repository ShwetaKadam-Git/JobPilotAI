"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { MapPin, Building2, Wifi, Languages, ExternalLink, Sparkles } from "lucide-react"
import { type Job } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface JobResultsProps {
  jobs: Job[]
  selectedJob: Job | null
  onSelectJob: (job: Job) => void
  isSearching: boolean
}

export function JobResults({ jobs, selectedJob, onSelectJob, isSearching }: JobResultsProps) {
  if (isSearching) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Sparkles className="h-4 w-4 animate-pulse text-primary" />
          AI is searching for matching jobs...
        </div>
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                  <Skeleton className="h-8 w-20 rounded-full" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16 rounded-full" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Found <span className="font-semibold text-foreground">{jobs.length}</span> matching jobs
        </p>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <Button variant="ghost" size="sm">
            Best Match
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {jobs.map((job) => (
          <Card
            key={job.id}
            className={cn(
              "cursor-pointer transition-all hover:border-primary/50 hover:shadow-md",
              selectedJob?.id === job.id && "border-primary ring-1 ring-primary/20"
            )}
            onClick={() => onSelectJob(job)}
          >
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{job.title}</h3>
                      {job.visaSponsorship && (
                        <Badge variant="outline" className="text-xs">
                          Visa Sponsor
                        </Badge>
                      )}
                    </div>
                    <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        {job.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}, {job.country}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="gap-1">
                      <Wifi className="h-3 w-3" />
                      {job.remote}
                    </Badge>
                    {job.germanLevel !== "None" && (
                      <Badge variant="secondary" className="gap-1">
                        <Languages className="h-3 w-3" />
                        German {job.germanLevel}
                      </Badge>
                    )}
                    <Badge variant="outline">{job.salary}</Badge>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {job.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.skills.length > 4 && (
                      <span className="text-xs text-muted-foreground">
                        +{job.skills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-lg font-bold text-primary">{job.match}%</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{job.postedAt}</span>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Button size="sm" className="gap-1">
                  <ExternalLink className="h-3 w-3" />
                  Apply
                </Button>
                <Button size="sm" variant="outline" className="gap-1">
                  <Sparkles className="h-3 w-3" />
                  Analyze
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
