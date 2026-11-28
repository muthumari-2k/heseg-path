import { MapPin, Phone, MessageCircle } from 'lucide-react'
import Logo from './Logo'
import { BRAND, NAV, waLink } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-navy-deep px-5 pb-8 pt-14 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.3fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-4 font-display text-lg font-extrabold tracking-wide text-gold">{BRAND.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="font-display text-lg font-extrabold">Quick links</p>
          <ul className="mt-3 space-y-2">
            {NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className="text-white/75 transition hover:text-gold">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display text-lg font-extrabold">Contact</p>
          <ul className="mt-3 space-y-2.5 text-white/75">
            <li className="flex gap-3"><MapPin size={18} className="mt-1 shrink-0 text-gold" />{BRAND.address}</li>
            <li className="flex gap-3"><Phone size={18} className="mt-1 shrink-0 text-gold" /><a href={BRAND.phoneHref} className="hover:text-gold">{BRAND.phone}</a></li>
            <li className="flex gap-3"><MessageCircle size={18} className="mt-1 shrink-0 text-gold" /><a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{BRAND.whatsapp}</a></li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-sm text-white/60">
        © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
      </p>
    </footer>
  )
}
