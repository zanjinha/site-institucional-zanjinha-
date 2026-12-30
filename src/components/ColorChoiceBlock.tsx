/* Bloco "Escolha sua cor" da página de detalhes — usado só quando a boneca tem colorChoice */
import type { ColorChoice } from '@/data/content'

export function ColorChoiceBlock({ title, options, swatches, note }: ColorChoice) {
  return (
    <section aria-labelledby="escolha-cor-titulo" className="space-y-3">
      <h2 id="escolha-cor-titulo" className="font-serif text-lg font-semibold text-chocolate">
        {title}
      </h2>
      <div className="space-y-2">
        <p className="text-sm sm:text-base text-chocolate/75">{options}</p>
        {swatches && swatches.length > 0 && (
          <ul className="flex flex-wrap items-center gap-2" aria-hidden="true">
            {swatches.map((swatch) => (
              <li
                key={swatch.name}
                className="w-5 h-5 rounded-full border border-chocolate/20 shadow-sm"
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
          </ul>
        )}
      </div>
      <p className="text-sm sm:text-base text-chocolate/75">{note}</p>
    </section>
  )
}
