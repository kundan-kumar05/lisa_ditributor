import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Building2,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import {
  BUSINESS_INFO,
  FEATURED_PRODUCTS,
  PRODUCT_CATEGORIES,
} from '../data/catalog'

const PRODUCT_OPTIONS = [
  ...FEATURED_PRODUCTS.map((p) => p.name),
  ...PRODUCT_CATEGORIES.map((c) => `${c.name} (Category)`),
  'General / Multiple Items Enquiry',
]

const INITIAL_FORM = {
  fullName: '',
  facilityName: '',
  phone: '',
  email: '',
  product: '',
  message: '',
}

export default function ContactSection({ preselectedProduct }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)

  useEffect(() => {
    if (preselectedProduct) {
      setForm((prev) => ({
        ...prev,
        product: preselectedProduct,
      }))
      setSubmittedData(null)
    }
  }, [preselectedProduct])

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    preselectedProduct
      ? `Hello LISA DISTRIBUTOR, I would like to enquire about: ${preselectedProduct}.`
      : BUSINESS_INFO.whatsappPrefill,
  )}`

  const validate = () => {
    const nextErrors = {}

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    if (!form.facilityName.trim()) {
      nextErrors.facilityName = 'Please enter your hospital, clinic, or organization name.'
    }
    const phoneDigits = form.phone.replace(/\D/g, '')
    if (!form.phone.trim() || phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.'
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.product.trim()) {
      nextErrors.product = 'Please select a product or category of interest.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share brief details (at least 10 characters).'
    }

    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setSubmittedData({ ...form })
    setForm(INITIAL_FORM)
  }

  return (
    <section
      id="contact"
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
            Contact Us
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#12304A] sm:text-4xl">
            Request Product Information or a Quote
          </h2>
          <p className="mt-3 text-base text-[#475569] sm:text-lg">
            Reach out with your facility requirements. Replace the contact placeholders below with verified business details when publishing.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Business Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-3xl bg-[#12304A] p-7 text-white shadow-[0_20px_50px_-20px_rgba(18,48,74,0.35)] sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#D9F3EC]">
                <Building2 className="h-3.5 w-3.5" />
                <span>Business Details</span>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-white">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-1.5 text-sm text-[#D9F3EC]/85">
                {BUSINESS_INFO.tagline}
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#14B8A6]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Phone Number
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#14B8A6]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Email Address
                    </p>
                    <p className="mt-1 break-all text-sm font-medium text-white">
                      {BUSINESS_INFO.emailDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#14B8A6]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Business Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-white">
                      {BUSINESS_INFO.addressDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#14B8A6]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Working Hours
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {BUSINESS_INFO.businessHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 border-t border-white/10 pt-6">
              <p className="text-xs text-slate-300">
                Prefer instant messaging? Configure your official WhatsApp number in{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-[#D9F3EC]">
                  src/data/catalog.js
                </code>
                .
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0D9488] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14B8A6]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp Enquiry (Placeholder)</span>
              </a>
            </div>
          </motion.div>

          {/* Right Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_12px_36px_-18px_rgba(18,48,74,0.14)] sm:p-9 lg:col-span-7"
          >
            {submittedData ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center py-8 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D9F3EC] text-[#0D9488]">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-[#12304A]">
                  Demo Enquiry Validated
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#475569]">
                  Thank you, <span className="font-semibold text-[#12304A]">{submittedData.fullName}</span>. Your sample enquiry for{' '}
                  <span className="font-semibold text-[#12304A]">{submittedData.product}</span> passed client-side validation.
                </p>

                <div className="mt-6 flex max-w-md items-start gap-2.5 rounded-xl border border-[#0D9488]/25 bg-[#ECF9F5] p-4 text-left text-xs leading-relaxed text-[#0F766E]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    <strong>Frontend Demo Notice:</strong> No backend server is connected, so this message has <em>not</em> been sent or delivered to a real business inbox.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#12304A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B4263]"
                >
                  Submit Another Enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#12304A]">
                      Send an Enquiry
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B]">
                      All fields marked with <span className="text-[#0D9488]">*</span> are required.
                    </p>
                  </div>
                  <span className="hidden rounded-full bg-[#ECF9F5] px-3 py-1 text-[11px] font-semibold text-[#0F766E] sm:inline-flex">
                    Frontend Demo Form
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-[#12304A]"
                    >
                      Full Name <span className="text-[#0D9488]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="e.g., Dr. Rohan Sharma"
                      className={`mt-1.5 w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#12304A] placeholder-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 ${
                        errors.fullName
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-slate-200 focus:border-[#0D9488]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="facilityName"
                      className="block text-sm font-semibold text-[#12304A]"
                    >
                      Hospital / Clinic Name <span className="text-[#0D9488]">*</span>
                    </label>
                    <input
                      id="facilityName"
                      name="facilityName"
                      type="text"
                      value={form.facilityName}
                      onChange={handleChange}
                      placeholder="e.g., City Care Nursing Home"
                      className={`mt-1.5 w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#12304A] placeholder-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 ${
                        errors.facilityName
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-slate-200 focus:border-[#0D9488]'
                      }`}
                    />
                    {errors.facilityName && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.facilityName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-[#12304A]"
                    >
                      Phone Number <span className="text-[#0D9488]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g., +91 98XXX XXXXX"
                      className={`mt-1.5 w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#12304A] placeholder-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 ${
                        errors.phone
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-slate-200 focus:border-[#0D9488]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-[#12304A]"
                    >
                      Email Address <span className="text-[#0D9488]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="e.g., name@clinic.example"
                      className={`mt-1.5 w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#12304A] placeholder-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 ${
                        errors.email
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-slate-200 focus:border-[#0D9488]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="product"
                    className="block text-sm font-semibold text-[#12304A]"
                  >
                    Product Interested In <span className="text-[#0D9488]">*</span>
                  </label>
                  <select
                    id="product"
                    name="product"
                    value={form.product}
                    onChange={handleChange}
                    className={`mt-1.5 w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#12304A] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 ${
                      errors.product
                        ? 'border-rose-400 focus:border-rose-400'
                        : 'border-slate-200 focus:border-[#0D9488]'
                    }`}
                  >
                    <option value="">Select a product or category</option>
                    {form.product && !PRODUCT_OPTIONS.includes(form.product) && (
                      <option value={form.product}>{form.product}</option>
                    )}
                    {PRODUCT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.product && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.product}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#12304A]"
                  >
                    Message <span className="text-[#0D9488]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share approximate quantities, room type, or any specific product questions..."
                    className={`mt-1.5 w-full resize-y rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#12304A] placeholder-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 ${
                      errors.message
                        ? 'border-rose-400 focus:border-rose-400'
                        : 'border-slate-200 focus:border-[#0D9488]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#64748B]">
                    Demo only — submissions stay in your browser and are not transmitted.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#12304A] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#12304A]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0D9488]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
