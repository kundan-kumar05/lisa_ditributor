import { motion } from 'framer-motion'
import { ArrowRight, BedDouble, HeartPulse, ShieldCheck, Stethoscope } from 'lucide-react'

const FLOATING_CARDS = [
  {
    title: 'Hospital Furniture',
    subtitle: 'Wards, ICU & Recovery',
    icon: BedDouble,
    position: 'top-5 -left-3 sm:-left-6 lg:-left-8',
    delay: 0.45,
  },
  {
    title: 'Patient Care Solutions',
    subtitle: 'Comfort & Ergonomics',
    icon: HeartPulse,
    position: 'bottom-20 -right-2 sm:-right-5 lg:-right-6',
    delay: 0.6,
  },
  {
    title: 'Clinical Equipment',
    subtitle: 'Examination & Utility',
    icon: Stethoscope,
    position: 'bottom-4 left-4 sm:left-8',
    delay: 0.72,
  },
]

export default function Hero({ onExploreProducts, onRequestQuote }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#F2F7F6] to-[#F8FAFC] pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#D9F3EC]/55 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#12304A]/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/20 bg-[#D9F3EC]/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0F766E] sm:text-[13px]"
            >
              <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
              <span>Trusted Healthcare Furniture Solutions</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#12304A] sm:text-[3.35rem] lg:text-[3.75rem]"
            >
              Designed for Care.
              <br />
              <span className="text-[#0D9488]">Built for Healthcare.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg"
            >
              Reliable hospital furniture and medical equipment solutions for hospitals,
              clinics, nursing homes, and healthcare professionals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={onExploreProducts}
                className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#12304A] px-6 py-3.5 text-[15px] font-semibold text-white shadow-md shadow-[#12304A]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B4263] hover:shadow-lg"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onRequestQuote('')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#0D9488]/30 bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0F766E] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D9488] hover:bg-[#ECF9F5]"
              >
                Request a Quote
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-9 flex items-center gap-3 border-t border-slate-200/80 pt-6"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D9F3EC] text-[#0F766E]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-[#475569]">
                Supporting Healthcare Facilities with Quality Equipment
              </p>
            </motion.div>
          </div>

          {/* Right Image Composition */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-2xl"
            >
              {/* Decorative backdrop card */}
              <div
                className="absolute -inset-3 rounded-[32px] bg-gradient-to-tr from-[#D9F3EC]/80 via-white to-[#12304A]/8 opacity-90 blur-[1px] sm:-inset-4"
                aria-hidden="true"
              />

              {/* Main editorial frame */}
              <div className="relative overflow-hidden rounded-[26px] border border-white/80 bg-[#EEF2F6] shadow-[0_24px_60px_-20px_rgba(18,48,74,0.25)]">
                <div className="aspect-[4/3] w-full">
                  <img
                    src="/images/hero-room.jpg"
                    alt="Modern private hospital room featuring an adjustable medical bed, bedside locker, and patient armchair"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#12304A]/35 via-[#12304A]/10 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Floating visual cards */}
              {FLOATING_CARDS.map((card) => {
                const Icon = card.icon
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: card.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`hidden sm:flex absolute ${card.position} items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 shadow-[0_14px_34px_-10px_rgba(18,48,74,0.2)] backdrop-blur-sm`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D9F3EC] text-[#0F766E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold leading-tight text-[#12304A]">
                        {card.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B]">{card.subtitle}</p>
                    </div>
                  </motion.div>
                )
              })}

              {/* Mobile-friendly pill row */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:hidden">
                {FLOATING_CARDS.map((card) => {
                  const Icon = card.icon
                  return (
                    <div
                      key={card.title}
                      className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-sm"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D9F3EC] text-[#0F766E]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#12304A]">{card.title}</p>
                        <p className="text-xs text-[#64748B]">{card.subtitle}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
