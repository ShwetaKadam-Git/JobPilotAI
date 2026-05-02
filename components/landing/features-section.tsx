"use client"

import { motion } from "framer-motion"
import {
  Search,
  FileText,
  PenTool,
  Languages,
  KanbanSquare,
  Lightbulb,
  BarChart3,
  Globe,
} from "lucide-react"

const features = [
  {
    icon: Search,
    title: "AI Job Search Agent",
    description: "Automatically search and match jobs from multiple platforms based on your profile and preferences.",
  },
  {
    icon: FileText,
    title: "Smart CV Optimizer",
    description: "AI analyzes job requirements and optimizes your CV with relevant keywords and formatting.",
  },
  {
    icon: PenTool,
    title: "Cover Letter Generator",
    description: "Generate personalized cover letters tailored to each job application in seconds.",
  },
  {
    icon: Languages,
    title: "Language Requirement Checker",
    description: "Identify German language requirements (B1/B2/C1) and filter jobs accordingly.",
  },
  {
    icon: KanbanSquare,
    title: "Application Tracker",
    description: "Track all your applications in a beautiful Kanban board from saved to offer.",
  },
  {
    icon: Lightbulb,
    title: "Personalized Recommendations",
    description: "Get AI-powered job recommendations based on your skills and career goals.",
  },
  {
    icon: BarChart3,
    title: "ATS Resume Scoring",
    description: "Score your resume against ATS systems and get improvement suggestions.",
  },
  {
    icon: Globe,
    title: "Multi-Country Search",
    description: "Search jobs across Germany, Austria, Switzerland, and other EU countries.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to land your dream job
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Powerful AI tools designed to streamline your job search and maximize your chances of success.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              
              {/* Hover glow effect */}
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
