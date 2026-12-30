import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Headphones,
  LayoutGrid,
  SlidersHorizontal,
} from 'lucide-react'
import { WHY_CHOOSE_US } from '../data/catalog'

const ICON_MAP = {
  LayoutGrid,
  SlidersHorizontal,
  BadgeCheck,
  Headphones,
}

export default function WhyChooseUs() {
  return (
    <section className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ECF9F5] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              Why Choose Us
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#12304A] sm:text-4xl">
              Equipment You Can Depend On
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#475569] lg:col-span-5 lg:text-right">
            A straightforward, B2B-focused approach built around product clarity, clinical practicality, and responsive healthcare support.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || BadgeCheck
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0D9488]/35 hover:bg-white hover:shadow-[0_18px_34px_-16px_rgba(18,48,74,0.16)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#12304A] text-[#D9F3EC] transition-colors duration-300 group-hover:bg-[#0D9488] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm font-bold tracking-wider text-slate-300 transition-colors group-hover:text-[#0D9488]/70">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-6 text-[17px] font-bold leading-snug text-[#12304A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
