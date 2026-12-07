/**
 * Illustrated roadside scene: a broken-down car, the Denicksen Auto van arriving, the mechanic fixing it, and the
 * car driving off. Original flat illustration in the brand colours. Parts the story animates carry `data-*`
 * names; every moving part sits inside a static group that places it, so the SVG reads correctly without JS.
 */

const SKY_TOP = '#e6f4ec'
const CAR = '#2f4b6e'
const CAR_DARK = '#243b57'
const GLASS = '#cfe8f3'

function Wheel({ cx, name }: { cx: number; name: string }) {
  return (
    <g transform={`translate(${cx},-26)`}>
      <g data-wheel={name}>
        <circle r="26" fill="#111827" />
        <circle r="13" fill="#cbd5e1" />
        <path d="M0,-12 L0,12 M-12,0 L12,0" stroke="#64748b" strokeWidth="3" />
        <circle r="3" fill="#475569" />
      </g>
    </g>
  )
}

function Palm({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x},372) scale(${s})`} aria-hidden>
      <path d="M0,0 C4,-60 -6,-120 10,-180" stroke="#8b6b4a" strokeWidth="9" fill="none" strokeLinecap="round" />
      <g fill="#3da87d">
        <path d="M10,-180 C-30,-196 -64,-178 -80,-150 C-50,-168 -20,-170 10,-176 Z" />
        <path d="M10,-180 C46,-200 84,-184 98,-152 C66,-170 38,-172 10,-176 Z" />
        <path d="M10,-182 C-6,-214 -40,-228 -68,-222 C-36,-210 -14,-198 8,-180 Z" />
        <path d="M10,-182 C30,-214 64,-226 90,-216 C60,-206 36,-196 12,-180 Z" />
        <path d="M10,-180 C0,-150 -16,-128 -36,-116 C-12,-140 0,-158 6,-178 Z" fill="#2f8f68" />
      </g>
    </g>
  )
}

function Person({
  shirt,
  trousers,
  skin,
  cap,
  phone = false,
  armName,
  wrench = false,
}: {
  shirt: string
  trousers: string
  skin: string
  cap?: string
  phone?: boolean
  armName?: string
  wrench?: boolean
}) {
  return (
    <g>
      <rect x="-12" y="-46" width="10" height="46" rx="4" fill={trousers} />
      <rect x="2" y="-46" width="10" height="46" rx="4" fill={trousers} />
      <rect x="-16" y="-92" width="32" height="52" rx="10" fill={shirt} />
      <circle cx="0" cy="-106" r="13" fill={skin} />
      {cap && <path d="M-14,-108 Q-13,-124 0,-124 Q13,-124 14,-110 L22,-108 L-14,-106 Z" fill={cap} />}
      <rect x="-22" y="-86" width="9" height="34" rx="4.5" fill={shirt} />
      <g transform="translate(12,-84)">
        <g data-arm={armName}>
          <rect x="-4" y="-2" width="9" height="34" rx="4.5" fill={shirt} transform="rotate(-20)" />
          {phone && (
            <g transform="translate(10,26)">
              <rect x="-5" y="-11" width="11" height="19" rx="2.5" fill="#0f172a" />
              <rect x="-3.5" y="-9" width="8" height="14" rx="1.5" fill="#6fc4a3" data-phone-glow />
            </g>
          )}
          {wrench && (
            <g transform="translate(12,28) rotate(-30)">
              <rect x="-2.5" y="-2" width="5" height="26" rx="2" fill="#94a3b8" />
              <path d="M-7,-4 A7,7 0 1 1 7,-4 L3,-4 L3,2 L-3,2 L-3,-4 Z" fill="#94a3b8" />
            </g>
          )}
        </g>
      </g>
    </g>
  )
}

function Workshop() {
  // Mechanic's workshop, far to the left of the car in world coordinates (only in the mechanic version).
  return (
    <g transform="translate(-790,372)" aria-hidden>
      <rect x="0" y="-178" width="330" height="178" rx="6" fill="#e2e8f0" />
      <rect x="-10" y="-196" width="350" height="26" rx="6" fill="#086C40" />
      <text x="165" y="-177" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800" fontFamily="Plus Jakarta Sans, system-ui, sans-serif">
        EMEKA AUTO WORKS
      </text>
      <rect x="40" y="-150" width="190" height="150" rx="4" fill="#475569" />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x="40" y={-146 + i * 16} width="190" height="3" fill="#64748b" />
      ))}
      <rect x="252" y="-130" width="56" height="44" rx="4" fill={GLASS} />
      <g transform="translate(276,0)">
        <circle cy="-14" r="14" fill="#1f2937" />
        <circle cy="-36" r="14" fill="#111827" />
        <circle cy="-14" r="6" fill="#475569" />
        <circle cy="-36" r="6" fill="#334155" />
      </g>
    </g>
  )
}

export default function RoadsideScene({ variant = 'driver' }: { variant?: 'driver' | 'mechanic' }) {
  const mechanic = variant === 'mechanic'
  return (
    <svg viewBox="0 0 1200 480" preserveAspectRatio="xMidYMax slice" className="block h-full w-full" role="img" aria-label="A car broken down at the roadside is fixed by a mechanic who arrives in a Denicksen Auto van">
      <defs>
        <linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SKY_TOP} />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="rs-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#424b55" />
          <stop offset="1" stopColor="#2d343b" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="1200" height="480" fill="url(#rs-sky)" />
      <circle cx="1010" cy="96" r="46" fill="#fae6d6" />
      <circle cx="1010" cy="96" r="30" fill="#f5ccad" />
      <g data-far>
      {mechanic && (
        <g fill="#d3ede2" aria-hidden>
          <rect x="-330" y="228" width="60" height="144" rx="4" />
          <rect x="-250" y="196" width="46" height="176" rx="4" />
          <rect x="-190" y="252" width="80" height="120" rx="4" />
          <rect x="-90" y="214" width="52" height="158" rx="4" />
        </g>
      )}
      <g fill="#d3ede2" aria-hidden>
        <rect x="70" y="230" width="60" height="142" rx="4" />
        <rect x="140" y="190" width="44" height="182" rx="4" />
        <rect x="196" y="250" width="70" height="122" rx="4" />
        <rect x="560" y="210" width="54" height="162" rx="4" />
        <rect x="624" y="244" width="80" height="128" rx="4" />
        <rect x="930" y="220" width="56" height="152" rx="4" />
        <rect x="996" y="260" width="90" height="112" rx="4" />
      </g>
      <g fill="#bfe0d0" aria-hidden>
        <rect x="300" y="268" width="66" height="104" rx="4" />
        <rect x="380" y="236" width="40" height="136" rx="4" />
        <rect x="760" y="262" width="70" height="110" rx="4" />
        <rect x="1096" y="240" width="48" height="132" rx="4" />
      </g>
      </g>
      <g data-world>
        {mechanic && (
          <>
            <Palm x={-420} s={0.85} />
            <Palm x={-140} />
            <Workshop />
          </>
        )}
        <Palm x={470} s={0.9} />
        <Palm x={880} />
        <Palm x={1150} s={0.8} />
      </g>
      <rect y="360" width="1200" height="14" fill="#a7dcc5" />
      <rect y="372" width="1200" height="108" fill="url(#rs-road)" />
      <g data-world fill="#f8fafc" opacity="0.8" aria-hidden>
        {Array.from({ length: mechanic ? 21 : 13 }).map((_, i) => (
          <rect key={i} x={i * 100 + 10 - (mechanic ? 800 : 0)} y="446" width="56" height="6" rx="3" />
        ))}
      </g>

      {/* Van: parks behind the car */}
      <g transform="translate(70,410)">
        <g data-van>
          <ellipse cx="130" cy="2" rx="130" ry="7" fill="#000" opacity="0.18" />
          <path
            d="M0,-36 L0,-142 Q0,-152 10,-152 L172,-152 Q184,-152 192,-142 L230,-98 L252,-92 Q262,-89 262,-76 L262,-36 Q262,-28 254,-28 L8,-28 Q0,-28 0,-36 Z"
            fill="#086C40"
          />
          <path d="M184,-138 L218,-100 L184,-100 Z" fill={GLASS} />
          <rect x="2" y="-74" width="258" height="9" fill="#E68324" />
          <rect x="88" y="-160" width="34" height="9" rx="3" fill="#E68324" />
          <text x="18" y="-104" fill="#fff" fontSize="19" fontWeight="800" fontFamily="Plus Jakarta Sans, system-ui, sans-serif">
            Denicksen
          </text>
          <text x="18" y="-84" fill="#fae6d6" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, system-ui, sans-serif">
            Auto · Mobile mechanic
          </text>
          <rect x="250" y="-72" width="10" height="8" rx="2" fill="#fde68a" />
          <Wheel cx={58} name="van" />
          <Wheel cx={206} name="van" />
        </g>
      </g>

      {/* Car */}
      <g data-world>
      <g transform="translate(430,410)">
        <g data-car>
          <ellipse cx="155" cy="2" rx="150" ry="7" fill="#000" opacity="0.18" />
          {/* Engine bay, seen when the bonnet opens */}
          <rect x="250" y="-86" width="52" height="16" rx="3" fill="#0f172a" />
          <rect x="262" y="-84" width="18" height="10" rx="2" fill="#E68324" />
          <path
            d="M10,-30 Q0,-30 2,-46 L8,-68 Q12,-80 30,-82 L74,-86 L106,-118 Q113,-124 126,-124 L194,-124 Q207,-124 215,-116 L248,-86 L292,-80 Q306,-78 308,-62 L310,-40 Q310,-30 298,-30 Z"
            fill={CAR}
          />
          <path d="M112,-116 L86,-88 L152,-88 L152,-116 Z" fill={GLASS} />
          <path d="M160,-116 L160,-88 L236,-88 L210,-116 Z" fill={GLASS} />
          <path d="M156,-88 L156,-34" stroke={CAR_DARK} strokeWidth="2" />
          <rect x="128" y="-74" width="16" height="4" rx="2" fill={CAR_DARK} />
          <rect x="196" y="-74" width="16" height="4" rx="2" fill={CAR_DARK} />
          <ellipse cx="304" cy="-64" rx="4" ry="7" fill="#fde68a" />
          <rect x="3" y="-66" width="7" height="12" rx="2" fill="#ef4444" />
          {/* Bonnet: opens around its back edge */}
          <path data-hood d="M248,-88 L294,-81 Q302,-80 303,-74 L248,-78 Z" fill={CAR_DARK} />
          <g data-hazards>
            <g className="mk-blink">
              <rect x="0" y="-52" width="8" height="8" rx="2" fill="#f59e0b" />
              <rect x="302" y="-50" width="8" height="8" rx="2" fill="#f59e0b" />
              <circle cx="4" cy="-48" r="10" fill="#f59e0b" opacity="0.25" />
              <circle cx="306" cy="-46" r="10" fill="#f59e0b" opacity="0.25" />
            </g>
          </g>
          <g data-smoke transform="translate(276,-92)">
            <circle className="mk-smoke" r="14" fill="#94a3b8" />
            <circle className="mk-smoke [animation-delay:-0.6s]" r="11" cx="-8" fill="#a3afc0" />
            <circle className="mk-smoke [animation-delay:-1.2s]" r="16" cx="6" fill="#94a3b8" />
            <circle className="mk-smoke [animation-delay:-1.8s]" r="12" cx="-2" fill="#a3afc0" />
          </g>
          <g data-sparks transform="translate(300,-96)" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" opacity="0">
            <path d="M0,0 L10,-14 M6,4 L22,-2 M-4,-2 L-8,-16" />
          </g>
          <Wheel cx={70} name="car" />
          <Wheel cx={250} name="car" />
        </g>
      </g>

      </g>

      {/* Mechanic: walks from the van to the front of the car, facing left */}
      <g transform="translate(790,412)">
        <g data-mech>
          {mechanic && (
            <g data-alert transform="translate(6,-160)" opacity="0">
              <circle r="22" fill="#E68324" />
              <circle r="22" fill="#E68324" className="mk-ping" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
              <rect x="-7" y="-12" width="14" height="24" rx="3" fill="#fff" />
              <rect x="-4.5" y="-8.5" width="9" height="14" rx="1" fill="#E68324" />
            </g>
          )}
          <g transform="scale(-1,1)">
            <g data-mech-body>
              <Person shirt="#E68324" trousers="#1e3a5f" skin="#7a4a2a" cap="#086C40" wrench armName="mech" />
            </g>
          </g>
        </g>
      </g>

      {/* Driver */}
      <g data-world>
        <g transform="translate(900,412)">
          <g data-driver>
            <Person shirt="#64748b" trousers="#1f2937" skin="#8d5524" phone armName="driver" />
          </g>
        </g>
      </g>

      {/* Payment coins rising from the job to the wallet (mechanic version) */}
      {mechanic && (
        <g transform="translate(720,300)" aria-hidden>
          {[0, 1, 2].map((i) => (
            <g key={i} data-coin opacity="0" transform={`translate(${i * 26 - 26},0)`}>
              <circle r="15" fill="#f59e0b" />
              <circle r="11" fill="#fbbf24" />
              <text y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#92400e" fontFamily="Plus Jakarta Sans, system-ui, sans-serif">
                ₦
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}
