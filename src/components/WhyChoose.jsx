import { UserRound, Lightbulb, ClipboardCheck, NotebookPen, MessageCircleQuestion, GraduationCap, BellRing, Users } from 'lucide-react'
import Section, { Heading } from './Section'

const FEATURES = [
  { icon: UserRound, title: 'Personal Attention', text: 'Every student gets time and focus from the teacher.' },
  { icon: Lightbulb, title: 'Concept-Based Learning', text: 'We teach the reason behind each answer, not just the answer.' },
  { icon: ClipboardCheck, title: 'Weekly Assessments', text: 'A short test every week shows exactly where your child stands.' },
  { icon: NotebookPen, title: 'Homework and Assignment Guidance', text: 'Help to finish school work correctly and on time.' },
  { icon: MessageCircleQuestion, title: 'Doubt-Clearing Sessions', text: 'Questions are welcome, and we answer them until they are clear.' },
  { icon: GraduationCap, title: 'Exam Preparation and Revision', text: 'Planned revision and practice before school and board exams.' },
  { icon: BellRing, title: 'Parent Progress Updates', text: 'Parents hear how their child is doing, regularly.' },
  { icon: Users, title: 'Small Batch Learning', text: 'Never more than 4 students in a batch.' },
]

export default function WhyChoose() {
  return (
    <Section id="why" className="bg-navy">
      <Heading light title="Why choose HESEG PATH">
        Eight things we do every week to help students learn well and parents stay confident.
      </Heading>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className={`rounded-3xl bg-white/[0.07] p-6 ring-1 ring-white/10 transition duration-300 hover:bg-white/[0.12] ${i % 2 ? 'lg:translate-y-6' : ''}`}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold text-navy"><Icon size={24} /></span>
            <h3 className="mt-5 font-display text-xl font-extrabold leading-snug text-white">{title}</h3>
            <p className="mt-2 text-white/75">{text}</p>
          </li>
        ))}
      </ul>
      <div className="h-6" />
    </Section>
  )
}
