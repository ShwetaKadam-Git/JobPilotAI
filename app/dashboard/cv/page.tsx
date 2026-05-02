"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Upload,
  FileText,
  Download,
  Copy,
  Save,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Target,
  TrendingUp,
  Loader2,
  X,
  File,
  Cloud,
} from "lucide-react"
import { useRef, useCallback } from "react"

const improvements = [
  {
    category: "Keywords Added",
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "REST APIs"],
    color: "text-primary",
  },
  {
    category: "Metrics Enhanced",
    items: ["Increased page load speed by 40%", "Reduced bundle size by 25%", "Improved test coverage to 85%"],
    color: "text-green-500",
  },
  {
    category: "Action Verbs",
    items: ["Architected", "Implemented", "Optimized", "Collaborated", "Delivered"],
    color: "text-blue-500",
  },
  {
    category: "ATS Optimization",
    items: ["Formatted for ATS parsing", "Added skills section", "Optimized bullet points"],
    color: "text-orange-500",
  },
]

interface UploadedFile {
  name: string
  size: number
  type: string
  lastModified: number
}

export default function CVOptimizerPage() {
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [isOptimized, setIsOptimized] = useState(false)
  const [cvScore, setCvScore] = useState(72)
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const acceptedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ]

  const acceptedExtensions = ".pdf,.doc,.docx"

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  const validateFile = (file: File): boolean => {
    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      alert("File size must be less than 5MB")
      return false
    }
    const extension = file.name.toLowerCase().split(".").pop()
    if (!["pdf", "doc", "docx"].includes(extension || "")) {
      alert("Please upload a PDF, DOC, or DOCX file")
      return false
    }
    return true
  }

  const handleFileSelect = useCallback((file: File) => {
    if (validateFile(file)) {
      setUploadedFile({
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified,
      })
      setIsOptimized(false)
    }
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleBrowseClick = () => {
    fileInputRef.current?.click()
  }

  const removeFile = () => {
    setUploadedFile(null)
    setIsOptimized(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleOptimize = () => {
    if (!uploadedFile) {
      alert("Please upload a CV file first")
      return
    }
    setIsOptimizing(true)
    setTimeout(() => {
      setIsOptimizing(false)
      setIsOptimized(true)
      setCvScore(92)
    }, 2500)
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold tracking-tight">CV Optimizer</h1>
        <p className="text-muted-foreground">
          Upload your CV and let AI optimize it for ATS systems and job requirements.
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Original CV */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Original CV
              </CardTitle>
              <CardDescription>
                Upload your current CV to analyze and optimize
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept={acceptedExtensions}
                onChange={handleInputChange}
                className="hidden"
              />

              {!uploadedFile ? (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-12 transition-colors ${
                    isDragging
                      ? "border-primary bg-primary/10"
                      : "border-border bg-secondary/20 hover:border-primary/50 hover:bg-secondary/30"
                  }`}
                >
                  <Upload className={`mb-4 h-12 w-12 ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
                  <p className="mb-2 text-sm font-medium">
                    {isDragging ? "Drop your CV here" : "Drag & drop your CV here"}
                  </p>
                  <p className="mb-4 text-xs text-muted-foreground">PDF, DOC, or DOCX (max 5MB)</p>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={handleBrowseClick}>
                      <File className="mr-2 h-4 w-4" />
                      Browse Files
                    </Button>
                    <Button variant="ghost" size="icon" title="Upload from cloud (coming soon)" disabled>
                      <Cloud className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ) : !isOptimized ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-secondary/50 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{uploadedFile.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatFileSize(uploadedFile.size)} - Uploaded just now
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={removeFile}
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Ready for optimization</span>
                        <Badge variant="outline">Original</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-border bg-card/50 p-4 text-sm">
                    <p className="text-muted-foreground text-center">
                      Click &quot;Optimize with AI&quot; to analyze your CV and receive ATS-optimized suggestions.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-xl bg-secondary/50 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{uploadedFile?.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {uploadedFile && formatFileSize(uploadedFile.size)} - Uploaded just now
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">Original</Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>ATS Score</span>
                        <span className="font-medium">72%</span>
                      </div>
                      <Progress value={72} className="h-2" />
                    </div>
                  </div>

                  {/* Mock CV content preview */}
                  <div className="rounded-lg border border-border bg-card p-4 text-sm">
                    <h4 className="mb-2 font-semibold">Your CV Content</h4>
                    <p className="mb-3 text-xs text-muted-foreground">Extracted from {uploadedFile?.name}</p>
                    
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <p><strong>Experience:</strong></p>
                      <p>• Worked on web applications</p>
                      <p>• Built user interfaces</p>
                      <p>• Fixed bugs and issues</p>
                      <p className="mt-2"><strong>Skills:</strong></p>
                      <p>JavaScript, HTML, CSS, React</p>
                    </div>
                  </div>
                </div>
              )}

              {uploadedFile && !isOptimized && (
                <Button
                  onClick={handleOptimize}
                  disabled={isOptimizing}
                  className="w-full gap-2"
                >
                  {isOptimizing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      AI Optimizing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Optimize with AI
                    </>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Optimized CV */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Optimized CV
              </CardTitle>
              <CardDescription>
                Your improved CV with highlighted enhancements
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isOptimized ? (
                <>
                  <div className="rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                          <Target className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">
                          {uploadedFile?.name.replace(/\.(pdf|doc|docx)$/i, "_optimized.$1")}
                        </p>
                          <p className="text-xs text-muted-foreground">AI Enhanced</p>
                        </div>
                      </div>
                      <Badge className="bg-green-500/20 text-green-500">+20%</Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>ATS Score</span>
                        <span className="font-bold text-green-500">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                  </div>

                  {/* Enhanced CV content preview */}
                  <div className="rounded-lg border border-primary/30 bg-card p-4 text-sm">
                    <h4 className="mb-2 font-semibold">John Doe</h4>
                    <p className="mb-3 text-xs text-muted-foreground">Senior Frontend Developer | React | TypeScript | Next.js</p>
                    
                    <div className="space-y-2 text-xs">
                      <p><strong>Experience:</strong></p>
                      <p className="text-foreground">• <span className="bg-primary/20 px-1 rounded">Architected</span> scalable React applications serving 50K+ users</p>
                      <p className="text-foreground">• <span className="bg-primary/20 px-1 rounded">Optimized</span> page load speed by <span className="bg-green-500/20 px-1 rounded">40%</span> through code splitting</p>
                      <p className="text-foreground">• <span className="bg-primary/20 px-1 rounded">Delivered</span> responsive UIs using <span className="bg-primary/20 px-1 rounded">TypeScript</span> and <span className="bg-primary/20 px-1 rounded">Tailwind CSS</span></p>
                      <p className="mt-2"><strong>Skills:</strong></p>
                      <p className="text-foreground">React, TypeScript, Next.js, Tailwind CSS, Node.js, REST APIs, GraphQL, Testing</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 gap-2">
                      <Download className="h-4 w-4" />
                      Download PDF
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <Copy className="h-4 w-4" />
                      Copy
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <Save className="h-4 w-4" />
                      Save
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flex h-[300px] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                    <ArrowRight className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Upload and optimize your CV to see the AI-enhanced version here
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Improvements Section */}
      {isOptimized && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                Improvements Made
              </CardTitle>
              <CardDescription>
                Here&apos;s what AI improved in your CV
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {improvements.map((improvement) => (
                  <div key={improvement.category} className="space-y-3">
                    <h4 className={`font-medium ${improvement.color}`}>
                      {improvement.category}
                    </h4>
                    <ul className="space-y-2">
                      {improvement.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${improvement.color}`} />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
