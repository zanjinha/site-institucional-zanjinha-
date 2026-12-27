import React from 'react'
import { Hand, Sparkles, Heart, Flower2 } from 'lucide-react'
import { ABOUT_HIGHLIGHTS } from '@/data/content'

// Ícones na mesma ordem de ABOUT_HIGHLIGHTS
const HIGHLIGHT_ICONS = [Hand, Sparkles, Flower2, Heart]

export const AboutSection: React.FC = () => {
  return (
    <section
      id="sobre"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-linho relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto space-y-10 sm:space-y-12">
        {/* Cabeçalho e textos */}
        <div className="text-center space-y-5">
          <div className="inline-flex items-center gap-2 reveal">
            <div className="h-0.5 w-12 bg-rosa" />
            <span className="font-script text-2xl sm:text-3xl text-rosa-dark font-medium">
              Sobre a Zanjinha
            </span>
            <div className="h-0.5 w-12 bg-rosa" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-chocolate font-semibold tracking-tight leading-[1.18] reveal">
            Lindas em sua essência, cada arte uma identidade.
          </h2>

          <div className="space-y-4 max-w-3xl mx-auto text-base sm:text-lg text-chocolate/75 leading-relaxed font-sans reveal">
            <p>
              A <strong className="text-chocolate font-semibold">Zanjinha</strong> nasceu do amor
              pelo artesanato e da vontade de transformar criatividade e carinho em produtos
              especiais. Cada boneca de pano é criada à mão, com tempo, dedicação e aquele cuidado
              que só o feito à mão tem.
            </p>
            <p>
              Acreditamos que uma boneca de pano é muito mais do que um brinquedo: é companhia, é
              memória afetiva, é um pedacinho de carinho costurado à mão para abraçar momentos
              especiais.
            </p>
          </div>
        </div>

        {/* Foto (área reservada: trocar o src por uma foto do ateliê) */}
        <div className="relative w-full max-w-3xl mx-auto reveal">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[36px] bg-rosa-soft rotate-2 scale-[0.97]"
          />
          <div className="relative rounded-[30px] overflow-hidden p-3 bg-white border-2 border-linho-dark shadow-xl">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-linho-dark">
              <img
                src="https://img.usecurling.com/p/1200/900?q=sewing+hands+craft&color=pink"
                alt="Mãos da artesã da Zanjinha costurando uma boneca de pano"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Destaques */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {ABOUT_HIGHLIGHTS.map((item, index) => {
            const Icon = HIGHLIGHT_ICONS[index]
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 p-5 rounded-2xl bg-white/80 border border-linho-dark shadow-xs reveal"
                style={{ ['--reveal-delay' as string]: `${index * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-rosa-soft flex items-center justify-center shrink-0 text-rosa-dark">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-semibold text-chocolate">
                    {item.title}
                  </h3>
                  <p className="text-sm text-chocolate/70 leading-snug mt-1">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
