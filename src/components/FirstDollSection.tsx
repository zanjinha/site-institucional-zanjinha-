import React from 'react'
import { ArrowRight, Ruler, BookOpen, Scissors, GraduationCap, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FIRST_DOLL_HIGHLIGHTS } from '@/data/content'
import { StitchedHeart } from './StitchedHeart'

// Ícones na mesma ordem de FIRST_DOLL_HIGHLIGHTS
const HIGHLIGHT_ICONS = [Ruler, BookOpen, Scissors, GraduationCap, Wallet]

export const FirstDollSection: React.FC = () => {
  const handleQueroConhecer = () => {
    const contatoEl = document.getElementById('contato')
    if (contatoEl) {
      contatoEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="minha-primeira-boneca"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-linho bg-trama relative overflow-hidden"
    >
      {/* Formas orgânicas de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-32 w-96 h-96 rounded-full bg-rosa/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-terracotta/20 blur-3xl"
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Imagem do projeto (área reservada: trocar o src por uma foto do projeto) */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center reveal">
            <div className="relative w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[36px] bg-rosa-soft rotate-3 scale-95"
              />
              <div className="relative rounded-[30px] overflow-hidden p-3 bg-white border-2 border-linho-dark shadow-xl">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-linho-dark">
                  <img
                    src="https://img.usecurling.com/p/800/1000?q=sewing+kit+fabric&color=pink"
                    alt="Kit de costura com tecidos, linhas e molde para criar a primeira boneca de pano"
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Conteúdo */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="flex flex-wrap items-center gap-3 reveal">
              <div className="inline-flex items-center gap-2">
                <StitchedHeart className="w-5 h-5 text-rosa" />
                <span className="font-script text-2xl sm:text-3xl text-rosa-dark font-medium">
                  Minha Primeira Boneca
                </span>
              </div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-chocolate text-linho text-xs sm:text-sm font-semibold">
                Projeto digital — em breve
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-chocolate font-semibold tracking-tight leading-[1.18] reveal">
              Crie sua primeira boneca, mesmo sem experiência.
            </h2>

            <p className="text-base sm:text-lg text-chocolate/75 leading-relaxed font-sans max-w-2xl reveal">
              Um projeto pensado para quem sempre teve vontade de costurar uma boneca de pano, mas
              não sabia por onde começar.
            </p>

            {/* Destaques em formato de botões com ícone */}
            <ul className="flex flex-wrap gap-3 pt-1">
              {FIRST_DOLL_HIGHLIGHTS.map((item, index) => {
                const Icon = HIGHLIGHT_ICONS[index]
                return (
                  <li
                    key={item}
                    className="reveal"
                    style={{ ['--reveal-delay' as string]: `${index * 70}ms` }}
                  >
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border-2 border-rosa/40 shadow-xs text-sm sm:text-base font-semibold text-chocolate">
                      <Icon className="w-4 h-4 text-rosa-dark shrink-0" aria-hidden="true" />
                      {item}
                    </span>
                  </li>
                )
              })}
            </ul>

            <div className="pt-3 reveal">
              <Button
                type="button"
                onClick={handleQueroConhecer}
                className="rounded-full bg-rosa hover:bg-rosa-dark text-white font-semibold text-base px-8 py-3.5 shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Quero Conhecer
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
