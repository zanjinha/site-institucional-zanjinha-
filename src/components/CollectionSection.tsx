import React, { useState } from 'react'
import { PRODUCTS, type Product } from '@/data/content'
import { Sparkles, MessageCircle, X, Check, ShieldCheck, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StitchedHeart } from './StitchedHeart'

export const CollectionSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const openProductModal = (product: Product) => {
    setSelectedProduct(product)
  }

  const closeProductModal = () => {
    setSelectedProduct(null)
  }

  // Handle ESC key to close modal
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeProductModal()
      }
    }
    if (selectedProduct) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedProduct])

  return (
    <section
      id="colecao"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-cream-light relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2">
            <div className="h-0.5 w-8 bg-blush" />
            <span className="font-script text-2xl sm:text-3xl text-terracotta font-medium">
              A coleção
            </span>
            <div className="h-0.5 w-8 bg-blush" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#4A3B32] font-semibold tracking-tight">
            Bonecas feitas para serem amadas
          </h2>
          <p className="text-base sm:text-lg text-[#8A7368] font-sans">
            Conheça nossos modelos exclusivos, costurados à mão em algodão puro com vestidos
            personalizados e expressões calmas.
          </p>
        </div>

        {/* 6 Products Grid: 1 col mobile, 2 tablet, 3 desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group relative bg-[#FAF6F0] rounded-[24px] p-4 sm:p-5 border border-[#E5D6CD] shadow-[0_8px_30px_rgba(107,79,67,0.08)] hover:shadow-[0_16px_36px_rgba(107,79,67,0.14)] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Frame */}
              <div className="relative aspect-square sm:aspect-4/3 w-full overflow-hidden rounded-[20px] bg-cream-dark">
                <img
                  src={product.image}
                  alt={`Boneca de pano ${product.name} - ${product.subtitle}`}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transform transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Optional Badge */}
                {product.badge && (
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-terracotta border border-[#E5D6CD] shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-terracotta" />
                    <span>{product.badge}</span>
                  </div>
                )}

                {/* Overlay hover prompt button */}
                <div className="absolute inset-0 bg-[#4A3B32]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                  <span className="bg-white/95 text-[#4A3B32] font-semibold text-xs py-2 px-4 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    Clique para ver detalhes
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="pt-5 pb-2 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#4A3B32] group-hover:text-terracotta transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-terracotta font-medium mt-0.5">{product.subtitle}</p>
                  <p className="text-sm text-[#8A7368] leading-relaxed mt-2 line-clamp-2">
                    {product.shortDescription}
                  </p>
                </div>

                {/* Action Link: "Ver detalhes" with blush underline on hover */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openProductModal(product)}
                    className="group/link inline-flex items-center gap-1 text-sm font-semibold text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded py-1"
                    aria-label={`Ver detalhes completos de ${product.name}`}
                  >
                    <span className="relative">
                      Ver detalhes
                      <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-blush group-hover/link:w-full transition-all duration-300" />
                    </span>
                    <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Note below grid */}
        <div className="mt-14 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blush/25 border border-[#E5D6CD] text-xs sm:text-sm text-[#4A3B32] font-medium shadow-xs">
            <StitchedHeart className="w-4 h-4 text-terracotta" />
            <span>Cada peça é única — pequenas variações fazem parte do encanto do artesanal.</span>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={closeProductModal}
            aria-hidden="true"
          />

          {/* Modal Card Content */}
          <div className="relative w-full max-w-3xl bg-[#FAF6F0] rounded-[28px] border-2 border-[#E5D6CD] shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200">
            {/* Close button */}
            <button
              type="button"
              onClick={closeProductModal}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#4A3B32] hover:text-terracotta flex items-center justify-center shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta transition-colors"
              aria-label="Fechar detalhes da boneca"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal scrollable body */}
            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {/* Left: Product Image */}
                <div className="space-y-3">
                  <div className="aspect-square w-full rounded-[22px] overflow-hidden bg-cream-dark border border-[#E5D6CD] shadow-md">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      width={800}
                      height={800}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Availability badge */}
                  <div className="p-3 rounded-2xl bg-sage/25 border border-sage/50 flex items-center gap-2 text-xs font-semibold text-[#4A3B32]">
                    <ShieldCheck className="w-4 h-4 text-[#6FA08C]" />
                    <span>Disponível sob encomenda • Produção artesanal de 5 a 10 dias</span>
                  </div>
                </div>

                {/* Right: Info & Specs */}
                <div className="space-y-5">
                  <div>
                    <span className="font-script text-2xl text-terracotta">Coleção Zanjinha</span>
                    <h3
                      id="modal-product-title"
                      className="font-serif text-3xl font-semibold text-[#4A3B32]"
                    >
                      {selectedProduct.name}
                    </h3>
                    <p className="text-sm text-[#8A7368] font-medium mt-0.5">
                      {selectedProduct.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#4A3B32] leading-relaxed font-sans">
                    {selectedProduct.fullDescription}
                  </p>

                  {/* Materials list */}
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase tracking-wider font-bold text-[#8A7368]">
                      Materiais utilizados
                    </h4>
                    <ul className="space-y-1.5 text-xs text-[#4A3B32]" role="list">
                      {selectedProduct.materials.map((m, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-terracotta shrink-0 mt-0.5" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Dimensions & Care */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white/70 p-3.5 rounded-2xl border border-[#E5D6CD]">
                    <div>
                      <span className="font-bold text-[#4A3B32] block">Dimensões:</span>
                      <span className="text-[#8A7368]">{selectedProduct.dimensions}</span>
                    </div>
                    <div>
                      <span className="font-bold text-[#4A3B32] block">Cuidados:</span>
                      <span className="text-[#8A7368]">{selectedProduct.care}</span>
                    </div>
                  </div>

                  {/* WhatsApp Pre-filled link button & order notes */}
                  <div className="pt-2 space-y-3">
                    <Button
                      asChild
                      className="w-full rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold py-3.5 shadow-md flex items-center justify-center gap-2 text-sm transition-all hover:scale-[1.02]"
                    >
                      <a
                        href={`https://wa.me/5511999998888?text=${encodeURIComponent(
                          `Olá! Gostaria de encomendar a boneca ${selectedProduct.name} da coleção Zanjinha. Poderia me passar os detalhes de prazo e personalização?`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-4 h-4 fill-white text-transparent" />
                        <span>Consultar pelo WhatsApp</span>
                      </a>
                    </Button>

                    <div className="flex items-center justify-center gap-1.5 text-xs text-[#8A7368]">
                      <Heart className="w-3.5 h-3.5 text-terracotta fill-terracotta/40" />
                      <span>Sem fluxo de compra online • Atendimento humanizado direto</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
