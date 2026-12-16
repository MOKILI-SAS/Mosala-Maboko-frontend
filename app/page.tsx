import type { Metadata } from 'next'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import HeroSection from '@/components/mosala/HeroSection'
import ServicesGrid from '@/components/mosala/ServicesGrid'
import HowItWorks from '@/components/mosala/HowItWorks'
import StatsSection from '@/components/mosala/StatsSection'
import TestimonialsSection from '@/components/mosala/TestimonialsSection'
import UrgenceCTA from '@/components/mosala/UrgenceCTA'
import AppDownloadSection from '@/components/mosala/AppDownloadSection'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesGrid compact />
      <HowItWorks />
      <StatsSection />
      <TestimonialsSection />
      <UrgenceCTA />
      <AppDownloadSection />
      <Footer />
    </main>
  )
}
