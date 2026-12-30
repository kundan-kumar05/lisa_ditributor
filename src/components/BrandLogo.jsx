export default function BrandLogo({ variant = 'light', className = '' }) {
  const isDarkBg = variant === 'dark'

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ${
          isDarkBg
            ? 'bg-white/10 ring-1 ring-white/15'
            : 'bg-[#12304A] shadow-sm shadow-[#12304A]/20'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="5"
            y="7"
            width="22"
            height="18"
            rx="4"
            stroke="#D9F3EC"
            strokeWidth="1.8"
          />
          <path
            d="M16 11.5V20.5M11.5 16H20.5"
            stroke="#14B8A6"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#0D9488] ring-2 ring-white" />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[16px] font-extrabold tracking-[0.04em] sm:text-[17px] ${
            isDarkBg ? 'text-white' : 'text-[#12304A]'
          }`}
        >
          LISA DISTRIBUTOR
        </span>
        <span
          className={`mt-1 text-[10.5px] font-medium tracking-[0.04em] sm:text-[11px] ${
            isDarkBg ? 'text-[#D9F3EC]/80' : 'text-[#64748B]'
          }`}
        >
          Healthcare Furniture &amp; Equipment
        </span>
      </div>
    </div>
  )
}
