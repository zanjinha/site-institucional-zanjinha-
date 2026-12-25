import React, { useState } from 'react'
import { MessageCircle, Instagram, Send, CheckCircle2, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface FormState {
  nome: string
  email: string
  mensagem: string
}

interface FormErrors {
  nome?: string
  email?: string
  mensagem?: string
}

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    nome: '',
    email: '',
    mensagem: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [showToast, setShowToast] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.nome.trim()) {
      newErrors.nome = 'Por favor, informe o seu nome completo.'
    } else if (formData.nome.trim().length < 3) {
      newErrors.nome = 'O nome deve ter no mínimo 3 caracteres.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Por favor, informe o seu e-mail.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Informe um endereço de e-mail válido (ex: nome@dominio.com).'
    }

    if (!formData.mensagem.trim()) {
      newErrors.mensagem = 'Por favor, escreva a sua mensagem ou pedido.'
    } else if (formData.mensagem.trim().length < 10) {
      newErrors.mensagem = 'Sua mensagem deve conter pelo menos 10 caracteres.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    // Simulate fast client-side submission with feedback
    setTimeout(() => {
      setIsSubmitting(false)
      setShowToast(true)
      setFormData({ nome: '', email: '', mensagem: '' })
      setErrors({})

      // Auto dismiss after 4s as requested in PRD
      setTimeout(() => {
        setShowToast(false)
      }, 4000)
    }, 400)
  }

  return (
    <section
      id="contato"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF6F0] relative overflow-hidden"
    >
      {/* Central Pastel Gradient Blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[700px] h-[550px] sm:h-[700px] rounded-full bg-gradient-to-tr from-blush/40 via-sage/25 to-terracotta/20 blur-3xl opacity-80"
      />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center space-y-3 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2">
            <Heart className="w-4 h-4 text-terracotta fill-terracotta/30" />
            <span className="font-script text-2xl sm:text-3xl text-terracotta font-medium">
              Fale conosco
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#4A3B32] font-semibold tracking-tight">
            Vamos criar algo com carinho?
          </h2>
          <p className="text-base sm:text-lg text-[#8A7368] font-sans max-w-xl mx-auto">
            Fale conosco para encomendar uma boneca personalizada ou saber mais sobre o ateliê. Cada
            pedido é confeccionado sob encomenda com todo amor.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="bg-white/90 backdrop-blur-md rounded-[32px] p-6 sm:p-10 border-2 border-[#E5D6CD] shadow-xl">
          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            {/* Field: Nome */}
            <div className="space-y-1.5">
              <label htmlFor="contato-nome" className="block text-sm font-semibold text-[#4A3B32]">
                Seu nome completo <span className="text-terracotta">*</span>
              </label>
              <input
                id="contato-nome"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Como podemos te chamar?"
                value={formData.nome}
                onChange={(e) => {
                  setFormData({ ...formData, nome: e.target.value })
                  if (errors.nome) setErrors({ ...errors, nome: undefined })
                }}
                className={`w-full px-4 py-3 rounded-2xl bg-[#FAF6F0]/60 border text-[#4A3B32] placeholder:text-[#8A7368]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta transition-colors text-base ${
                  errors.nome ? 'border-[#C05656] bg-red-50/40' : 'border-[#E5D6CD]'
                }`}
                aria-invalid={Boolean(errors.nome)}
                aria-describedby={errors.nome ? 'erro-nome' : undefined}
                required
              />
              {errors.nome && (
                <p id="erro-nome" className="text-xs text-[#C05656] font-medium pt-0.5">
                  {errors.nome}
                </p>
              )}
            </div>

            {/* Field: E-mail */}
            <div className="space-y-1.5">
              <label htmlFor="contato-email" className="block text-sm font-semibold text-[#4A3B32]">
                E-mail para resposta <span className="text-terracotta">*</span>
              </label>
              <input
                id="contato-email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                placeholder="exemplo@email.com"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value })
                  if (errors.email) setErrors({ ...errors, email: undefined })
                }}
                className={`w-full px-4 py-3 rounded-2xl bg-[#FAF6F0]/60 border text-[#4A3B32] placeholder:text-[#8A7368]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta transition-colors text-base ${
                  errors.email ? 'border-[#C05656] bg-red-50/40' : 'border-[#E5D6CD]'
                }`}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'erro-email' : undefined}
                required
              />
              {errors.email && (
                <p id="erro-email" className="text-xs text-[#C05656] font-medium pt-0.5">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Field: Mensagem */}
            <div className="space-y-1.5">
              <label
                htmlFor="contato-mensagem"
                className="block text-sm font-semibold text-[#4A3B32]"
              >
                Mensagem ou detalhes da encomenda <span className="text-terracotta">*</span>
              </label>
              <textarea
                id="contato-mensagem"
                name="message"
                rows={4}
                placeholder="Conte-nos para quem é a boneca, se há cores ou roupinhas preferidas..."
                value={formData.mensagem}
                onChange={(e) => {
                  setFormData({ ...formData, mensagem: e.target.value })
                  if (errors.mensagem) setErrors({ ...errors, mensagem: undefined })
                }}
                className={`w-full px-4 py-3 rounded-2xl bg-[#FAF6F0]/60 border text-[#4A3B32] placeholder:text-[#8A7368]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta transition-colors text-base resize-y ${
                  errors.mensagem ? 'border-[#C05656] bg-red-50/40' : 'border-[#E5D6CD]'
                }`}
                aria-invalid={Boolean(errors.mensagem)}
                aria-describedby={errors.mensagem ? 'erro-mensagem' : undefined}
                required
              />
              {errors.mensagem && (
                <p id="erro-mensagem" className="text-xs text-[#C05656] font-medium pt-0.5">
                  {errors.mensagem}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-terracotta hover:bg-terracotta-hover text-[#FAF6F0] font-semibold py-3.5 text-base shadow-md hover:shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Enviando com afeto...' : 'Enviar mensagem'}</span>
              </Button>
            </div>
          </form>

          {/* Direct channels below form: WhatsApp and Instagram */}
          <div className="mt-8 pt-6 border-t border-[#E5D6CD] space-y-4">
            <p className="text-center text-xs text-[#8A7368] font-medium">
              Ou se preferir um contato direto agora mesmo:
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              {/* WhatsApp outline button */}
              <a
                href="https://wa.me/5511999998888?text=Olá!%20Vim%20pelo%20site%20da%20Zanjinha%20e%20gostaria%20de%20conversar."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-full border-2 border-sage text-[#4A3B32] hover:bg-[#EDF4EB] hover:border-[#6FA08C] text-sm font-semibold transition-all hover:scale-[1.02]"
              >
                <MessageCircle className="w-4 h-4 text-[#6FA08C]" />
                <span>WhatsApp Ateliê</span>
              </a>

              {/* Instagram outline button */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-full border-2 border-blush text-[#4A3B32] hover:bg-blush/30 hover:border-terracotta text-sm font-semibold transition-all hover:scale-[1.02]"
              >
                <Instagram className="w-4 h-4 text-terracotta" />
                <span>Instagram @zanjinha</span>
              </a>
            </div>
          </div>
        </div>

        {/* Hand-stitched dashed line pattern divider above footer */}
        <div className="mt-16 sm:mt-20 pt-6 flex items-center justify-center">
          <div className="w-full flex items-center justify-center gap-4">
            <div className="flex-1 border-b-2 border-dashed border-[#E5D6CD]" />
            <div className="flex items-center gap-2 px-3 text-terracotta text-xs font-script text-xl">
              <Heart className="w-4 h-4 fill-terracotta" />
              <span>feito ponto a ponto com amor</span>
              <Heart className="w-4 h-4 fill-terracotta" />
            </div>
            <div className="flex-1 border-b-2 border-dashed border-[#E5D6CD]" />
          </div>
        </div>
      </div>

      {/* Toast Notification (4s auto-dismiss, slide-in-bottom) */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-11/12 bg-[#6FA08C] text-[#FAF6F0] px-5 py-4 rounded-2xl shadow-2xl flex items-center gap-3.5 border border-white/20 animate-in slide-in-from-bottom-5 duration-300"
        >
          <CheckCircle2 className="w-6 h-6 shrink-0 text-white" />
          <div className="text-sm">
            <p className="font-semibold">Mensagem enviada!</p>
            <p className="text-xs text-white/90">Em breve retornaremos com carinho.</p>
          </div>
        </div>
      )}
    </section>
  )
}
