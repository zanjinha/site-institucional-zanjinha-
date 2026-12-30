import React from 'react'
import { Instagram, Facebook, Mail, MessageCircle } from 'lucide-react'
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  FACEBOOK_NAME,
  FACEBOOK_URL,
  EMAIL,
  buildWhatsappLink,
  WHATSAPP_DEFAULT_MESSAGE,
} from '@/data/content'

export const Footer: React.FC = () => {
  const handleNavClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-chocolate text-linho relative overflow-hidden">
      {/* Trama decorativa no topo */}
      <div aria-hidden="true" className="h-1.5 bg-trama-linha" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Marca */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex w-fit items-center justify-center rounded-2xl bg-linho p-4 sm:p-6 shadow-md ring-1 ring-white/10">
              <img
                src="https://dagtlwojkqyivnjgveda.supabase.co/storage/v1/object/public/message-attachments/0bf9e6f9-37b3-47f4-a088-69fc8489239d/nova-logo-zanjinha-d536f.png"
                alt="Zanjinha - Artesanato com afeto"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
                className="block mx-auto w-[min(100%,20rem)] sm:w-[min(100%,26rem)] h-auto"
              />
            </div>
            <p className="font-script text-xl sm:text-2xl text-rosa-soft leading-snug">
              Artesanato feito com carinho, detalhe por detalhe.
            </p>
          </div>

          {/* Navegação */}
          <nav className="md:col-span-3 space-y-2.5" aria-label="Navegação do rodapé">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-rosa-soft/80 mb-1">
              Navegue
            </h3>
            {[
              { label: 'Início', id: 'inicio' },
              { label: 'Sobre a Zanjinha', id: 'sobre' },
              { label: 'Bonecas de Pano', id: 'bonecas' },
              { label: 'Contato', id: 'contato' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleNavClick(item.id)}
                className="block text-sm text-linho/80 hover:text-white transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Contato e redes */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-rosa-soft/80 mb-1">
              Fale com a gente
            </h3>

            <a
              href={buildWhatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-linho/80 hover:text-white transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa rounded-sm"
            >
              <MessageCircle className="w-4 h-4 text-rosa-soft" aria-hidden="true" />
              WhatsApp (64) 3623-4442
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-linho/80 hover:text-white transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa rounded-sm"
            >
              <Instagram className="w-4 h-4 text-rosa-soft" aria-hidden="true" />
              {INSTAGRAM_HANDLE}
            </a>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-linho/80 hover:text-white transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa rounded-sm"
            >
              <Facebook className="w-4 h-4 text-rosa-soft" aria-hidden="true" />
              {FACEBOOK_NAME}
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-2.5 text-sm text-linho/80 hover:text-white transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa rounded-sm break-all"
            >
              <Mail className="w-4 h-4 text-rosa-soft shrink-0" aria-hidden="true" />
              {EMAIL}
            </a>
          </div>
        </div>
      </div>

      {/* Linha final */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-center">
          <p className="text-xs sm:text-sm text-linho/70">
            © 2026 | Zanjinha — Bonecas de pano artesanais.
          </p>
        </div>
      </div>
    </footer>
  )
}
