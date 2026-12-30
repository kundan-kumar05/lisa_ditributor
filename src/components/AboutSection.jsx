import { motion } from 'framer-motion'
import { HeartHandshake, Layers, ShieldCheck } from 'lucide-react'
import { ABOUT_HIGHLIGHTS } from '../data/catalog'

const ICON_MAP = {
  ShieldCheck,
  Layers,
  HeartHandshake,
}

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div
              className="absolute -bottom-5 -left-5 h-36 w-36 rounded-3xl bg-[#D9F3EC] opacity-80 sm:h-44 sm:w-44"
              aria-hidden="true"
            />
            <div
              className="absolute -right-4 -top-4 h-24 w-24 rounded-full border-2 border-[#0D9488]/20"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-[26px] border border-slate-200/70 bg-[#EEF2F6] shadow-[0_20px_50px_-20px_rgba(18,48,74,0.2)]">
              <div className="aspect-[4/3] w-full">
                <img
                  src="/images/about-showroom.jpg"
                  alt="Clean modern healthcare furniture showroom displaying hospital beds, examination couch, and clinical trolley"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Copy Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ECF9F5] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              About Us
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#12304A] sm:text-4xl">
              Your Partner in Healthcare Infrastructure
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#334155] sm:text-[17px]">
              LISA DISTRIBUTOR provides medical and hospital furniture solutions for
              healthcare facilities. Our focus is on offering practical, reliable, and
              value-driven equipment to support hospitals, clinics, nursing homes, and
              medical professionals in creating efficient and comfortable healthcare
              environments.
            </p>

            <div className="mt-8 space-y-4">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = ICON_MAP[item.icon] || ShieldCheck
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition-colors duration-200 hover:border-[#0D9488]/30 hover:bg-[#ECF9F5]/55"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D9F3EC] text-[#0F766E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#12304A]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
