import { HeroSection } from './HeroSection'
import { FeaturesSection } from './FeaturesSection'
import { PricingSection } from './PricingSection'
import { ContactSection } from './ContactSection'
import type { NavigateFn } from '../types'

interface Props { navigate: NavigateFn }

export function HomePage({ navigate }: Props) {
  return (
    <main>
      <HeroSection navigate={navigate} />
      <FeaturesSection />
      <PricingSection />
      <ContactSection navigate={navigate} />
    </main>
  )
}
