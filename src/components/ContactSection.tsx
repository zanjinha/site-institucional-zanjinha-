import React, { useState } from 'react'
import { MessageCircle, Instagram, Facebook, Send, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import {
  buildWhatsappLink,
  WHATSAPP_DEFAULT_MESSAGE,
  WHATSAPP_DISPLAY,
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  FACEBOOK_NAME,
  FACEBOOK_URL,
} from '@/data/content'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export const ContactSection: React.FC = () => {
  const { toast } = useToast()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!name.trim()) next.name = 'Informe seu nome.'
    if (!email.trim()) next.email = 'Informe seu e-mail.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Informe um e-mail válido.'
    if (!message.trim()) next.message = 'Escreva sua mensagem.'
    return next
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    // Site 100% estático: o envio é simulado localmente (sem backend)
    setIsSubmitting(true)
    window.setTimeout(() => {
      setIsSubmitting(false)
      setName('')
      setEmail('')
      setMessage('')
      setErrors({})
      toast({
        title: 'Mensagem enviada!',
        description: 'Em breve retornaremos com carinho.',
      })
    }, 700)
  }

  return (
    <section
      id="contato"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-linho bg-trama relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-24 w-80 h-80 rounded-full bg-rosa/20 blur-3xl"
      />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center space-y-3 mb-12 sm:mb-16">
          <span className="font-script text-2xl sm:text-3xl text-rosa-dark font-medium reveal inline-block">
            Contato
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-chocolate font-semibold tracking-tight reveal">
            Vamos conversar?
          </h2>
          <p className="text-base sm:text-lg text-chocolate/75 max-w-2xl mx-auto leading-relaxed reveal">
            Ficou com vontade de conhecer melhor as criações da Zanjinha ou tem alguma dúvida? Será
            um prazer conversar com você.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Formulário */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-linho-dark space-y-5 reveal"
          >
            <div className="space-y-1.5">
              <Label htmlFor="contact-name" className="text-sm font-semibold text-chocolate">
                Nome
              </Label>
              <Input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Como podemos te chamar?"
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className="rounded-xl border-linho-dark focus-visible:ring-rosa"
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  role="alert"
                  className="text-xs text-destructive font-medium"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-email" className="text-sm font-semibold text-chocolate">
                E-mail
              </Label>
              <Input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                autoComplete="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className="rounded-xl border-linho-dark focus-visible:ring-rosa"
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="text-xs text-destructive font-medium"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-message" className="text-sm font-semibold text-chocolate">
                Mensagem
              </Label>
              <Textarea
                id="contact-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Conte para a gente o que você está procurando..."
                rows={5}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="rounded-xl border-linho-dark focus-visible:ring-rosa resize-y"
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="text-xs text-destructive font-medium"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto rounded-full bg-rosa hover:bg-rosa-dark text-white font-semibold px-8 py-3 shadow-md hover:shadow-lg transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                  Enviar mensagem
                </>
              )}
            </Button>
          </form>

          {/* Canais diretos */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-rosa-soft rounded-3xl p-6 sm:p-7 border border-rosa/40 space-y-4 reveal">
              <h3 className="font-serif text-xl font-semibold text-chocolate">Canais diretos</h3>
              <p className="text-sm text-chocolate/75 leading-relaxed">
                Prefere conversar agora? Chame no WhatsApp ou veja as novidades no Instagram —
                costumamos responder rapidinho.
              </p>

              <a
                href={buildWhatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white shadow-xs hover:shadow-md transition-all group"
              >
                <span className="w-11 h-11 rounded-xl bg-terracotta flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-chocolate group-hover:text-rosa-dark transition-colors">
                    WhatsApp {WHATSAPP_DISPLAY}
                  </span>
                  <span className="block text-xs text-chocolate/60">
                    Atendimento de seg. a sáb.
                  </span>
                </span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white shadow-xs hover:shadow-md transition-all group"
              >
                <span className="w-11 h-11 rounded-xl bg-rosa flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5 text-white" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-chocolate group-hover:text-rosa-dark transition-colors">
                    Instagram {INSTAGRAM_HANDLE}
                  </span>
                  <span className="block text-xs text-chocolate/60">
                    Novidades e bastidores do ateliê
                  </span>
                </span>
              </a>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white shadow-xs hover:shadow-md transition-all group"
              >
                <span className="w-11 h-11 rounded-xl bg-terracotta flex items-center justify-center shrink-0">
                  <Facebook className="w-5 h-5 text-white" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-chocolate group-hover:text-rosa-dark transition-colors">
                    Facebook {FACEBOOK_NAME}
                  </span>
                  <span className="block text-xs text-chocolate/60">
                    Fotos e novidades das bonecas
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white shadow-xs hover:shadow-md transition-all group"
              >
                <span className="w-11 h-11 rounded-xl bg-chocolate flex items-center justify-center shrink-0">
                  <Send className="w-5 h-5 text-linho" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-chocolate group-hover:text-rosa-dark transition-colors break-all">
                    {EMAIL}
                  </span>
                  <span className="block text-xs text-chocolate/60">
                    Para parcerias e encomendas maiores
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
