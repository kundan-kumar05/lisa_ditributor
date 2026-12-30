import { Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS_INFO, NAV_LINKS, PRODUCT_CATEGORIES } from '../data/catalog'
import BrandLogo from './BrandLogo'

export default function Footer({ onSelectCategory }) {
  const currentYear = new Date().getFullYear()

  const handleAnchorClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="bg-[#0C2235] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300/90">
              Practical, reliable hospital furniture and medical equipment distribution supporting hospitals, clinics, nursing homes, and diagnostic centers.
            </p>
            <p className="mt-4 inline-flex rounded-full border border-[#D9F3EC]/20 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#D9F3EC]/90">
              Frontend Demo Website • Placeholder Contact Details
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="transition-colors hover:text-[#14B8A6]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Product Categories
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.id)}
                    className="cursor-pointer text-left transition-colors hover:text-[#14B8A6]"
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact Placeholders
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                <span className="break-all">{BUSINESS_INFO.emailDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                <span>{BUSINESS_INFO.addressDisplay}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Medical &amp; Hospital Furniture Distribution Showcase</p>
        </div>
      </div>
    </footer>
  )
}
