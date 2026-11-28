import { CalendarDays, Clock, Home, Users, MessageCircle } from 'lucide-react'
import Section, { Heading } from './Section'
import { waLink } from '../data/site'

const ITEMS = [
  { icon: CalendarDays, label: 'Days', value: '4 days per week' },
  { icon: Clock, label: 'Timing', value: '8 PM to 10 PM' },
  { icon: Home, label: 'Where', value: 'At our home tuition centre' },
  { icon: Users, label: 'Format', value: 'Individual or small batch, max 4' },
]

export default function Schedule() {
  return (
    <Section id="schedule" className="bg-white/60">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Heading title="Class schedule">
            Evening classes that fit around the school day. Batch days are shared when you enquire.
          </Heading>
          <div className="mt-8 inline-block rounded-3xl bg-gold p-6">
            <p className="font-display text-2xl font-extrabold text-navy">Contact for Fee Details</p>
            <a
              href={waLink('Hello HESEG PATH, please share the fee details for home tuition.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-bold text-white transition hover:bg-navy-soft"
            >
              <MessageCircle size={18} /> Ask on WhatsApp
            </a>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {ITEMS.map(({ icon: Icon, label, value }) => (
            <li key={label} className="rounded-3xl bg-white p-6 ring-1 ring-navy/10">
              <Icon size={28} className="text-sky" />
              <p className="mt-4 text-sm font-bold text-navy/60">{label}</p>
              <p className="font-display text-xl font-extrabold text-navy">{value}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
