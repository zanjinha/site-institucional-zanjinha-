/* Página de detalhes de uma boneca — acessada em /boneca/:slug a partir dos cards da coleção */
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, HeartHandshake, Home, MessageCircle, Ruler, Shirt } from 'lucide-react'
import { buildWhatsappLink, PRODUCTS } from '@/data/content'
import { Button } from '@/components/ui/button'
import { StitchedHeart } from '@/components/StitchedHeart'
import { ColorChoiceBlock } from '@/components/ColorChoiceBlock'

export default function DollDetailsPage() {
  const { slug } = useParams<{ slug: string }>()
  const doll = PRODUCTS.find((p) => p.id === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    const previousTitle = document.title
    if (doll) {
      document.title = `${doll.name} | Zanjinha — Bonecas de Pano`
    }
    return () => {
      document.title = previousTitle
    }
  }, [doll])

  // Boneca inexistente: mensagem amigável com caminho de volta
  if (!doll) {
    return (
      <div className="min-h-[70dvh] flex items-center justify-center px-4 py-24 bg-linho/60">
        <div className="max-w-lg text-center space-y-5">
          <StitchedHeart className="w-10 h-10 text-rosa mx-auto" aria-hidden="true" />
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-chocolate">
            Ops! Nenhuma boneca por aqui
          </h1>
          <p className="text-base text-chocolate/75 leading-relaxed">
            Não encontramos uma boneca nesse endereço — talvez ela ainda esteja sendo costurada. Que
            tal conhecer as que já estão prontinhas?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button
              asChild
              className="rounded-full bg-rosa hover:bg-rosa-dark text-white font-semibold"
            >
              <Link to="/#bonecas">Ver a coleção de bonecas</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-terracotta text-chocolate hover:bg-terracotta/10"
            >
              <Link to="/">Voltar ao início</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const otherDolls = PRODUCTS.filter((p) => p.id !== doll.id)

  return (
    <div className="bg-linho/60 min-h-dvh">
      {/* Caminho de navegação + voltar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32">
        <nav aria-label="Caminho de navegação" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-chocolate/70">
            <li>
              <Link
                to="/"
                className="inline-flex items-center gap-1 hover:text-rosa-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa rounded-sm"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                Início
              </Link>
            </li>
            <li aria-hidden="true" className="text-chocolate/40">
              /
            </li>
            <li>
              <Link
                to="/#bonecas"
                className="hover:text-rosa-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa rounded-sm"
              >
                Bonecas de Pano
              </Link>
            </li>
            <li aria-hidden="true" className="text-chocolate/40">
              /
            </li>
            <li aria-current="page" className="font-semibold text-chocolate">
              {doll.name}
            </li>
          </ol>
        </nav>

        <Link
          to="/#bonecas"
          className="inline-flex items-center gap-2 text-sm font-semibold text-rosa-dark hover:text-chocolate transition-colors mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Voltar à coleção
        </Link>

        {/* Detalhes da boneca */}
        <article className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 pb-16 sm:pb-24">
          {/* Foto grande */}
          {/* Em lg a altura é limitada à viewport (descontando o topo fixo), para a foto caber inteira em notebooks de tela baixa */}
          <div className="relative rounded-3xl overflow-hidden bg-linho-dark shadow-elevation aspect-4/5 w-full lg:sticky lg:top-28 lg:aspect-auto lg:h-[calc(100dvh-8.5rem)]">
            <img
              src={doll.image}
              alt={`Boneca artesanal ${doll.name} — ${doll.subtitle}`}
              width={1200}
              height={1500}
              sizes="(min-width: 1024px) 560px, 100vw"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center lg:object-contain"
            />
            <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-chocolate px-3 py-1.5 rounded-full border border-linho-dark">
              sob encomenda
            </span>
          </div>

          {/* Conteúdo */}
          <div className="space-y-6">
            <header className="space-y-2">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-chocolate leading-[1.15]">
                {doll.name}
              </h1>
              <p className="font-script text-2xl text-terracotta">{doll.subtitle}</p>
            </header>

            {(Array.isArray(doll.fullDescription)
              ? doll.fullDescription
              : [doll.fullDescription]
            ).map((paragraph) => (
              <p key={paragraph} className="text-base sm:text-lg text-chocolate/80 leading-relaxed">
                {paragraph}
              </p>
            ))}

            {/* Materiais */}
            <section aria-labelledby="materiais-titulo">
              <h2
                id="materiais-titulo"
                className="flex items-center gap-2 font-serif text-lg font-semibold text-chocolate mb-3"
              >
                <Shirt className="w-5 h-5 text-rosa" aria-hidden="true" />
                Materiais
              </h2>
              <ul className="space-y-2">
                {doll.materials.map((m) => (
                  <li
                    key={m}
                    className="flex items-start gap-2 text-sm sm:text-base text-chocolate/75"
                  >
                    <StitchedHeart className="w-4 h-4 text-rosa shrink-0 mt-1" aria-hidden="true" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Dimensões e cuidados */}
            <section aria-label="Dimensões e cuidados" className="space-y-3">
              <div className="flex items-start gap-2.5">
                <Ruler className="w-5 h-5 text-rosa shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm sm:text-base text-chocolate/75">
                  <strong className="text-chocolate font-semibold">Dimensões:</strong>{' '}
                  {doll.dimensions}
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <HeartHandshake className="w-5 h-5 text-rosa shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm sm:text-base text-chocolate/75">
                  <strong className="text-chocolate font-semibold">Cuidados:</strong> {doll.care}
                </p>
              </div>
              {doll.colorNote &&
                (Array.isArray(doll.colorNote) ? (
                  doll.colorNote.map((line) => (
                    <p key={line} className="font-script text-xl text-rosa-dark pl-7.5">
                      {line}
                    </p>
                  ))
                ) : (
                  <p className="font-script text-xl text-rosa-dark pl-7.5">{doll.colorNote}</p>
                ))}
            </section>

            {doll.colorChoice && <ColorChoiceBlock {...doll.colorChoice} />}

            {/* CTA WhatsApp */}
            <div className="pt-2 space-y-2">
              <Button
                type="button"
                asChild
                className="w-full sm:w-auto rounded-full bg-terracotta hover:bg-terracotta-dark text-white font-semibold py-3 px-8 shadow-md hover:shadow-lg transition-all"
              >
                <a
                  href={buildWhatsappLink(
                    `Olá! Vim pelo site da Zanjinha e gostaria de consultar a disponibilidade da ${doll.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
                  Consultar pelo WhatsApp
                </a>
              </Button>
              <p className="text-xs text-chocolate/60 font-medium sm:text-left text-center">
                Disponível sob encomenda
              </p>
            </div>
          </div>
        </article>

        {/* Outras bonecas */}
        <section aria-labelledby="outras-bonecas-titulo" className="pb-16 sm:pb-24">
          <h2
            id="outras-bonecas-titulo"
            className="font-script text-2xl sm:text-3xl text-chocolate font-medium mb-6"
          >
            conheça outras bonequinhas
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {otherDolls.map((other) => (
              <li key={other.id}>
                <Link
                  to={`/boneca/${other.id}`}
                  className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chocolate focus-visible:ring-offset-2"
                >
                  <div className="aspect-square overflow-hidden bg-linho-dark">
                    <img
                      src={other.image}
                      alt={`Boneca artesanal ${other.name}`}
                      width={400}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <p className="px-3 py-2.5 font-serif text-sm sm:text-base font-semibold text-chocolate group-hover:text-rosa-dark transition-colors">
                    {other.name}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
