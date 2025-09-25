import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { DashboardSection } from "@/components/dashboard-section"
import { JobListings } from "@/components/job-listings"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <DashboardSection />
        <JobListings />
      </main>
      <Footer />
    </div>
  )
}
