import React, { useEffect } from 'react'
import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { CollectionSection } from '@/components/CollectionSection'
import { AtelierSection } from '@/components/AtelierSection'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { ContactSection } from '@/components/ContactSection'

const Index: React.FC = () => {
  useEffect(() => {
    document.title = 'Zanjinha | Bonecas de Pano Artesanais e Afeto Feito à Mão'
  }, [])

  return (
    <div className="w-full">
      {/* Section A: Hero */}
      <HeroSection />

      {/* Section B: Sobre (Nossa história) */}
      <AboutSection />

      {/* Section C: Coleção (6 produtos com modal WhatsApp) */}
      <CollectionSection />

      {/* Section D: Ateliê (Processo em 3 passos com selo 100% feito à mão) */}
      <AtelierSection />

      {/* Section E: Depoimentos (Carrossel com autoplay, touch swipe, setas e dots) */}
      <TestimonialsSection />

      {/* Section F: Contato (Formulário com validação, toast 4s e botões sociais) */}
      <ContactSection />
    </div>
  )
}

export default Index
