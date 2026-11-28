import { Sprout, Medal, UserRound } from 'lucide-react'
import Section, { Heading } from './Section'
import { PathMark } from './Art'

const PILLARS = [
  { icon: Sprout, title: 'Student development', text: 'We build confidence and good study habits, not just marks.' },
  { icon: Medal, title: 'Academic excellence', text: 'Clear concepts, regular practice and honest feedback.' },
  { icon: UserRound, title: 'Individual attention', text: 'Small batches so every child is seen and heard.' },
]

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <Heading title="Learning that fits one student at a time.">
            HESEG PATH is a home tuition centre in Baby Nagar, Velachery. We help students of classes 6 to 10 understand their lessons, practise well and walk into exams ready.
          </Heading>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-navy/75">
            Every child learns at a different speed. With individual tuition and batches of no more than 4, we teach to the student in front of us and keep parents informed along the way.
          </p>
          <PathMark className="mt-8 w-72 max-w-full" />
        </div>
        <div className="rounded-[2rem] bg-navy p-6 sm:p-9">
          <ul className="space-y-5">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 rounded-2xl bg-white/[0.07] p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold text-navy"><Icon size={24} /></span>
                <span>
                  <span className="block font-display text-xl font-extrabold text-white">{title}</span>
                  <span className="mt-1 block text-white/75">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
