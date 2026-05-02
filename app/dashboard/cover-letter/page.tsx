"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  PenTool,
  Sparkles,
  Download,
  Copy,
  RefreshCw,
  Building2,
  Briefcase,
  Loader2,
  CheckCircle2,
} from "lucide-react"

const mockCoverLetter = `Dear Hiring Manager,

I am writing to express my strong interest in the Senior Frontend Developer position at TechCorp GmbH. With over 5 years of experience building scalable web applications using React, TypeScript, and Next.js, I am confident in my ability to contribute to your team's success.

In my current role at StartupX, I have architected and delivered high-performance React applications that serve over 50,000 active users. My key achievements include:

• Optimizing page load performance by 40% through strategic code splitting and lazy loading
• Implementing a comprehensive testing strategy that increased code coverage to 85%
• Leading the migration from JavaScript to TypeScript, improving code quality and developer productivity

What excites me most about TechCorp GmbH is your commitment to innovation and your focus on building products that make a real difference. I am particularly drawn to your recent work on sustainable technology solutions, which aligns with my personal values.

I am fluent in English and have B2-level German proficiency, which I am actively improving. I am also eligible for the EU Blue Card and can relocate to Berlin immediately.

I would welcome the opportunity to discuss how my skills and experience can contribute to TechCorp GmbH's continued success. Thank you for considering my application.

Best regards,
John Doe`

const savedJobs = [
  { id: "1", title: "Senior Frontend Developer", company: "TechCorp GmbH" },
  { id: "2", title: "React Engineer", company: "StartupX" },
  { id: "3", title: "Full Stack Developer", company: "InnovateTech AG" },
]

export default function CoverLetterPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [coverLetter, setCoverLetter] = useState("")
  const [selectedJob, setSelectedJob] = useState("")

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setCoverLetter(mockCoverLetter)
    }, 2000)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter)
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold tracking-tight">Cover Letter Generator</h1>
        <p className="text-muted-foreground">
          Generate personalized cover letters tailored to each job application.
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Settings Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PenTool className="h-5 w-5" />
                Generation Settings
              </CardTitle>
              <CardDescription>
                Customize your cover letter
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Select Job */}
              <div className="space-y-2">
                <Label>Select Target Job</Label>
                <Select value={selectedJob} onValueChange={setSelectedJob}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a saved job" />
                  </SelectTrigger>
                  <SelectContent>
                    {savedJobs.map((job) => (
                      <SelectItem key={job.id} value={job.id}>
                        <span className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4" />
                          {job.title} - {job.company}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Or Enter Manually */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or enter manually</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input id="company" placeholder="e.g. TechCorp GmbH" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input id="position" placeholder="e.g. Frontend Developer" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <Select defaultValue="professional">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="friendly">Friendly</SelectItem>
                    <SelectItem value="confident">Confident</SelectItem>
                    <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="highlights">Key Points to Highlight</Label>
                <Textarea
                  id="highlights"
                  placeholder="e.g. My experience with React, my German language skills..."
                  rows={3}
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate Cover Letter
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Cover Letter Editor */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Generated Cover Letter
                </CardTitle>
                <CardDescription>
                  Edit and customize your AI-generated cover letter
                </CardDescription>
              </div>
              {coverLetter && (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleGenerate} className="gap-1">
                    <RefreshCw className="h-4 w-4" />
                    Regenerate
                  </Button>
                </div>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              {coverLetter ? (
                <>
                  {/* Target Job Badge */}
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="gap-1">
                      <Building2 className="h-3 w-3" />
                      TechCorp GmbH
                    </Badge>
                    <Badge variant="secondary" className="gap-1">
                      <Briefcase className="h-3 w-3" />
                      Senior Frontend Developer
                    </Badge>
                  </div>

                  <Textarea
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    className="min-h-[400px] resize-none font-mono text-sm leading-relaxed"
                  />

                  {/* Highlights */}
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <h4 className="mb-3 text-sm font-medium">Key Elements Included</h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Personalized intro",
                        "Company research",
                        "Relevant experience",
                        "Achievements with metrics",
                        "German proficiency",
                        "Visa status",
                        "Call to action",
                      ].map((item) => (
                        <Badge key={item} variant="outline" className="gap-1">
                          <CheckCircle2 className="h-3 w-3 text-green-500" />
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button className="flex-1 gap-2">
                      <Download className="h-4 w-4" />
                      Download PDF
                    </Button>
                    <Button variant="outline" className="gap-2" onClick={handleCopy}>
                      <Copy className="h-4 w-4" />
                      Copy Text
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flex h-[400px] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                    <PenTool className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="mb-2 font-medium">No Cover Letter Yet</h3>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Select a target job or enter company details, then click Generate to create a personalized cover letter.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
