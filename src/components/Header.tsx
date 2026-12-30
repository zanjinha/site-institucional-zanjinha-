import React, { useState, useEffect, useRef } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { StitchedHeart } from './StitchedHeart'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { buildWhatsappLink, WHATSAPP_DEFAULT_MESSAGE } from '@/data/content'

interface HeaderProps {
  onOrderClick?: () => void
}

const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre a Zanjinha', href: '#sobre' },
  { label: 'Bonecas de Pano', href: '#bonecas' },
  { label: 'Minha Primeira Boneca', href: '#minha-primeira-boneca' },
  { label: 'Contato', href: '#contato' },
  { label: 'Pedido', href: '#pedido' },
]

export const Header: React.FC<HeaderProps> = ({ onOrderClick }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)

      const sections = NAV_ITEMS.map((i) => i.href.replace('#', ''))
      const scrollPos = window.scrollY + 120
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Bloqueia o scroll do body com o drawer aberto e move o foco para ele
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
      closeBtnRef.current?.focus()
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  // Fecha o drawer com Escape
  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    // "Pedido" leva ao formulário de contato, como os demais itens do menu
    const targetId = href === '#pedido' ? 'contato' : href.replace('#', '')
    const targetEl = document.getElementById(targetId)
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleCtaClick = () => {
    setMobileMenuOpen(false)
    if (onOrderClick) {
      onOrderClick()
      return
    }
    // O botão de destaque leva à seção Sobre a Zanjinha
    const aboutEl = document.getElementById('sobre')
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300 py-3.5 px-4 sm:px-6 lg:px-8',
          isScrolled
            ? 'bg-linho/95 backdrop-blur-md shadow-sm border-b border-linho-dark/70 py-3'
            : 'bg-transparent',
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, '#inicio')}
            className="group flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa rounded-lg py-1 px-1.5"
            aria-label="Zanjinha - Início"
          >
            {/* Versão transparente da logo. O arquivo ainda traz o slogan "Artesanato com afeto",
                então o wrapper mostra só a região x 200–1345 e y 145–745 (bonequinha, pontilhado e nome,
                sem o slogan). O arquivo não é alterado */}
            <span className="relative block h-20 sm:h-24 aspect-[1145/600] overflow-hidden transition-transform group-hover:scale-[1.02]">
              <img
                src="https://dagtlwojkqyivnjgveda.supabase.co/storage/v1/object/public/message-attachments/0bf9e6f9-37b3-47f4-a088-69fc8489239d/nova-logo-zanjinhatransparente-eee0d.png"
                alt=""
                width={1536}
                height={1024}
                className="absolute left-0 top-0 h-auto w-[134.15%] max-w-none mix-blend-multiply"
                style={{ transform: 'translate(-13.02%, -14.16%)' }}
              />
            </span>
          </a>

          {/* Center Navigation (Desktop) */}
          <nav
            aria-label="Principal"
            className="hidden xl:flex items-center gap-1 lg:gap-2 bg-white/50 backdrop-blur-sm border border-linho-dark/60 rounded-full px-4 py-1.5 shadow-sm"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '')
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    'relative px-2.5 py-1.5 text-sm font-medium transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa',
                    isActive
                      ? 'text-rosa-dark font-semibold'
                      : 'text-chocolate hover:text-rosa-dark',
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-rosa rounded-full" />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Right CTA Button & Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              onClick={handleCtaClick}
              className="hidden md:inline-flex rounded-full bg-rosa hover:bg-rosa-dark text-white font-semibold text-sm px-6 py-2 shadow-sm hover:shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Conheça a Zanjinha
            </Button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden flex items-center justify-center w-11 h-11 rounded-full bg-white/70 border border-linho-dark text-chocolate hover:text-rosa focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa"
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer em tela cheia no celular */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-50 xl:hidden"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-chocolate/50 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer content */}
          <div className="relative w-full h-full bg-linho shadow-2xl flex flex-col overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between p-5 border-b border-linho-dark">
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl font-medium text-chocolate">Zanjinha</span>
                <StitchedHeart className="w-5 h-5 text-rosa" />
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-chocolate hover:bg-rosa-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa"
                aria-label="Fechar menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Menu móvel" className="flex-1 flex flex-col justify-center px-5 py-6">
              <ul className="space-y-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href.replace('#', '')
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={cn(
                          'flex items-center justify-between px-4 py-3.5 rounded-2xl text-lg font-medium transition-colors',
                          isActive
                            ? 'bg-rosa-soft text-rosa-dark font-semibold'
                            : 'text-chocolate hover:bg-white',
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && <span className="w-2 h-2 rounded-full bg-rosa" />}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="p-5 border-t border-linho-dark space-y-3">
              <Button
                type="button"
                onClick={handleCtaClick}
                className="w-full rounded-full bg-rosa hover:bg-rosa-dark text-white font-semibold py-3 text-base shadow-sm"
              >
                Conheça a Zanjinha
              </Button>

              <a
                href={buildWhatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-terracotta text-chocolate hover:bg-terracotta/10 text-sm font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-terracotta" />
                Conversar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
