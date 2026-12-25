import React from 'react'
import { Heart, HandMetal, Sparkles, Feather } from 'lucide-react'
import { StitchedHeart } from './StitchedHeart'

export const AboutSection: React.FC = () => {
  const values = [
    {
      title: 'Feito à mão',
      description: 'Cada ponto e corte guiados pelo compasso humano.',
      icon: HandMetal,
    },
    {
      title: 'Algodão natural',
      description: 'Tecidos 100% puros, seguros para abraçar e ninar.',
      icon: Feather,
    },
    {
      title: 'Lote único',
      description: 'Tiragens reduzidas onde nenhuma boneca é idêntica.',
      icon: Sparkles,
    },
    {
      title: 'Com amor',
      description: 'O afeto artesanal impresso em cada detalhe.',
      icon: Heart,
    },
  ]

  return (
    <section
      id="sobre"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF6F0] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Polaroid Collage with rotated cards */}
          <div className="lg:col-span-6 relative flex justify-center items-center py-6">
            <div className="relative w-full max-w-md sm:max-w-lg h-[460px] sm:h-[520px]">
              {/* Decorative background shape */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-[40px] bg-blush/40 transform -rotate-6 scale-95"
              />

              {/* Photo 1 (Back left - Fabrics / Studio): slight tilt -8deg */}
              <div className="absolute top-4 left-2 sm:left-4 w-48 sm:w-56 bg-white p-3 pb-5 rounded-2xl shadow-lg border border-[#E5D6CD] transform -rotate-6 hover:rotate-0 transition-transform duration-300 z-10">
                <div className="aspect-square overflow-hidden rounded-xl bg-cream-dark">
                  <img
                    src="https://img.usecurling.com/p/600/600?q=sewing+fabric+cotton&color=orange"
                    alt="Rolos de tecido de algodão e linho no ateliê Zanjinha"
                    width={600}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-script text-center text-terracotta text-sm mt-2.5">
                  tecidos naturais selecionados
                </p>
              </div>

              {/* Photo 2 (Center right - Hands sewing): tilt +5deg */}
              <div className="absolute top-16 right-2 sm:right-4 w-52 sm:w-60 bg-white p-3 pb-5 rounded-2xl shadow-xl border border-[#E5D6CD] transform rotate-6 hover:rotate-0 transition-transform duration-300 z-20">
                <div className="aspect-square overflow-hidden rounded-xl bg-cream-dark">
                  <img
                    src="https://img.usecurling.com/p/600/600?q=hands+sewing+needle&color=green"
                    alt="Mãos da artesã costurando ponto a ponto com linha e agulha"
                    width={600}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-script text-center text-terracotta text-sm mt-2.5">
                  cada ponto no seu tempo
                </p>
              </div>

              {/* Photo 3 (Bottom center - Doll in progress): tilt -2deg */}
              <div className="absolute bottom-4 left-10 sm:left-16 w-56 sm:w-64 bg-white p-3.5 pb-6 rounded-2xl shadow-2xl border border-[#E5D6CD] transform -rotate-2 hover:rotate-0 transition-transform duration-300 z-30">
                <div className="aspect-4/3 overflow-hidden rounded-xl bg-cream-dark">
                  <img
                    src="https://img.usecurling.com/p/600/450?q=cloth+doll+craft&color=pink"
                    alt="Boneca de pano em construção na mesa de trabalho"
                    width={600}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-center gap-1.5 mt-2.5">
                  <StitchedHeart className="w-3.5 h-3.5 text-terracotta" />
                  <p className="font-script text-center text-terracotta text-sm font-semibold">
                    nascendo um novo abraço
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Values block */}
          <div className="lg:col-span-6 space-y-6">
            {/* Label in script */}
            <div className="inline-flex items-center gap-2">
              <span className="font-script text-2xl sm:text-3xl text-terracotta font-medium">
                Nossa história
              </span>
              <div className="h-0.5 w-12 bg-blush" />
            </div>

            {/* Heading in serif */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#4A3B32] font-semibold tracking-tight leading-[1.18]">
              Onde cada ponto conta uma história.
            </h2>

            {/* Paragraphs */}
            <div className="space-y-4 text-base sm:text-lg text-[#8A7368] leading-relaxed font-sans">
              <p>
                A <strong className="text-[#4A3B32] font-semibold">Zanjinha</strong> nasceu de uma
                antiga caixinha de costura de madeira, repleta de carretéis de linha colorida,
                retalhos florais e as memórias ternas de uma avó que transformava sobras de tecido
                nas companheiras mais fiéis da infância.
              </p>
              <p>
                Em um mundo cada vez mais acelerado e dominado pelo plástico e telas frias,
                escolhemos ir no sentido oposto: desacelerar o ritmo, respeitar o tempo das mãos e
                devolver o calor humano, a maciez e a doçura aos brinquedos de pano.
              </p>
              <p>
                Acreditamos que brinquedos artesanais têm alma. Eles não quebram ao cair, não
                precisam de pilhas e acolhem sem pressa os segredos, o choro manso e os sorrisos das
                crianças — criando elos que atravessam gerações.
              </p>
            </div>

            {/* Values Grid */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v) => {
                const IconComponent = v.icon
                return (
                  <div
                    key={v.title}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/70 border border-[#E5D6CD] shadow-xs"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blush/40 flex items-center justify-center shrink-0 text-terracotta">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-semibold text-[#4A3B32]">
                        {v.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#8A7368] leading-snug">
                        {v.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Decorative Quote */}
            <div className="pt-4 border-l-4 border-terracotta pl-4 sm:pl-6 my-4 bg-blush/15 py-3 rounded-r-2xl">
              <p className="font-script text-2xl sm:text-3xl text-terracotta leading-snug">
                “Cada boneca leva um pedacinho do nosso cuidado e a promessa de um abraço sincero.”
              </p>
              <span className="font-sans text-xs text-[#8A7368] font-medium mt-1 block">
                — Do caderno de anotações do Ateliê Zanjinha
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
