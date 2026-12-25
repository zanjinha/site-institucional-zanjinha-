import React, { useState, useEffect, useRef, useCallback } from 'react'
import { TESTIMONIALS } from '@/data/content'
import { ChevronLeft, ChevronRight, Quote, Heart } from 'lucide-react'

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const touchEndX = useRef<number | null>(null)

  const length = TESTIMONIALS.length

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % length)
  }, [length])

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + length) % length)
  }, [length])

  // Auto-advance every 6 seconds, pauses on hover
  useEffect(() => {
    if (isPaused) return

    const timer = setInterval(() => {
      goToNext()
    }, 6000)

    return () => clearInterval(timer)
  }, [isPaused, goToNext])

  // Touch Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX
  }

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return
    const diff = touchStartX.current - touchEndX.current
    const minSwipeDistance = 50

    if (diff > minSwipeDistance) {
      // Swiped left -> next
      goToNext()
    } else if (diff < -minSwipeDistance) {
      // Swiped right -> prev
      goToPrev()
    }

    touchStartX.current = null
    touchEndX.current = null
  }

  const current = TESTIMONIALS[currentIndex]

  return (
    <section
      id="depoimentos"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF6F0] relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        {/* Centered Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2">
            <div className="h-0.5 w-8 bg-blush" />
            <span className="font-script text-2xl sm:text-3xl text-terracotta font-medium">
              Depoimentos
            </span>
            <div className="h-0.5 w-8 bg-blush" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#4A3B32] font-semibold tracking-tight">
            Quem já abraçou uma Zanjinha
          </h2>
          <p className="text-base text-[#8A7368] font-sans">
            Palavras de famílias, mães e avós que receberam nossas bonecas em seus lares.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Active Card with smooth fade/slide */}
          <div
            key={current.id}
            className="bg-white rounded-[28px] p-6 sm:p-10 lg:p-12 border-2 border-[#E5D6CD] shadow-[0_12px_40px_rgba(107,79,67,0.08)] relative overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-right-4"
          >
            {/* Giant soft quote watermark */}
            <Quote
              aria-hidden="true"
              className="absolute -top-3 -right-3 w-32 h-32 sm:w-40 sm:h-40 text-blush/20 pointer-events-none rotate-12"
            />

            <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8 text-center md:text-left">
              {/* Avatar Photo */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-blush shadow-md bg-cream-dark">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    width={96}
                    height={96}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center shadow-xs">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                </div>
              </div>

              {/* Quote Content and Author */}
              <div className="flex-1 space-y-4">
                <p className="font-serif text-lg sm:text-xl lg:text-2xl text-[#4A3B32] font-normal leading-relaxed italic">
                  “{current.quote}”
                </p>

                <div className="pt-2">
                  <h3 className="font-serif text-lg font-semibold text-terracotta">
                    {current.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-[#8A7368] font-medium">
                    {current.relation} • {current.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Arrows & Controls */}
          <div className="mt-8 flex items-center justify-between">
            {/* Prev Arrow */}
            <button
              type="button"
              onClick={goToPrev}
              className="w-11 h-11 rounded-full border border-[#E5D6CD] bg-white text-[#4A3B32] hover:text-terracotta hover:border-terracotta flex items-center justify-center shadow-xs hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Indicator Dots */}
            <div
              className="flex items-center gap-2.5"
              role="tablist"
              aria-label="Indicadores de depoimentos"
            >
              {TESTIMONIALS.map((t, idx) => {
                const isActive = idx === currentIndex
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ver depoimento de ${t.name}`}
                    className={`h-3 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                      isActive ? 'w-8 bg-terracotta shadow-xs' : 'w-3 bg-[#E5D6CD] hover:bg-blush'
                    }`}
                  />
                )
              })}
            </div>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={goToNext}
              className="w-11 h-11 rounded-full border border-[#E5D6CD] bg-white text-[#4A3B32] hover:text-terracotta hover:border-terracotta flex items-center justify-center shadow-xs hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <p className="text-center text-xs text-[#8A7368] mt-4 font-sans">
            Deslize para os lados no celular ou pause passando o mouse
          </p>
        </div>
      </div>
    </section>
  )
}
