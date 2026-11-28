import { useState } from 'react'
import { MapPin, Phone, MessageCircle, Send, ExternalLink } from 'lucide-react'
import Section, { Heading } from './Section'
import { BOARDS, BRAND, CLASS_LIST, SUBJECTS, waLink } from '../data/site'

const EMPTY = { name: '', cls: '', board: '', subject: '', phone: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter the student name.'
  if (!v.cls) e.cls = 'Choose a class.'
  if (!v.board) e.board = 'Choose a board.'
  if (!v.subject) e.subject = 'Choose a subject.'
  const digits = v.phone.replace(/[\s-]/g, '')
  if (!/^(\+?91)?[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a valid 10-digit mobile number.'
  return e
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-navy">{label}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1 text-sm font-semibold text-brick">{error}</p>}
    </div>
  )
}

const input = 'w-full rounded-xl border-2 border-navy/15 bg-white px-4 py-3 text-navy transition focus:border-sky focus:outline-none'

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
    setSent(false)
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    const msg = `Hello HESEG PATH, I would like to enquire about tuition.\nStudent name: ${values.name.trim()}\nClass: ${values.cls}\nBoard: ${values.board}\nSubject: ${values.subject}\nParent contact: ${values.phone.trim()}`
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    setSent(true)
    setValues(EMPTY)
  }

  const fieldProps = (k) => ({ id: k, value: values[k], onChange: set(k), 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  return (
    <Section id="contact">
      <Heading title="Enquire about classes">
        Send an enquiry and we will reply on WhatsApp. You can also call or visit us in Baby Nagar.
      </Heading>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <ul className="space-y-4 rounded-3xl bg-navy p-7 text-white">
            <li className="flex gap-4"><MapPin className="mt-1 shrink-0 text-gold" /><span>{BRAND.address}</span></li>
            <li className="flex gap-4"><Phone className="mt-1 shrink-0 text-gold" /><span>Phone: <a className="font-bold underline-offset-4 hover:underline" href={BRAND.phoneHref}>{BRAND.phone}</a> (temporary number)</span></li>
            <li className="flex gap-4"><MessageCircle className="mt-1 shrink-0 text-gold" /><span>WhatsApp: <a className="font-bold underline-offset-4 hover:underline" href={waLink()} target="_blank" rel="noopener noreferrer">{BRAND.whatsapp}</a></span></li>
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 font-extrabold text-navy shadow-[0_6px_0_#D99A12] transition hover:translate-y-0.5 hover:shadow-[0_4px_0_#D99A12]">
            <MessageCircle size={20} /> Enquire on WhatsApp
          </a>
          {/* Map placeholder: replace this block with a Google Maps <iframe> embed when you have the exact pin. */}
          <div className="grid-paper relative grid h-56 place-items-center rounded-3xl ring-1 ring-navy/10">
            <div className="text-center">
              <MapPin size={36} className="mx-auto text-brick" />
              <p className="mt-2 font-display text-lg font-extrabold">Baby Nagar, Velachery</p>
              <a href={BRAND.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-sky hover:underline">
                Open in Google Maps <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="space-y-5 rounded-3xl bg-white p-7 ring-1 ring-navy/10">
          <Field id="name" label="Student name" error={errors.name}>
            <input type="text" autoComplete="off" className={input} {...fieldProps('name')} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="cls" label="Class" error={errors.cls}>
              <select className={input} {...fieldProps('cls')}>
                <option value="">Select class</option>
                {CLASS_LIST.map((c) => <option key={c} value={c}>{c} Standard</option>)}
              </select>
            </Field>
            <Field id="board" label="Board" error={errors.board}>
              <select className={input} {...fieldProps('board')}>
                <option value="">Select board</option>
                {BOARDS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </Field>
          </div>
          <Field id="subject" label="Subject" error={errors.subject}>
            <select className={input} {...fieldProps('subject')}>
              <option value="">Select subject</option>
              {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
              <option value="All three subjects">All three subjects</option>
            </select>
          </Field>
          <Field id="phone" label="Parent contact number" error={errors.phone}>
            <input type="tel" inputMode="numeric" autoComplete="tel" placeholder="10-digit mobile number" className={input} {...fieldProps('phone')} />
          </Field>
          <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-4 font-extrabold text-white transition hover:bg-navy-soft">
            <Send size={18} /> Send enquiry on WhatsApp
          </button>
          {sent && <p role="status" className="text-center font-semibold text-sky">WhatsApp opened with your enquiry. Press send there to finish.</p>}
        </form>
      </div>
    </Section>
  )
}
