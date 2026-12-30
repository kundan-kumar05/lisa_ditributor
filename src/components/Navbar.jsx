import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/catalog'
import BrandLogo from './BrandLogo'

export default function Navbar({ onRequestQuote }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18)

      const scrollPos = window.scrollY + 140
      let current = '#home'
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href)
        if (el && el.offsetTop <= scrollPos) {
          current = link.href
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 shadow-[0_6px_24px_-12px_rgba(18,48,74,0.12)] backdrop-blur-md'
          : 'border-b border-slate-200/50 bg-[#F8FAFC]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="rounded-lg py-1 focus-visible:outline-[#0D9488]"
          aria-label="LISA DISTRIBUTOR — Home"
        >
          <BrandLogo />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#0D9488]'
                    : 'text-[#334155] hover:bg-[#ECF9F5] hover:text-[#12304A]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#0D9488]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => onRequestQuote('')}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#0D9488]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0F766E] hover:shadow-md hover:shadow-[#0D9488]/30 active:translate-y-0"
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-[#12304A] transition-colors hover:border-[#0D9488]/40 hover:bg-[#ECF9F5] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200/80 bg-white lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#D9F3EC]/65 text-[#0F766E]'
                        : 'text-[#334155] hover:bg-slate-50 hover:text-[#12304A]'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onRequestQuote('')
                }}
                className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-[#0F766E]"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
