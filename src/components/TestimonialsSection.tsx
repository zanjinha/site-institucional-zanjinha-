import React, { useState, useEffect, useRef, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { TESTIMONIALS } from '@/data/content'
import { cn } from '@/lib/utils'

export const TestimonialsSection: React.FC = () => {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const count = TESTIMONIALS.length

  const goTo = useCallback(
    (index: number) => {
      setCurrent(((index % count) + count) % count)
    },
    [count],
  )

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  // Autoplay (pausa quando o usuário interage ou prefere menos movimento)
  useEffect(() => {
    if (isPaused) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return
    const id = window.setInterval(() => {
      setCurrent((c) => (c + 1) % count)
    }, 6000)
    return () => window.clearInterval(id)
  }, [isPaused, count])

  // Swipe no celular
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 48) {
      if (dx < 0) next()
      else prev()
    }
    touchStartX.current = null
  }

  return (
    <section
      id="depoimentos"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-rosa relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/4 w-72 h-72 rounded-full bg-white/25 blur-3xl"
      />

      <div className="max-w-4xl mx-auto relative">
        {/* Cabeçalho */}
        <div className="text-center space-y-3 mb-10 sm:mb-14">
          <span className="font-script text-2xl sm:text-3xl text-chocolate font-medium reveal inline-block">
            quem recebeu, contou
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-chocolate font-semibold tracking-tight reveal">
            Depoimentos
          </h2>
        </div>

        <div
          className="relative reveal"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Slides */}
          <div className="overflow-hidden rounded-3xl" aria-live="polite">
            <div
              className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.id}
                  className="w-full shrink-0 bg-white/90 backdrop-blur-xs border border-white/60 rounded-3xl p-7 sm:p-10 text-center shadow-sm"
                >
                  <Quote className="w-8 h-8 text-rosa mx-auto mb-4 fill-rosa/20" />
                  <blockquote className="text-base sm:text-lg text-chocolate/85 leading-relaxed font-sans italic">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex flex-col items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={`Foto de ${t.name}`}
                      width={56}
                      height={56}
                      loading="lazy"
                      decoding="async"
                      className="w-14 h-14 rounded-full object-cover border-2 border-rosa/50"
                    />
                    <div>
                      <p className="font-serif text-base font-semibold text-chocolate">{t.name}</p>
                      <p className="text-xs sm:text-sm text-chocolate/60">
                        {t.relation} • {t.location}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Setas */}
          <button
            type="button"
            onClick={prev}
            aria-label="Depoimento anterior"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 sm:-translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-md flex items-center justify-center text-chocolate hover:bg-rosa-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chocolate transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Próximo depoimento"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 sm:translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-md flex items-center justify-center text-chocolate hover:bg-rosa-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chocolate transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Indicadores */}
        <div
          className="flex items-center justify-center gap-2.5 mt-8"
          role="tablist"
          aria-label="Escolher depoimento"
        >
          {TESTIMONIALS.map((t, index) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={index === current}
              aria-label={`Ir para depoimento de ${t.name}`}
              onClick={() => goTo(index)}
              className={cn(
                'h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chocolate',
                index === current
                  ? 'w-8 bg-chocolate'
                  : 'w-2.5 bg-chocolate/30 hover:bg-chocolate/50',
              )}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
