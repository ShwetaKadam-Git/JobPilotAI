"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Building2,
  Calendar,
  MoreHorizontal,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  MessageSquare,
} from "lucide-react"

interface Application {
  id: string
  company: string
  role: string
  location: string
  dateAdded: string
  status: string
  notes?: string
  salary?: string
}

const initialColumns: Record<string, { title: string; color: string; applications: Application[] }> = {
  saved: {
    title: "Saved Jobs",
    color: "bg-muted",
    applications: [
      { id: "1", company: "Google", role: "Frontend Developer", location: "Berlin", dateAdded: "May 1, 2026", status: "saved", salary: "€80k-100k" },
      { id: "2", company: "Meta", role: "React Engineer", location: "London", dateAdded: "Apr 28, 2026", status: "saved", salary: "€90k-120k" },
      { id: "3", company: "Spotify", role: "UI Developer", location: "Stockholm", dateAdded: "Apr 25, 2026", status: "saved" },
    ],
  },
  ready: {
    title: "Ready to Apply",
    color: "bg-blue-500/20",
    applications: [
      { id: "4", company: "TechCorp GmbH", role: "Senior Frontend Dev", location: "Berlin", dateAdded: "Apr 30, 2026", status: "ready", notes: "CV optimized" },
      { id: "5", company: "StartupX", role: "React Engineer", location: "Munich", dateAdded: "Apr 29, 2026", status: "ready" },
    ],
  },
  applied: {
    title: "Applied",
    color: "bg-primary/20",
    applications: [
      { id: "6", company: "InnovateTech AG", role: "Full Stack Developer", location: "Hamburg", dateAdded: "Apr 20, 2026", status: "applied", notes: "Applied via LinkedIn" },
      { id: "7", company: "FinTech Solutions", role: "Frontend Developer", location: "Frankfurt", dateAdded: "Apr 18, 2026", status: "applied" },
      { id: "8", company: "AutoTech Deutschland", role: "Lead Engineer", location: "Stuttgart", dateAdded: "Apr 15, 2026", status: "applied" },
    ],
  },
  interviewing: {
    title: "Interviewing",
    color: "bg-orange-500/20",
    applications: [
      { id: "9", company: "CloudScale GmbH", role: "Senior Developer", location: "Berlin", dateAdded: "Apr 10, 2026", status: "interviewing", notes: "Technical round scheduled" },
      { id: "10", company: "DataFlow AG", role: "React Developer", location: "Munich", dateAdded: "Apr 8, 2026", status: "interviewing", notes: "HR interview done" },
    ],
  },
  rejected: {
    title: "Rejected",
    color: "bg-destructive/20",
    applications: [
      { id: "11", company: "BigCorp Inc", role: "Software Engineer", location: "Berlin", dateAdded: "Mar 25, 2026", status: "rejected", notes: "Position filled" },
    ],
  },
  offer: {
    title: "Offer",
    color: "bg-green-500/20",
    applications: [
      { id: "12", company: "TechVenture GmbH", role: "Frontend Lead", location: "Berlin", dateAdded: "Apr 5, 2026", status: "offer", salary: "€95k", notes: "Offer received!" },
    ],
  },
}

export default function ApplicationsPage() {
  const [columns, setColumns] = useState(initialColumns)

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Application Tracker</h1>
          <p className="text-muted-foreground">
            Track and manage all your job applications in one place.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Application
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6"
      >
        {Object.entries(columns).map(([key, column]) => (
          <Card key={key}>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm text-muted-foreground">{column.title}</p>
                <p className="text-2xl font-bold">{column.applications.length}</p>
              </div>
              <div className={`h-3 w-3 rounded-full ${column.color.replace('/20', '')}`} />
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Kanban Board */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <ScrollArea className="w-full pb-4">
          <div className="flex gap-4">
            {Object.entries(columns).map(([key, column], columnIndex) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * columnIndex }}
                className="w-80 shrink-0"
              >
                <Card className="bg-card">
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className={`h-2.5 w-2.5 rounded-full ${column.color.replace('/20', '')}`} />
                        {column.title}
                      </div>
                      <Badge variant="secondary">{column.applications.length}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 p-4 pt-0">
                    {column.applications.map((app, appIndex) => (
                      <motion.div
                        key={app.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * appIndex }}
                        className="group rounded-lg border border-border bg-secondary/30 p-4 transition-all hover:border-primary/50 hover:shadow-sm"
                      >
                        <div className="mb-2 flex items-start justify-between">
                          <div>
                            <h4 className="font-medium">{app.role}</h4>
                            <p className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Building2 className="h-3 w-3" />
                              {app.company}
                            </p>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <ExternalLink className="mr-2 h-4 w-4" />
                                View Job
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <MessageSquare className="mr-2 h-4 w-4" />
                                Add Note
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        <div className="space-y-2">
                          <p className="text-xs text-muted-foreground">{app.location}</p>
                          
                          {app.salary && (
                            <Badge variant="outline" className="text-xs">
                              {app.salary}
                            </Badge>
                          )}

                          {app.notes && (
                            <p className="rounded bg-secondary/50 p-2 text-xs text-muted-foreground">
                              {app.notes}
                            </p>
                          )}

                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {app.dateAdded}
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    {column.applications.length === 0 && (
                      <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-border">
                        <p className="text-sm text-muted-foreground">No applications</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </motion.div>
    </div>
  )
}
