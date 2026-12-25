import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { CollectionSection } from '@/components/CollectionSection'
import { FirstDollSection } from '@/components/FirstDollSection'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { ContactSection } from '@/components/ContactSection'
import { SocialMediaSection } from '@/components/SocialMediaSection'

export default function Index() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <CollectionSection />
        <FirstDollSection />
        <TestimonialsSection />
        <ContactSection />
        <SocialMediaSection />
      </main>
      <Footer />
    </>
  )
}
