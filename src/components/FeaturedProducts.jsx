import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Eye, RotateCcw } from 'lucide-react'
import { FEATURED_PRODUCTS, PRODUCT_CATEGORIES } from '../data/catalog'

const FILTER_TABS = [
  { id: 'all', label: 'All Products' },
  ...PRODUCT_CATEGORIES.filter((cat) =>
    FEATURED_PRODUCTS.some((prod) => prod.categoryId === cat.id),
  ).map((cat) => ({ id: cat.id, label: cat.name })),
]

export default function FeaturedProducts({
  activeCategory,
  onCategoryChange,
  onViewDetails,
  onRequestQuote,
}) {
  const filteredProducts =
    activeCategory === 'all'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.categoryId === activeCategory)

  const activeCategoryObj = PRODUCT_CATEGORIES.find((c) => c.id === activeCategory)
  const hasMatches = filteredProducts.length > 0

  return (
    <section
      id="products"
      className="relative bg-[#F8FAFC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#D9F3EC] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Featured Catalog
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#12304A] sm:text-4xl">
            Featured Hospital Furniture
          </h2>
          <p className="mt-3 text-base text-[#475569] sm:text-lg">
            Browse representative models from our core medical furniture range. Select any item to inspect details or request a tailored quotation.
          </p>
        </motion.div>

        {/* Filter bar */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter products by category"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeCategory === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onCategoryChange(tab.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? 'bg-[#12304A] text-white shadow-sm shadow-[#12304A]/20'
                    : 'border border-slate-200 bg-white text-[#475569] hover:border-[#0D9488]/40 hover:bg-[#ECF9F5] hover:text-[#12304A]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Non-featured category notice */}
        {!hasMatches && activeCategoryObj && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-10 max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"
          >
            <div className="mx-auto aspect-[4/3] w-full max-w-sm overflow-hidden rounded-xl bg-[#EEF2F6]">
              <img
                src={activeCategoryObj.image}
                alt={activeCategoryObj.alt}
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="mt-5 text-xl font-bold text-[#12304A]">
              {activeCategoryObj.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              {activeCategoryObj.shortDescription} Contact us directly to receive product options available for this category.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onRequestQuote(activeCategoryObj.name)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onCategoryChange('all')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#334155] transition-colors hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Show All Featured</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* Product Grid */}
        {hasMatches && (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(18,48,74,0.04),0_8px_24px_-14px_rgba(18,48,74,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0D9488]/35 hover:shadow-[0_18px_36px_-14px_rgba(18,48,74,0.18)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF2F6]">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#12304A] shadow-sm backdrop-blur-sm">
                      {product.categoryLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[17px] font-bold leading-snug text-[#12304A]">
                      {product.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                      {product.shortDescription}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => onViewDetails(product)}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-xs font-semibold text-[#12304A] transition-colors hover:border-[#12304A]/30 hover:bg-slate-100"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View Details</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestQuote(product.name)}
                        className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#0D9488] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E]"
                      >
                        <span>Request Quote</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <p className="mt-10 text-center text-xs text-[#64748B]">
          Sample product entries shown for demonstration. Contact us for current models, specifications, and facility quotations.
        </p>
      </div>
    </section>
  )
}
