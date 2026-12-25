import { Hand, Sparkles, Heart, Flower2 } from 'lucide-react'
import { StitchedHeart } from './StitchedHeart'

const VALUES = [
  {
    title: 'Feito à mão',
    description: 'Cada ponto e cada corte guiados pelas mãos, no tempo do afeto.',
    icon: Hand,
  },
  {
    title: 'Lote único',
    description: 'Peças únicas: nenhuma boneca é igual à outra.',
    icon: Sparkles,
  },
  {
    title: 'Com amor',
    description: 'Carinho em cada detalhe, do tecido à embalagem.',
    icon: Heart,
  },
  {
    title: 'Atenção em cada detalhe',
    description: 'Acabamento cuidadoso, bordado a bordado.',
    icon: Flower2,
  },
]

export const AboutSection: React.FC = () => {
  return (
    <section
      id="sobre"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-linho relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Foto principal */}
          <div className="lg:col-span-6 flex justify-center items-center reveal">
            <div className="relative w-full max-w-md sm:max-w-lg">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[40px] bg-rosa-soft -rotate-3 scale-95"
              />
              <div className="relative rounded-[32px] overflow-hidden p-3 bg-white border-2 border-linho-dark shadow-xl">
                <div className="aspect-4/5 w-full overflow-hidden rounded-[26px] bg-linho-dark">
                  <img
                    src="https://img.usecurling.com/p/800/1000?q=sewing+hands+craft&color=pink"
                    alt="Mãos da artesã da Zanjinha costurando uma boneca de pano"
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Polaroid pequena sobreposta */}
              <div className="absolute -bottom-6 -left-2 sm:-left-6 w-36 sm:w-44 bg-white p-2.5 pb-4 rounded-xl shadow-xl border border-linho-dark -rotate-6">
                <div className="aspect-square overflow-hidden rounded-lg bg-linho-dark">
                  <img
                    src="https://img.usecurling.com/p/500/500?q=cotton+fabric+rolls&color=pink"
                    alt="Tecidos de algodão e linho selecionados no ateliê"
                    width={500}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-script text-center text-rosa-dark text-sm mt-1.5">
                  tecidos escolhidos a dedo
                </p>
              </div>
            </div>
          </div>

          {/* História e valores */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 reveal">
              <span className="font-script text-2xl sm:text-3xl text-rosa-dark font-medium">
                Sobre a Zanjinha
              </span>
              <div className="h-0.5 w-12 bg-rosa" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-chocolate font-semibold tracking-tight leading-[1.18] reveal">
              Onde cada ponto conta uma história.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-chocolate/75 leading-relaxed font-sans reveal">
              <p>
                A <strong className="text-chocolate font-semibold">Zanjinha</strong> nasceu do amor
                pelo artesanato e pela vontade de transformar criatividade e carinho em produtos
                especiais. O que começou como passatempo virou um ateliê de bonecas de pano feitas
                uma a uma, com dedicação de quem ama o que faz.
              </p>
              <p>
                Cada peça é confeccionada à mão, do corte do tecido ao último ponto do bordado.
                Trabalhamos em pequenos lotes, respeitando o tempo das mãos e caprichando em cada
                detalhe — porque acreditamos que um brinquedo de pano carrega histórias, memórias e
                afeto.
              </p>
            </div>

            {/* Valores */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VALUES.map((v) => {
                const IconComponent = v.icon
                return (
                  <div
                    key={v.title}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/80 border border-linho-dark shadow-xs reveal"
                    style={{ ['--reveal-delay' as string]: '80ms' }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-rosa-soft flex items-center justify-center shrink-0 text-rosa-dark">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-semibold text-chocolate">
                        {v.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-chocolate/70 leading-snug">
                        {v.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Citação */}
            <div className="pt-4 border-l-4 border-rosa pl-4 sm:pl-6 py-3 rounded-r-2xl bg-rosa-soft/60 reveal">
              <p className="font-script text-2xl sm:text-3xl text-rosa-dark leading-snug">
                “Cada boneca leva um pedacinho do nosso cuidado.”
              </p>
              <span className="font-sans text-xs text-chocolate/60 font-medium mt-1 block">
                — Ateliê Zanjinha
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
