import { Calculator, FlaskConical, Languages } from 'lucide-react'
import Section, { Heading } from './Section'
import { BOARDS, CLASS_LIST } from '../data/site'

const SUBJECT_ICONS = [
  { name: 'Mathematics', icon: Calculator },
  { name: 'Science', icon: FlaskConical },
  { name: 'Tamil', icon: Languages },
]

const THEMES = [
  { card: 'bg-gold text-navy', chip: 'bg-navy/10' },
  { card: 'bg-sky text-white', chip: 'bg-white/20' },
  { card: 'bg-white text-navy ring-1 ring-navy/10', chip: 'bg-navy/10' },
  { card: 'bg-brick text-white', chip: 'bg-white/20' },
  { card: 'bg-navy text-white', chip: 'bg-white/15' },
]
const SPANS = ['lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3']

export default function Classes() {
  return (
    <Section id="classes" className="bg-white/60">
      <Heading title="Classes and subjects">
        Tuition for 6th to 10th standard in Tamil and English medium, as individual classes or small group batches.
      </Heading>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {CLASS_LIST.map((c, i) => (
          <article key={c} className={`group rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-2 hover:rotate-[-0.6deg] hover:shadow-xl ${THEMES[i].card} ${SPANS[i]}`}>
            <div className="flex items-end justify-between">
              <h3 className="font-display text-7xl font-extrabold leading-none">{c}</h3>
              <span className="pb-2 text-lg font-bold opacity-80">Standard</span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {BOARDS.map((b) => (
                <li key={b} className={`rounded-full px-3 py-1 text-sm font-bold ${THEMES[i].chip}`}>{b}</li>
              ))}
            </ul>
            <ul className="mt-5 space-y-2.5">
              {SUBJECT_ICONS.map(({ name, icon: Icon }) => (
                <li key={name} className="flex items-center gap-3 font-semibold">
                  <Icon size={20} className="shrink-0" /> {name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
