export default function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`scroll-mt-16 px-5 py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

export function Heading({ title, children, light = false, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className={`font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {children && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-white/80' : 'text-navy/75'}`}>{children}</p>
      )}
    </div>
  )
}
