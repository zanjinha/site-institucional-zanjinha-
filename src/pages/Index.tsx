import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { CollectionSection } from '@/components/CollectionSection'
import { FirstDollSection } from '@/components/FirstDollSection'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { ContactSection } from '@/components/ContactSection'
import { SocialMediaSection } from '@/components/SocialMediaSection'
import { useScrollReveal } from '@/hooks/use-scroll-reveal'

// Header e Footer vêm do Layout (evita duplicação no rodapé)
export default function Index() {
  // Ativa a revelação por scroll (.reveal → .is-visible). Sem isto, as seções ficam invisíveis (opacity 0).
  useScrollReveal()

  return (
    <>
      <HeroSection />
      <AboutSection />
      <CollectionSection />
      <FirstDollSection />
      <TestimonialsSection />
      <ContactSection />
      <SocialMediaSection />
    </>
  )
}
