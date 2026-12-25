import React from 'react'
import { ArrowDown, Heart, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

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
      className="relative min-h-dvh flex flex-col justify-between pt-24 sm:pt-28 pb-10 px-4 sm:px-6 lg:px-8 bg-[#FAF6F0] overflow-hidden"
    >
      {/* Floating Organic Decorative Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-blush/35 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-20 w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-sage/30 blur-3xl animate-float-slow [animation-delay:2s]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-1/4 w-60 h-60 rounded-full bg-blush/20 blur-2xl animate-float-slow [animation-delay:4s]"
      />

      {/* Decorative floating mini craft dots */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-36 left-12 w-4 h-4 rounded-full bg-terracotta/40 animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-1/2 left-6 w-3 h-3 rounded-full bg-sage/60 animate-float-slow [animation-delay:1.5s]"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-28 right-16 w-5 h-5 rounded-full bg-blush/70 animate-float-slow [animation-delay:3s]"
      />

      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex items-center my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 z-10">
            {/* Kicker */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blush/40 border border-blush/80 shadow-xs">
              <Heart className="w-4 h-4 text-terracotta fill-terracotta/30" />
              <span className="font-script text-2xl sm:text-3xl text-terracotta font-medium tracking-wide">
                Artesanato que abraça
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#4A3B32] font-semibold tracking-tight leading-[1.12]">
              Bonecas de pano feitas com amor,{' '}
              <span className="text-terracotta underline decoration-blush decoration-wavy decoration-2">
                para guardar no coração.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-[#8A7368] font-normal leading-relaxed max-w-2xl font-sans">
              Cada Zanjinha é única, costurada à mão com carinho para acompanhar a infância, o sono
              e a imaginação. Algodão natural, rostos bordados e afeto em cada ponto.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2 w-full sm:w-auto">
              <Button
                type="button"
                onClick={() => handleScrollTo('colecao')}
                className="w-full sm:w-auto rounded-full bg-terracotta hover:bg-terracotta-hover text-[#FAF6F0] font-semibold text-base px-8 py-3.5 shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Conhecer a coleção
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleScrollTo('sobre')}
                className="w-full sm:w-auto rounded-full border-2 border-terracotta text-terracotta hover:bg-blush/30 hover:text-terracotta-hover font-semibold text-base px-8 py-3.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Nossa história
              </Button>
            </div>

            {/* Mini Trust Highlights */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm text-[#8A7368]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#6FA08C]" />
                100% Algodão Puro
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-terracotta" />
                Feito à Mão no Brasil
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sage" />
                Sem Peças Plásticas
              </span>
            </div>
          </div>

          {/* Right Column: Hero Image with Wavy Frame and Breathe Animation */}
          <div className="lg:col-span-5 flex justify-center items-center z-10">
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-none">
              {/* Background decorative blob behind frame */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-blush via-sage/40 to-terracotta/20 rounded-[42px] -rotate-3 scale-105 filter blur-xs"
              />

              {/* Soft wavy/organic frame holding the doll */}
              <div className="relative rounded-[36px] overflow-hidden p-3 bg-white/70 backdrop-blur-xs border-2 border-[#E5D6CD] shadow-xl">
                <div className="relative aspect-4/5 sm:aspect-square lg:aspect-4/5 overflow-hidden rounded-[28px] bg-cream-dark">
                  <img
                    src="https://img.usecurling.com/p/800/1000?q=rag+doll+handmade&color=orange"
                    alt="Boneca de pano artesanal Zanjinha vestindo vestido em tons terrosos com acabamento delicado"
                    width={800}
                    height={1000}
                    fetchPriority="high"
                    className="w-full h-full object-cover animate-breathe"
                  />
                  {/* Subtle warm light vignette */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#4A3B32]/30 via-transparent to-transparent pointer-events-none"
                  />

                  {/* Stamp badge in the photo corner */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#E5D6CD] shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-terracotta" />
                    <span className="font-sans text-xs font-semibold text-[#4A3B32]">
                      Edição Feita à Mão
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative side tag */}
              <div className="hidden sm:block absolute -bottom-5 -right-5 bg-[#FAF6F0] border-2 border-terracotta/50 rounded-2xl p-3 shadow-lg rotate-3">
                <p className="font-script text-xl text-terracotta leading-none">
                  com cheirinho de infância
                </p>
                <p className="font-sans text-[11px] text-[#8A7368] mt-0.5">embalado com carinho</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator with Gentle Bounce */}
      <div className="w-full flex justify-center pt-6 z-10">
        <button
          type="button"
          onClick={() => handleScrollTo('sobre')}
          className="group flex flex-col items-center gap-1.5 text-xs text-[#8A7368] hover:text-terracotta transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-full p-2"
          aria-label="Rolar para a seção Sobre"
        >
          <span className="font-sans font-medium tracking-wide">Descubra nossa história</span>
          <div className="w-8 h-8 rounded-full border border-[#E5D6CD] group-hover:border-terracotta flex items-center justify-center bg-white/50 animate-bounce-gentle transition-colors">
            <ArrowDown className="w-4 h-4 text-terracotta" />
          </div>
        </button>
      </div>
    </section>
  )
}
