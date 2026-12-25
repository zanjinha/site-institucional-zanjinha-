import React from 'react'
import { ATELIER_STEPS } from '@/data/content'
import { Scissors, Sparkles, Heart } from 'lucide-react'

export const AtelierSection: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'scissors':
        return Scissors
      case 'needle':
        return Sparkles
      case 'heart':
      default:
        return Heart
    }
  }

  return (
    <section
      id="atelie"
      className="relative bg-terracotta text-[#FAF6F0] py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      {/* Top Wavy SVG Transition */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none transform -translate-y-[98%] pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-10 sm:h-14 lg:h-16 text-terracotta"
          fill="currentColor"
        >
          <path d="M0,0 C200,65 400,-25 600,45 C800,115 1000,15 1200,60 L1200,120 L0,120 Z" />
        </svg>
      </div>

      {/* Decorative Parallax Background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-10 w-96 h-96 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-10 w-96 h-96 rounded-full bg-[#4A3B32]/25 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large photo of artisan hands with rotating circular stamp */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-md">
              {/* Outer organic border glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-white/20 rounded-[38px] rotate-3 scale-102"
              />

              {/* Main Photo Card */}
              <div className="relative rounded-[32px] overflow-hidden p-2.5 bg-white/20 backdrop-blur-xs border border-white/30 shadow-2xl">
                <div className="aspect-4/5 w-full rounded-[26px] overflow-hidden bg-white/10">
                  <img
                    src="https://img.usecurling.com/p/800/1000?q=handcrafted+doll+artisan+hands&color=orange"
                    alt="Mãos da artesã do Ateliê Zanjinha finalizando cuidadosamente uma boneca de pano"
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Circular Rotating Stamp Badge: "100% FEITO À MÃO" */}
              <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-8 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#FAF6F0] text-[#4A3B32] shadow-2xl border-4 border-blush flex items-center justify-center p-2 z-20">
                <div className="relative w-full h-full animate-spin-slow flex items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full overflow-visible"
                    aria-hidden="true"
                  >
                    <path
                      id="circlePath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      fill="none"
                    />
                    <text fontSize="9.2" fontWeight="bold" fill="#4A3B32" letterSpacing="2.8">
                      <textPath href="#circlePath" startOffset="0%">
                        • 100% FEITO À MÃO • ARTESANAL
                      </textPath>
                    </text>
                  </svg>
                  {/* Central Heart Icon in Stamp */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-terracotta fill-terracotta" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Heading and 3-step process list */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="font-script text-2xl sm:text-3xl text-blush">
                Processo e dedicação
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#FAF6F0]">
                O nosso ateliê
              </h2>
              <p className="text-base sm:text-lg text-[#FAF6F0]/85 font-sans leading-relaxed max-w-xl">
                Criamos cada boneca no ritmo do coração. Sem esteiras mecânicas, sem pressa. Conheça
                as três etapas essenciais do nosso método de confecção.
              </p>
            </div>

            {/* 3 Steps with fade-in-up stagger styling */}
            <div className="space-y-6">
              {ATELIER_STEPS.map((step, idx) => {
                const IconComp = getIcon(step.icon)
                return (
                  <div
                    key={step.number}
                    className="flex flex-col sm:flex-row items-start gap-4 p-5 sm:p-6 rounded-[24px] bg-white/10 hover:bg-white/15 backdrop-blur-xs border border-white/20 transition-all duration-300 shadow-sm"
                    style={{ animationDelay: `${idx * 150}ms` }}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF6F0] text-terracotta flex items-center justify-center shrink-0 shadow-md">
                      <IconComp className="w-6 h-6" />
                    </div>

                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-script text-xl text-blush font-semibold">
                          Passo {step.number}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-blush" />
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF6F0]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base font-semibold text-blush">
                        {step.description}
                      </p>
                      <p className="text-xs sm:text-sm text-[#FAF6F0]/80 leading-relaxed font-sans pt-1">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wavy SVG Transition */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none transform translate-y-[98%] pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-10 sm:h-14 lg:h-16 text-terracotta"
          fill="currentColor"
        >
          <path d="M0,60 C200,10 400,90 600,30 C800,-30 1000,70 1200,10 L1200,0 L0,0 Z" />
        </svg>
      </div>
    </section>
  )
}
