import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { NAV } from '../data/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${stuck || open ? 'bg-cream/95 shadow-sm backdrop-blur' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" onClick={close} aria-label="HESEG PATH home"><Logo /></a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="text-sm font-bold text-navy/80 transition-colors hover:text-sky">{n.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="rounded-full bg-gold px-5 py-2.5 text-sm font-extrabold text-navy transition hover:bg-gold-deep">Enquire Now</a>
          </li>
        </ul>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-navy/10 px-5 pb-6 pt-3 md:hidden">
          <ul className="flex flex-col">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={close} className="block border-b border-navy/10 py-3.5 text-lg font-bold text-navy">{n.label}</a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={close} className="mt-5 block rounded-full bg-gold py-3.5 text-center font-extrabold text-navy">Enquire Now</a>
        </div>
      )}
    </header>
  )
}
