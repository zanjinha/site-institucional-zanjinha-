/* Layout Component - A component that wraps the main content of the app
   - Use this file to add a header, footer, or other elements that should be present on every page
   - This component is used in the App.tsx file to wrap the main content of the app */

import { Outlet } from 'react-router-dom'

import { Header } from './Header'
import { Footer } from './Footer'

export default function Layout() {
  return (
    <div className="flex flex-col min-h-dvh bg-[#FAF6F0] text-[#4A3B32]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-terracotta focus:text-[#FAF6F0] focus:px-4 focus:py-2 focus:ring-2 focus:ring-ring focus:outline-none text-sm font-semibold shadow-lg"
      >
        Pular para o conteúdo principal
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
