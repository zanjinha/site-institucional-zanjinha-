import React, { useState, useEffect } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { StitchedHeart } from './StitchedHeart'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface HeaderProps {
  onOrderClick?: () => void
}

const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Coleção', href: '#colecao' },
  { label: 'Ateliê', href: '#atelie' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
]

export const Header: React.FC<HeaderProps> = ({ onOrderClick }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const handleScroll = () => {
      // Transition header when passing hero threshold (~80px)
      setIsScrolled(window.scrollY > 60)

      // Active section spy
      const sections = ['inicio', 'sobre', 'colecao', 'atelie', 'depoimentos', 'contato']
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

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const targetEl = document.getElementById(targetId)
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const handleCtaClick = () => {
    setMobileMenuOpen(false)
    if (onOrderClick) {
      onOrderClick()
    } else {
      const contactEl = document.getElementById('contato')
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300 py-3.5 px-4 sm:px-6 lg:px-8',
          isScrolled
            ? 'bg-[#FAF6F0]/90 backdrop-blur-md shadow-sm border-b border-[#E5D6CD]/70 py-3'
            : 'bg-transparent',
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, '#inicio')}
            className="group flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-lg py-1 px-1.5"
            aria-label="Zanjinha - Início"
          >
            <span className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#4A3B32] group-hover:text-terracotta transition-colors">
              Zanjinha
            </span>
            <div className="relative">
              <StitchedHeart className="w-5 h-5 text-terracotta group-hover:scale-110 transition-transform" />
            </div>
          </a>

          {/* Center Navigation (Desktop) */}
          <nav
            aria-label="Principal"
            className="hidden md:flex items-center gap-1.5 lg:gap-3 bg-white/40 backdrop-blur-sm border border-[#E5D6CD]/60 rounded-full px-4 py-1.5 shadow-sm"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '')
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    'relative px-3 py-1.5 text-sm font-medium transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta',
                    isActive
                      ? 'text-terracotta font-semibold'
                      : 'text-[#4A3B32] hover:text-terracotta',
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-terracotta rounded-full" />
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
              className="hidden sm:inline-flex rounded-full bg-terracotta hover:bg-terracotta-hover text-[#FAF6F0] font-semibold text-sm px-6 py-2 shadow-sm hover:shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Fazer um pedido
            </Button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-full bg-white/70 border border-[#E5D6CD] text-[#4A3B32] hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Slide-in from right */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu móvel Zanjinha"
          className="fixed inset-0 z-50 md:hidden flex justify-end"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer content */}
          <div className="relative w-full max-w-xs sm:max-w-sm bg-[#FAF6F0] h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto animate-in slide-in-from-right duration-300 border-l border-[#E5D6CD]">
            <div>
              {/* Drawer header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#E5D6CD]">
                <div className="flex items-center gap-2">
                  <span className="font-serif text-2xl font-medium text-[#4A3B32]">Zanjinha</span>
                  <StitchedHeart className="w-5 h-5 text-terracotta" />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#4A3B32] hover:bg-blush/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                  aria-label="Fechar menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tagline script */}
              <p className="font-script text-xl text-terracotta mt-4 mb-2">Artesanato que abraça</p>

              {/* Navigation Links */}
              <nav aria-label="Menu móvel" className="mt-4 flex flex-col space-y-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href.replace('#', '')
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={cn(
                        'flex items-center justify-between px-4 py-3 rounded-2xl text-lg font-medium transition-colors',
                        isActive
                          ? 'bg-blush/40 text-terracotta font-semibold'
                          : 'text-[#4A3B32] hover:bg-cream-dark/60',
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-terracotta" />}
                    </a>
                  )
                })}
              </nav>
            </div>

            {/* Bottom CTA in drawer */}
            <div className="pt-6 border-t border-[#E5D6CD] space-y-3">
              <Button
                type="button"
                onClick={handleCtaClick}
                className="w-full rounded-full bg-terracotta hover:bg-terracotta-hover text-[#FAF6F0] font-semibold py-3 text-base shadow-sm"
              >
                Fazer um pedido
              </Button>

              <a
                href="https://wa.me/5511999998888?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20as%20bonecas%20Zanjinha"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-[#A8C3A0] text-[#4A3B32] hover:bg-[#EDF4EB] text-sm font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#6FA08C]" />
                Conversar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
