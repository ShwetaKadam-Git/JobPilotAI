"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { JobFilters } from "@/components/jobs/job-filters"
import { JobResults } from "@/components/jobs/job-results"
import { JobInsights } from "@/components/jobs/job-insights"
import { mockJobs, type Job } from "@/lib/mock-data"

export default function JobSearchPage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [jobs, setJobs] = useState<Job[]>(mockJobs)

  const handleSearch = () => {
    setIsSearching(true)
    // Simulate search
    setTimeout(() => {
      setIsSearching(false)
    }, 2000)
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      {/* Left - Filters */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden w-80 shrink-0 overflow-auto lg:block"
      >
        <JobFilters onSearch={handleSearch} isSearching={isSearching} />
      </motion.div>

      {/* Center - Job Results */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex-1 overflow-auto"
      >
        <JobResults
          jobs={jobs}
          selectedJob={selectedJob}
          onSelectJob={setSelectedJob}
          isSearching={isSearching}
        />
      </motion.div>

      {/* Right - Job Insights */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="hidden w-96 shrink-0 overflow-auto xl:block"
          >
            <JobInsights job={selectedJob} onClose={() => setSelectedJob(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
