import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react'

export default function ProductModal({ product, onClose, onRequestQuote }) {
  useEffect(() => {
    if (!product) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#12304A]/60 backdrop-blur-[3px]"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/60 bg-white shadow-[0_30px_70px_-20px_rgba(12,34,53,0.45)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#12304A] shadow-sm transition-colors hover:bg-[#ECF9F5] hover:text-[#0F766E]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Image Panel */}
              <div className="flex flex-col justify-center bg-[#EEF2F6] p-5 sm:p-8 md:col-span-6">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white shadow-sm">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <p className="mt-4 text-center text-xs text-[#64748B]">
                  Representative product image. Configurations may vary based on requirement.
                </p>
              </div>

              {/* Details Panel */}
              <div className="flex flex-col p-6 sm:p-8 md:col-span-6">
                <span className="inline-flex w-fit items-center rounded-full bg-[#D9F3EC] px-3 py-1 text-xs font-semibold text-[#0F766E]">
                  {product.categoryLabel}
                </span>

                <h3
                  id="product-modal-title"
                  className="mt-4 text-2xl font-extrabold tracking-tight text-[#12304A] sm:text-[26px]"
                >
                  {product.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-[15px]">
                  {product.fullDescription}
                </p>

                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Key Product Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {product.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#334155]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl bg-[#F8FAFC] p-3.5 ring-1 ring-slate-200/80">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Common Applications
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#12304A]">
                    {product.typicalUse}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      const name = product.name
                      onClose()
                      onRequestQuote(name)
                    }}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0F766E]"
                  >
                    <span>Request a Quote</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#334155] transition-colors hover:bg-slate-50"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
