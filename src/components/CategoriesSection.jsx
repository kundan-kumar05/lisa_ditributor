import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PRODUCT_CATEGORIES } from '../data/catalog'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function CategoriesSection({ onSelectCategory }) {
  return (
    <section id="categories" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ECF9F5] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              Product Range
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#12304A] sm:text-4xl">
              Explore Our Medical Furniture Range
            </h2>
            <p className="mt-3 text-base text-[#475569] sm:text-lg">
              Practical, dependable furniture solutions designed for modern healthcare environments.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0D9488] transition-colors hover:text-[#12304A]"
          >
            <span>View All Catalog Items</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PRODUCT_CATEGORIES.map((category) => (
            <motion.article
              key={category.id}
              variants={cardVariants}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] shadow-[0_1px_2px_rgba(18,48,74,0.04),0_8px_20px_-14px_rgba(18,48,74,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0D9488]/35 hover:bg-white hover:shadow-[0_16px_32px_-14px_rgba(18,48,74,0.18)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF2F6]">
                <img
                  src={category.image}
                  alt={category.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12304A]/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[17px] font-bold leading-snug text-[#12304A] transition-colors group-hover:text-[#0F766E]">
                  {category.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                  {category.shortDescription}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0D9488] transition-colors group-hover:text-[#12304A]"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
