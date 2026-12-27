import React from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '@/data/content'
import { AtelierSection } from './AtelierSection'

export const CollectionSection: React.FC = () => {
  return (
    <section
      id="bonecas"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-rosa relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-24 w-80 h-80 rounded-full bg-white/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-40 -right-24 w-96 h-96 rounded-full bg-terracotta/30 blur-3xl"
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Cabeçalho da seção */}
        <div className="text-center space-y-4 mb-12 sm:mb-16">
          <span className="font-script text-2xl sm:text-3xl text-chocolate font-medium reveal inline-block">
            nossas criações
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-chocolate font-semibold tracking-tight leading-[1.15] reveal">
            Bonecas feitas para abraçar histórias.
          </h2>
          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="text-base sm:text-lg text-chocolate/80 leading-relaxed reveal">
              Cada boneca carrega uma identidade, um cuidado e um pedacinho do carinho de quem a
              criou.
            </p>
            <p className="text-base sm:text-lg text-chocolate/80 leading-relaxed reveal">
              Em breve, novidades e mais criações por aqui. Acompanhe a Zanjinha nas redes sociais
              para ver cada nova boneca de pertinho.
            </p>
          </div>
        </div>

        {/* Grid de bonecas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PRODUCTS.map((doll, index) => (
            <article
              key={doll.id}
              className="group reveal"
              style={{ ['--reveal-delay' as string]: `${(index % 3) * 100}ms` }}
            >
              <Link
                to={`/boneca/${doll.id}`}
                className="block w-full rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chocolate focus-visible:ring-offset-2 focus-visible:ring-offset-rosa"
                aria-label={`Ver detalhes de ${doll.name}`}
              >
                <div className="relative aspect-4/5 overflow-hidden bg-linho-dark">
                  <img
                    src={doll.image}
                    alt={`Boneca artesanal ${doll.name} — ${doll.subtitle}`}
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-chocolate/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-chocolate px-3 py-1.5 rounded-full border border-linho-dark">
                    sob encomenda
                  </span>
                </div>
                <div className="p-5 sm:p-6 space-y-1.5">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-chocolate group-hover:text-rosa-dark transition-colors">
                    {doll.name}
                  </h3>
                  <p className="font-script text-lg text-terracotta leading-tight">
                    {doll.subtitle}
                  </p>
                  <p className="text-sm text-chocolate/70 leading-relaxed line-clamp-2">
                    {doll.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-rosa-dark pt-1">
                    Ver detalhes
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Selo giratório + processo em 3 passos */}
        <AtelierSection />
      </div>
    </section>
  )
}
