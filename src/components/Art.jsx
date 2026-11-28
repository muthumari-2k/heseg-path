function Pencil({ x, y, r = 0, body, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x="-7" y="-70" width="14" height="110" rx="2" fill={body} />
      <rect x="-7" y="-70" width="14" height="12" rx="2" fill="#E8DCC0" />
      <path d="M-7 40 L7 40 L0 62 Z" fill="#F2D9A8" />
      <path d="M-2.5 54 L2.5 54 L0 62 Z" fill="#12224F" />
      <rect x="-1.5" y="-58" width="3" height="98" fill="#fff" opacity=".28" />
    </g>
  )
}

function Cap({ x, y, r = 0, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-30 10 V32 Q0 48 30 32 V10 L0 24 Z" fill="#1B3270" />
      <path d="M-52 0 L0 -22 L52 0 L0 22 Z" fill="#12224F" />
      <path d="M0 0 L40 7 V34" fill="none" stroke="#F6B93B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="40" cy="36" r="4.5" fill="#F6B93B" />
    </g>
  )
}

function Star({ x, y, s = 1, fill = '#F6B93B' }) {
  return (
    <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -10 Q2 -2 10 0 Q2 2 0 10 Q-2 2 -10 0 Q-2 -2 0 -10Z" fill={fill} />
  )
}

const Piece = ({ delay, children }) => (
  <g className="rise" style={{ animationDelay: `${delay}ms` }}>{children}</g>
)

export function HeroArt({ className = '' }) {
  return (
    <svg viewBox="0 0 480 440" className={className} role="img" aria-label="Open book with graduation caps and pencils">
      <circle cx="240" cy="235" r="150" fill="#F6B93B" opacity=".22" />
      <Piece delay={100}>
        <path d="M18 424 C110 388 150 410 236 380" fill="none" stroke="#F6B93B" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
      </Piece>
      <Piece delay={200}>
        <path d="M70 332 Q240 364 410 332 V376 Q240 408 70 376 Z" fill="#12224F" />
        <path d="M80 300 Q160 268 240 304 V362 Q160 328 80 352 Z" fill="#fff" />
        <path d="M240 304 Q320 268 400 300 V352 Q320 328 240 362 Z" fill="#FFF3D6" />
        <path d="M240 304 V362" stroke="#12224F" strokeWidth="3" />
        <g stroke="#2E6DB4" strokeWidth="4" strokeLinecap="round" opacity=".55">
          <path d="M100 318 Q150 300 214 326" /><path d="M100 334 Q150 318 214 342" />
        </g>
        <g stroke="#F6B93B" strokeWidth="4" strokeLinecap="round">
          <path d="M266 326 Q330 300 380 318" /><path d="M266 342 Q330 318 380 334" />
        </g>
      </Piece>
      <Piece delay={450}><Cap x={240} y={190} s={1.9} /></Piece>
      <Piece delay={650}><Cap x={82} y={128} r={-22} s={0.9} /></Piece>
      <Piece delay={750}><Cap x={400} y={96} r={24} s={0.75} /></Piece>
      <Piece delay={550}><Pencil x={70} y={236} r={-38} body="#F6B93B" /></Piece>
      <Piece delay={620}><Pencil x={420} y={230} r={34} body="#B8463F" s={0.9} /></Piece>
      <Piece delay={700}><Pencil x={355} y={150} r={14} body="#2E6DB4" s={0.7} /></Piece>
      <Piece delay={800}>
        <Star x={150} y={70} s={1.2} /><Star x={330} y={52} s={0.9} fill="#2E6DB4" />
        <Star x={455} y={170} s={0.8} /><Star x={30} y={170} s={0.8} fill="#B8463F" />
      </Piece>
    </svg>
  )
}

export function PathMark({ className = '' }) {
  return (
    <svg viewBox="0 0 400 140" className={className} aria-hidden="true">
      <path d="M8 124 C90 124 80 60 170 60 S250 100 310 40 S370 18 392 14" fill="none" stroke="#F6B93B" strokeWidth="8" strokeLinecap="round" strokeDasharray="1 16" />
      <circle cx="392" cy="14" r="9" fill="#F6B93B" />
    </svg>
  )
}
