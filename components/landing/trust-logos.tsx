"use client"

import { motion } from "framer-motion"

const companies = [
  "LinkedIn",
  "Indeed",
  "Glassdoor",
  "StepStone",
  "XING",
  "Monster",
]

export function TrustLogos() {
  return (
    <section className="border-y border-border/40 bg-secondary/20 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 text-center text-sm uppercase tracking-wider text-muted-foreground"
        >
          Aggregating jobs from top platforms
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {companies.map((company, index) => (
            <motion.div
              key={company}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-lg font-semibold text-muted-foreground/60 transition-colors hover:text-muted-foreground"
            >
              {company}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
