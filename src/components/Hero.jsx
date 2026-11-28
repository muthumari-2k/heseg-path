import { BookOpen, MessageCircle } from 'lucide-react'
import { HeroArt } from './Art'
import { BRAND, waLink } from '../data/site'

const CHIPS = ['Tamil Nadu State Board', 'CBSE', 'Tamil and English medium', 'Max 4 students per batch']

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-cream pt-16">
      <div className="rays pointer-events-none absolute -right-40 -top-24 h-[760px] w-[760px] lg:-right-10" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pb-14 pt-10 lg:grid-cols-[1.05fr_.95fr] lg:pb-20 lg:pt-16">
        <div>
          <p className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-bold text-navy ring-1 ring-navy/10">
            Home tuition in Baby Nagar, Velachery
          </p>
          <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.03] tracking-tight text-navy sm:text-6xl lg:text-[4.3rem]">
            Every Great Achievement Begins With the Right Path.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/80">
            Quality home tuition for classes 6 to 10. Your child gets personal attention, clear concepts and steady progress in Mathematics, Science and Tamil.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#classes" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-extrabold text-navy shadow-[0_6px_0_#D99A12] transition hover:translate-y-0.5 hover:shadow-[0_4px_0_#D99A12]">
              <BookOpen size={20} /> Explore Classes
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy px-7 py-3.5 font-extrabold text-navy transition hover:bg-navy hover:text-white">
              <MessageCircle size={20} /> Enquire on WhatsApp
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {CHIPS.map((c) => (
              <li key={c} className="rounded-full bg-navy/[0.07] px-3.5 py-1.5 text-sm font-semibold text-navy">{c}</li>
            ))}
          </ul>
        </div>
        <HeroArt className="mx-auto w-full max-w-[520px]" />
      </div>

      <div className="relative">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="-mb-px block h-10 w-full fill-navy sm:h-20" aria-hidden="true">
          <path d="M0 80 L0 52 Q720 -34 1440 52 L1440 80 Z" />
        </svg>
        <div className="bg-navy px-5 pb-10 text-center">
          <p className="font-display text-2xl font-extrabold tracking-wide text-gold sm:text-4xl">{BRAND.tagline}</p>
          <p className="mt-2 text-white/80">Home tuition for 6th to 10th standard students</p>
        </div>
      </div>
    </section>
  )
}
