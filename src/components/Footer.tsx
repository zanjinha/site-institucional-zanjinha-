import React from 'react'
import { StitchedHeart } from './StitchedHeart'
import { Instagram, Mail, Phone, Heart } from 'lucide-react'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-[#6B4F43] text-[#FAF6F0] overflow-hidden">
      {/* Organic Wavy SVG Top Border */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none transform -translate-y-[98%] pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-10 sm:h-14 lg:h-16 text-[#6B4F43]"
          fill="currentColor"
        >
          <path d="M0,0 C150,85 350,-35 500,45 C650,125 900,10 1200,50 L1200,120 L0,120 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-[#FAF6F0]/15">
          {/* Column 1: Brand message + Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-serif text-3xl font-medium tracking-tight text-[#FAF6F0]">
                Zanjinha
              </span>
              <StitchedHeart className="w-5 h-5 text-blush" />
            </div>
            <p className="font-script text-xl text-blush leading-tight">
              Bonecas de pano feitas com amor, para guardar no coração.
            </p>
            <p className="text-sm text-[#FAF6F0]/80 leading-relaxed font-sans">
              Um ateliê brasileiro que desacelera o tempo e transforma algodão puro, linhas e
              memórias afetivas em companheiras de infância e aconchego.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold tracking-wide text-blush">Navegação</h3>
            <ul className="space-y-2.5 text-sm font-sans" role="list">
              <li>
                <a
                  href="#inicio"
                  className="text-[#FAF6F0]/85 hover:text-blush transition-colors hover:translate-x-1 inline-block"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#sobre"
                  className="text-[#FAF6F0]/85 hover:text-blush transition-colors hover:translate-x-1 inline-block"
                >
                  Nossa história
                </a>
              </li>
              <li>
                <a
                  href="#colecao"
                  className="text-[#FAF6F0]/85 hover:text-blush transition-colors hover:translate-x-1 inline-block"
                >
                  A coleção
                </a>
              </li>
              <li>
                <a
                  href="#atelie"
                  className="text-[#FAF6F0]/85 hover:text-blush transition-colors hover:translate-x-1 inline-block"
                >
                  O nosso ateliê
                </a>
              </li>
              <li>
                <a
                  href="#depoimentos"
                  className="text-[#FAF6F0]/85 hover:text-blush transition-colors hover:translate-x-1 inline-block"
                >
                  Depoimentos
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="text-[#FAF6F0]/85 hover:text-blush transition-colors hover:translate-x-1 inline-block"
                >
                  Fazer um pedido
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold tracking-wide text-blush">
              Ateliê & Contato
            </h3>
            <ul className="space-y-3 text-sm font-sans" role="list">
              <li>
                <a
                  href="https://wa.me/5511999998888?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20as%20bonecas%20Zanjinha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#FAF6F0]/85 hover:text-blush transition-colors group"
                >
                  <Phone className="w-4 h-4 text-sage group-hover:scale-110 transition-transform" />
                  <span>(11) 99999-8888 (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@zanjinha.com.br"
                  className="flex items-center gap-2.5 text-[#FAF6F0]/85 hover:text-blush transition-colors group"
                >
                  <Mail className="w-4 h-4 text-sage group-hover:scale-110 transition-transform" />
                  <span>contato@zanjinha.com.br</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#FAF6F0]/85 hover:text-blush transition-colors group"
                >
                  <Instagram className="w-4 h-4 text-sage group-hover:scale-110 transition-transform" />
                  <span>@zanjinha.bonecas</span>
                </a>
              </li>
            </ul>
            <p className="text-xs text-[#FAF6F0]/60 pt-1">
              Atendimento de segunda a sexta, das 9h às 18h.
            </p>
          </div>

          {/* Column 4: Ethical & Craftsmanship manifesto */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold tracking-wide text-blush">
              Produção Consciente
            </h3>
            <p className="text-sm text-[#FAF6F0]/80 leading-relaxed font-sans">
              Trabalhamos em pequena escala, com respeito ao tempo das mãos e à natureza. Nossas
              embalagens são 100% recicláveis e livres de plásticos de uso único.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF6F0]/10 border border-[#FAF6F0]/20 text-xs text-blush">
              <Heart className="w-3.5 h-3.5 fill-current text-terracotta" />
              <span>Garantia de afeto e acabamento primoroso</span>
            </div>
          </div>
        </div>

        {/* Bottom bar: "Feito com carinho no Brasil" with tiny heart */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6F0]/70 font-sans">
          <p>© {currentYear} Zanjinha Artesanato. Todos os direitos reservados.</p>
          <div className="flex items-center gap-1.5">
            <span>Feito com carinho no Brasil</span>
            <StitchedHeart className="w-4 h-4 text-terracotta inline-block" />
          </div>
        </div>
      </div>
    </footer>
  )
}
