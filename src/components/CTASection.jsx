import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

export default function CTASection({ onEnquireNow, onBrowseProducts }) {
  return (
    <section className="relative bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[32px] bg-[#12304A] px-6 py-16 shadow-[0_26px_60px_-20px_rgba(12,34,53,0.4)] sm:px-12 sm:py-20 lg:px-16"
        >
          {/* Subtle background product room photography */}
          <img
            src="/images/hero-room.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.14] mix-blend-luminosity"
          />
          <div
            className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#0D9488]/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#D9F3EC]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9F3EC]/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#D9F3EC] backdrop-blur-sm">
              Healthcare Equipment Enquiries
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              Looking for the Right Medical Furniture for Your Facility?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Let us help you find the right furniture and equipment solutions for your healthcare needs.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={onEnquireNow}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-7 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-[#0D9488]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14B8A6] sm:w-auto"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onBrowseProducts}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/15 sm:w-auto"
              >
                <span>Browse Products</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
