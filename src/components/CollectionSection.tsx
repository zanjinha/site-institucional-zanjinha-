import React, { useState } from 'react'
import { X, MessageCircle, Ruler, Shirt, HeartHandshake } from 'lucide-react'
import { PRODUCTS, buildWhatsappLink, type Product } from '@/data/content'
import { Button } from '@/components/ui/button'
import { StitchedHeart } from './StitchedHeart'
import { AtelierSection } from './AtelierSection'

export const CollectionSection: React.FC = () => {
  const [selectedDoll, setSelectedDoll] = useState<Product | null>(null)
  const closeBtnRef = React.useRef<HTMLButtonElement>(null)

  const handleOpenModal = (doll: Product) => {
    setSelectedDoll(doll)
  }

  const handleCloseModal = () => {
    setSelectedDoll(null)
  }

  // Bloqueia scroll, fecha com Escape e move o foco ao abrir o modal
  React.useEffect(() => {
    if (selectedDoll) {
      document.body.style.overflow = 'hidden'
      // pequeno atraso para o modal existir no DOM
      const t = setTimeout(() => closeBtnRef.current?.focus(), 50)
      return () => {
        clearTimeout(t)
        document.body.style.overflow = ''
      }
    }
  }, [selectedDoll])

  React.useEffect(() => {
    if (!selectedDoll) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseModal()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedDoll])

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
              <button
                type="button"
                onClick={() => handleOpenModal(doll)}
                className="w-full text-left rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chocolate focus-visible:ring-offset-2 focus-visible:ring-offset-rosa"
                aria-haspopup="dialog"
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
              </button>
            </article>
          ))}
        </div>

        {/* Selo giratório + processo em 3 passos */}
        <AtelierSection />
      </div>

      {/* Modal de detalhes */}
      {selectedDoll && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doll-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="fixed inset-0 bg-chocolate/60 backdrop-blur-xs"
            onClick={handleCloseModal}
            aria-hidden="true"
          />

          <div className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto bg-linho rounded-3xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleCloseModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-chocolate hover:bg-rosa-soft shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa"
              aria-label="Fechar detalhes da boneca"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Imagem */}
              <div className="relative aspect-4/3 md:aspect-auto md:min-h-full bg-linho-dark">
                <img
                  src={selectedDoll.image}
                  alt={`Boneca artesanal ${selectedDoll.name}`}
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover md:rounded-l-3xl"
                />
              </div>

              {/* Conteúdo */}
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <h3
                    id="doll-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-semibold text-chocolate"
                  >
                    {selectedDoll.name}
                  </h3>
                  <p className="font-script text-xl text-terracotta">{selectedDoll.subtitle}</p>
                </div>

                <p className="text-sm sm:text-base text-chocolate/75 leading-relaxed">
                  {selectedDoll.fullDescription}
                </p>

                {/* Materiais */}
                <div>
                  <h4 className="flex items-center gap-2 font-serif text-base font-semibold text-chocolate mb-2">
                    <Shirt className="w-4 h-4 text-rosa" />
                    Materiais
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedDoll.materials.map((m) => (
                      <li key={m} className="flex items-start gap-2 text-sm text-chocolate/75">
                        <StitchedHeart className="w-3.5 h-3.5 text-rosa shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dimensões e cuidados */}
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Ruler className="w-4 h-4 text-rosa shrink-0 mt-0.5" />
                    <p className="text-sm text-chocolate/75">
                      <strong className="text-chocolate font-semibold">Dimensões:</strong>{' '}
                      {selectedDoll.dimensions}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <HeartHandshake className="w-4 h-4 text-rosa shrink-0 mt-0.5" />
                    <p className="text-sm text-chocolate/75">
                      <strong className="text-chocolate font-semibold">Cuidados:</strong>{' '}
                      {selectedDoll.care}
                    </p>
                  </div>
                </div>

                {/* CTA WhatsApp */}
                <div className="pt-2 space-y-2">
                  <Button
                    type="button"
                    asChild
                    className="w-full rounded-full bg-terracotta hover:bg-terracotta-dark text-white font-semibold py-3 shadow-md hover:shadow-lg transition-all"
                  >
                    <a
                      href={buildWhatsappLink(
                        `Olá! Vim pelo site da Zanjinha e gostaria de consultar a disponibilidade da ${selectedDoll.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Consultar pelo WhatsApp
                    </a>
                  </Button>
                  <p className="text-center text-xs text-chocolate/60 font-medium">
                    Disponível sob encomenda
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
