import { motion } from 'framer-motion'
import {
  Activity,
  BedDouble,
  Building2,
  Hospital,
  Stethoscope,
  UserCheck,
} from 'lucide-react'
import { INDUSTRIES } from '../data/catalog'

const ICON_MAP = {
  Hospital,
  Stethoscope,
  BedDouble,
  Activity,
  Building2,
  UserCheck,
}

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative bg-[#F8FAFC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#D9F3EC] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Industries We Serve
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#12304A] sm:text-4xl">
            Supporting Diverse Healthcare Environments
          </h2>
          <p className="mt-3 text-base text-[#475569] sm:text-lg">
            Purpose-built furniture solutions tailored to the functional needs of modern clinical and care facilities.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = ICON_MAP[industry.icon] || Building2
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_1px_2px_rgba(18,48,74,0.03),0_8px_22px_-16px_rgba(18,48,74,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0D9488]/35 hover:shadow-[0_18px_34px_-16px_rgba(18,48,74,0.18)]"
              >
                <div
                  className="pointer-events-none absolute right-0 top-0 h-24 w-24 -translate-y-8 translate-x-8 rounded-full bg-[#D9F3EC]/60 transition-transform duration-500 group-hover:scale-125"
                  aria-hidden="true"
                />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECF9F5] text-[#0D9488] ring-1 ring-[#0D9488]/15 transition-colors duration-300 group-hover:bg-[#12304A] group-hover:text-[#D9F3EC]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="relative mt-5 text-lg font-bold text-[#12304A]">
                  {industry.name}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-[#475569]">
                  {industry.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
