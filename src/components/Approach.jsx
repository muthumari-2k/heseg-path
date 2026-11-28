import { Lightbulb, PenLine, ClipboardCheck, TrendingUp, Trophy } from 'lucide-react'
import Section, { Heading } from './Section'

const STEPS = [
  { icon: Lightbulb, title: 'Understand', text: 'Each topic is explained step by step until the idea is clear.', color: 'bg-gold text-navy' },
  { icon: PenLine, title: 'Practice', text: 'Guided homework and exercises turn ideas into skill.', color: 'bg-sky text-white' },
  { icon: ClipboardCheck, title: 'Assess', text: 'Weekly assessments show what is strong and what is weak.', color: 'bg-white text-navy ring-1 ring-navy/10' },
  { icon: TrendingUp, title: 'Improve', text: 'Doubt sessions and revision fix the gaps we find.', color: 'bg-brick text-white' },
  { icon: Trophy, title: 'Achieve', text: 'Students reach exams prepared, calm and confident.', color: 'bg-navy text-white' },
]

export default function Approach() {
  return (
    <Section id="approach" className="overflow-hidden">
      <Heading title="Our learning approach">
        Five steps, repeated for every chapter. Each one builds on the last.
      </Heading>
      <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:flex lg:items-start lg:gap-4">
        {STEPS.map(({ icon: Icon, title, text, color }, i) => (
          <li key={title} className="lg:flex-1 lg:mt-[var(--o)]" style={{ '--o': `${(STEPS.length - 1 - i) * 36}px` }}>
            <div className={`h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-lg ${color}`}>
              <div className="flex items-center justify-between">
                <Icon size={30} />
                <span className="font-display text-3xl font-extrabold opacity-60">{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-extrabold">{title}</h3>
              <p className="mt-2 opacity-90">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
