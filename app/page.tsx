import { HeroSection } from '@/components/hero-section'
import { ProductInterface } from '@/components/product-interface'
import { FeaturesSection } from '@/components/features-section'
import { AgentCards } from '@/components/agent-cards'
import { AIArchitectureSection } from '@/components/ai-architecture-section'
import { CTASection } from '@/components/cta-section'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProductInterface />
      <FeaturesSection />
      <AgentCards />
      <AIArchitectureSection />
      <CTASection />
      <Footer />
    </main>
  )
}
