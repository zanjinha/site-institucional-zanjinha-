import React from 'react'
import { ArrowDown, Heart, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StitchedHeart } from './StitchedHeart'

export const HeroSection: React.FC = () => {
  const handleScrollTo = (targetId: string) => {
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="inicio"
      className="relative min-h-dvh flex flex-col justify-between pt-28 sm:pt-32 pb-10 px-4 sm:px-6 lg:px-8 bg-linho bg-trama overflow-hidden"
    >
      {/* Formas orgânicas flutuantes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-rosa/30 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-20 w-80 h-80 sm:w-96 sm:h-96 rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-terracotta/25 blur-2xl animate-float-slow [animation-delay:2s]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-1/4 w-60 h-60 rounded-full bg-rosa/20 blur-2xl animate-float-slow [animation-delay:4s]"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-36 left-12 w-4 h-4 rounded-full bg-terracotta/40 animate-float-slow [animation-delay:1.5s]"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-28 right-16 w-5 h-5 rounded-full bg-rosa/60 animate-float-slow [animation-delay:3s]"
      />

      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex items-center my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 z-10">
            {/* Kicker */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rosa-soft border border-rosa/40">
              <Heart className="w-4 h-4 text-rosa fill-rosa/30" />
              <span className="font-script text-2xl sm:text-3xl text-rosa-dark font-medium tracking-wide">
                Artesanato que abraça
              </span>
            </div>

            {/* Headline com aspas decorativas */}
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -top-8 -left-2 sm:-left-8 font-serif text-7xl sm:text-8xl text-rosa/50 select-none leading-none"
              >
                “
              </span>
              <h1 className="relative font-serif text-4xl sm:text-5xl lg:text-6xl text-chocolate font-semibold tracking-tight leading-[1.12]">
                Lindas em sua essência,{' '}
                <span className="text-rosa-dark italic">cada arte uma identidade.</span>
              </h1>
              <span
                aria-hidden="true"
                className="absolute -bottom-10 right-0 sm:-right-6 font-serif text-7xl sm:text-8xl text-rosa/50 select-none leading-none"
              >
                ”
              </span>
            </div>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-chocolate/70 font-normal leading-relaxed max-w-2xl font-sans pt-2">
              Cada boneca de pano da Zanjinha é única, costurada à mão com carinho e cuidado em cada
              detalhe para levar afeto, decorar e transformar momentos especiais em lindas
              lembranças.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 w-full sm:w-auto">
              <Button
                type="button"
                onClick={() => handleScrollTo('sobre')}
                className="w-full sm:w-auto rounded-full bg-rosa hover:bg-rosa-dark text-white font-semibold text-base px-8 py-3.5 shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Conheça a Zanjinha
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleScrollTo('bonecas')}
                className="w-full sm:w-auto rounded-full border-2 border-terracotta text-chocolate hover:bg-terracotta/10 hover:border-terracotta font-semibold text-base px-8 py-3.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Ver as bonecas de pano
              </Button>
            </div>

            {/* Mini destaques */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm text-chocolate/70">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rosa" />
                Feito à mão
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-terracotta" />
                Lote único
              </span>
              <span className="inline-flex items-center gap-1.5">
                <StitchedHeart className="w-3.5 h-3.5 text-rosa" />
                Com amor
              </span>
            </div>
          </div>

          {/* Right Column: Hero Image with breathe animation */}
          <div className="lg:col-span-5 flex justify-center items-center z-10">
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-rosa via-terracotta/40 to-rosa-soft rounded-[42px] -rotate-3 scale-105 blur-xs"
              />

              <div className="relative rounded-[36px] overflow-hidden p-3 bg-white/70 backdrop-blur-xs border-2 border-linho-dark shadow-xl">
                <div className="relative aspect-4/5 sm:aspect-square lg:aspect-4/5 overflow-hidden rounded-[28px] bg-linho-dark">
                  <img
                    src="https://img.usecurling.com/p/800/1000?q=rag+doll+handmade&color=pink"
                    alt="Boneca de pano artesanal Zanjinha vestindo vestido em tons de rosa antigo"
                    width={800}
                    height={1000}
                    fetchPriority="high"
                    className="w-full h-full object-cover animate-breathe"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-chocolate/30 via-transparent to-transparent pointer-events-none"
                  />

                  {/* Selo no canto da foto */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-linho-dark shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-rosa" />
                    <span className="font-sans text-xs font-semibold text-chocolate">
                      100% feito à mão
                    </span>
                  </div>
                </div>
              </div>

              {/* Tag decorativa lateral */}
              <div className="hidden sm:block absolute -bottom-5 -right-5 bg-linho border-2 border-rosa/50 rounded-2xl p-3 shadow-lg rotate-3">
                <p className="font-script text-xl text-rosa-dark leading-none">
                  com cheirinho de infância
                </p>
                <p className="font-sans text-[11px] text-chocolate/60 mt-0.5">
                  costurado ponto a ponto
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de rolagem */}
      <div className="w-full flex justify-center pt-6 z-10">
        <button
          type="button"
          onClick={() => handleScrollTo('sobre')}
          className="group flex flex-col items-center gap-1.5 text-xs text-chocolate/70 hover:text-rosa-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa rounded-full p-2"
          aria-label="Rolar para a seção Sobre a Zanjinha"
        >
          <span className="font-sans font-medium tracking-wide">Descubra nossa história</span>
          <div className="w-8 h-8 rounded-full border border-linho-dark group-hover:border-rosa flex items-center justify-center bg-white/50 animate-bounce-gentle transition-colors">
            <ArrowDown className="w-4 h-4 text-rosa" />
          </div>
        </button>
      </div>
    </section>
  )
}
