import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { CollectionSection } from '@/components/CollectionSection'
import { FirstDollSection } from '@/components/FirstDollSection'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { ContactSection } from '@/components/ContactSection'
import { SocialMediaSection } from '@/components/SocialMediaSection'

// Header e Footer vêm do Layout (evita duplicação no rodapé)
export default function Index() {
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
