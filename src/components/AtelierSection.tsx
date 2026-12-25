import React from 'react'
import { Scissors, Heart } from 'lucide-react'
import { ATELIER_STEPS } from '@/data/content'
import { StitchedHeart } from './StitchedHeart'

const STEP_ICONS = {
  scissors: Scissors,
  needle: Scissors,
  heart: StitchedHeart as unknown as React.FC<{ className?: string }>,
}

export const AtelierSection: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-28">
      {/* Selo giratório "100% feito à mão" */}
      <div className="flex justify-center mb-14 sm:mb-20 reveal">
        <div className="relative w-40 h-40 sm:w-48 sm:h-48" aria-hidden="false">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full animate-girar-lento motion-reduce:animate-none"
            role="img"
            aria-label="Selo giratório: 100% feito à mão"
          >
            <defs>
              <path
                id="selo-circulo"
                d="M 100,100 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
              />
            </defs>
            <circle cx="100" cy="100" r="94" fill="#FFFDF9" stroke="#D97A8D" strokeWidth="2" />
            <circle
              cx="100"
              cy="100"
              r="86"
              fill="none"
              stroke="#D97A8D"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <text
              fill="#5B4036"
              fontSize="15"
              fontWeight="600"
              letterSpacing="3"
              fontFamily="'Nunito Sans', sans-serif"
            >
              <textPath href="#selo-circulo" startOffset="0%">
                100% FEITO À MÃO • ZANJINHA •
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <StitchedHeart className="w-10 h-10 text-rosa animate-breathe" />
          </div>
        </div>
      </div>

      {/* Título do processo */}
      <div className="text-center space-y-3 mb-10 sm:mb-14">
        <span className="font-script text-2xl sm:text-3xl text-chocolate font-medium reveal inline-block">
          do tecido ao abraço
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-chocolate font-semibold tracking-tight reveal">
          Nosso processo em 3 passos
        </h3>
      </div>

      {/* Passos */}
      <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
        {ATELIER_STEPS.map((step, index) => {
          const IconComponent = STEP_ICONS[step.icon]
          return (
            <li
              key={step.number}
              className="relative bg-white rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow reveal"
              style={{ ['--reveal-delay' as string]: `${index * 120}ms` }}
            >
              <span
                aria-hidden="true"
                className="absolute -top-4 -right-2 font-serif text-6xl text-rosa/25 font-bold select-none"
              >
                {step.number}
              </span>
              <div className="w-12 h-12 rounded-2xl bg-rosa-soft flex items-center justify-center text-rosa-dark mb-4">
                <IconComponent className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-semibold text-chocolate mb-1.5">
                {step.title}
              </h4>
              <p className="text-sm text-chocolate/70 leading-relaxed">{step.description}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
