// Simple illustrations for milestones without a photograph. Colours follow the theme.
const common = { viewBox: '0 0 320 240', 'aria-hidden': true, className: 'jart' }

function Code() {
  return (
    <svg {...common}>
      <rect x="40" y="36" width="240" height="168" rx="18" className="jart__card" />
      <circle cx="64" cy="58" r="5" className="jart__dot" />
      <circle cx="82" cy="58" r="5" className="jart__dot" />
      <circle cx="100" cy="58" r="5" className="jart__dot" />
      <path d="M118 112l-32 28 32 28M202 112l32 28-32 28" className="jart__stroke" />
      <path d="M170 106l-20 68" className="jart__accent" />
    </svg>
  )
}
function Network() {
  const pts = [[160, 120], [80, 70], [240, 70], [70, 170], [250, 170], [160, 200]]
  return (
    <svg {...common}>
      {pts.slice(1).map(([x, y], i) => (
        <line key={i} x1="160" y1="120" x2={x} y2={y} className="jart__line" />
      ))}
      <line x1="80" y1="70" x2="70" y2="170" className="jart__line" />
      <line x1="240" y1="70" x2="250" y2="170" className="jart__line" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 0 ? 20 : 11} className={i === 0 ? 'jart__node-main' : 'jart__node'} />
      ))}
    </svg>
  )
}
function Layers() {
  return (
    <svg {...common}>
      <rect x="60" y="40" width="200" height="130" rx="14" className="jart__card" />
      <rect x="60" y="40" width="200" height="26" rx="14" className="jart__bar" />
      <rect x="80" y="84" width="90" height="12" rx="6" className="jart__accent-fill" />
      <rect x="80" y="108" width="140" height="10" rx="5" className="jart__soft" />
      <rect x="80" y="128" width="110" height="10" rx="5" className="jart__soft" />
      <rect x="190" y="150" width="90" height="56" rx="12" className="jart__card jart__card--front" />
      <path d="M212 170l-10 10 10 10M258 170l10 10-10 10" className="jart__stroke jart__stroke--thin" />
    </svg>
  )
}
function Sprout() {
  return (
    <svg {...common}>
      <path d="M40 206h240" className="jart__stroke jart__stroke--thin" />
      <path d="M160 206V104" className="jart__stroke" />
      <path d="M160 140c-6-40-44-54-74-44 2 36 32 56 74 44z" className="jart__leaf" />
      <path d="M160 116c8-44 46-58 78-46-2 40-36 60-78 46z" className="jart__leaf jart__leaf--accent" />
      <circle cx="244" cy="44" r="16" className="jart__sun" />
    </svg>
  )
}

const map = { code: Code, network: Network, layers: Layers, sprout: Sprout }
export default function JourneyArt({ name }) {
  const Art = map[name]
  return Art ? <Art /> : null
}
