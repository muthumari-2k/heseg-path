import { BRAND } from '../data/site'

// Uses src/assets/heseg-path-logo.png automatically when the file exists.
const found = import.meta.glob('../assets/heseg-path-logo.png', { eager: true, import: 'default' })
const logoSrc = Object.values(found)[0]

export default function Logo({ light = false, className = '' }) {
  if (logoSrc) {
    return <img src={logoSrc} alt="HESEG PATH logo" className={`h-12 w-auto ${className}`} />
  }
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-11 w-11 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={light ? '#F6B93B' : '#12224F'} />
        <path d="M14 50 C26 50 24 30 34 30 S42 16 50 14" fill="none" stroke={light ? '#12224F' : '#F6B93B'} strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="14" r="5" fill={light ? '#12224F' : '#F6B93B'} />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-xl font-extrabold tracking-wide ${light ? 'text-white' : 'text-navy'}`}>{BRAND.name}</span>
        <span className={`mt-1 block text-[0.62rem] font-bold tracking-[0.18em] ${light ? 'text-gold' : 'text-gold-deep'}`}>{BRAND.tagline}</span>
      </span>
    </span>
  )
}
