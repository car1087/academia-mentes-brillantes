"use client"

import { useState } from "react"
import { Hero } from "@/components/hero"
import { WhyProgramming } from "@/components/why-programming"
import { BenefitsKids } from "@/components/benefits-kids"
import { Curriculum } from "@/components/curriculum"
import { Methodology } from "@/components/methodology"
import { TrustSection } from "@/components/trust-section"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { TestModal } from "@/components/test-modal"
import { Navbar } from "@/components/navbar"

export default function Home() {
  const [isTestModalOpen, setIsTestModalOpen] = useState(false)

  return (
    <main className="min-h-screen">
      <Navbar onOpenTest={() => setIsTestModalOpen(true)} />
      <Hero onOpenTest={() => setIsTestModalOpen(true)} />
      <WhyProgramming />
      <BenefitsKids onOpenTest={() => setIsTestModalOpen(true)} />
      <Curriculum />
      <Methodology />
      <TrustSection />
      <Testimonials />
      <FAQ />
      <Footer />
      <WhatsAppButton />
      <TestModal isOpen={isTestModalOpen} onClose={() => setIsTestModalOpen(false)} />
    </main>
  )
}
