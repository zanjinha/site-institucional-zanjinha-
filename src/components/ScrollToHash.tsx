/* ScrollToHash - rola suavemente até a âncora (#bonecas etc.) quando se chega a outra rota
   (ex.: Link to="/#bonecas" vindo da página de detalhes da boneca) */
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }
    const id = hash.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'auto' })
      return
    }
    // se ainda não existe (render async), tenta mais uma vez
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto' })
    }, 80)
    return () => clearTimeout(t)
  }, [pathname, hash])

  return null
}
