"use client"

import { HeroSection } from "@/components/landing/hero-section"
import { TrustLogos } from "@/components/landing/trust-logos"
import { FeaturesSection } from "@/components/landing/features-section"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <TrustLogos />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  )
}
