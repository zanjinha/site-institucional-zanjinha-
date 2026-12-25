import React from 'react'
import { Instagram, Facebook } from 'lucide-react'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, FACEBOOK_NAME, FACEBOOK_URL } from '@/data/content'
import { StitchedHeart } from './StitchedHeart'

export const SocialMediaSection: React.FC = () => {
  return (
    <section
      id="redes"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-rosa relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-1/4 w-72 h-72 rounded-full bg-white/25 blur-3xl"
      />

      <div className="max-w-4xl mx-auto text-center relative">
        <div className="space-y-5">
          <div className="flex justify-center reveal">
            <span className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center">
              <Instagram className="w-7 h-7 text-rosa-dark" />
            </span>
          </div>

          <span className="font-script text-2xl sm:text-3xl text-chocolate font-medium reveal inline-block">
            acompanhe a Zanjinha
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl text-chocolate font-semibold tracking-tight leading-[1.15] reveal">
            Nas redes sociais, o ateliê continua aberto.
          </h2>

          <p className="text-base sm:text-lg text-chocolate/80 max-w-2xl mx-auto leading-relaxed reveal">
            Acompanhe a Zanjinha e veja cada boneca nascer: bastidores da costura, tecidos chegando,
            encomendas prontas e novidades em primeira mão.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 w-full sm:w-auto justify-center rounded-full bg-chocolate text-linho font-semibold px-7 py-3 shadow-md hover:shadow-lg hover:bg-chocolate-light transition-all hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Instagram className="w-5 h-5" aria-hidden="true" />
              {INSTAGRAM_HANDLE}
            </a>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 w-full sm:w-auto justify-center rounded-full bg-white text-chocolate font-semibold px-7 py-3 shadow-md hover:shadow-lg border border-linho-dark transition-all hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chocolate"
            >
              <Facebook className="w-5 h-5 text-rosa-dark" aria-hidden="true" />
              {FACEBOOK_NAME}
            </a>
          </div>

          <p className="inline-flex items-center gap-2 text-sm text-chocolate/70 font-medium pt-1 reveal">
            <StitchedHeart className="w-4 h-4 text-rosa" />
            Marque a Zanjinha nas fotos — adoramos ver as bonecas em novos lares.
          </p>
        </div>
      </div>
    </section>
  )
}
