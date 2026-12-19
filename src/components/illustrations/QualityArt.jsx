import { motion } from 'framer-motion'
import ArtFrame from './ArtFrame'

const ticks = Array.from({ length: 24 }, (_, i) => 62 + i * 8)
const stiffeners = [120, 180, 240]

export default function QualityArt({ className }) {
  return (
    <ArtFrame className={className} title="Technical inspection and quality control illustration" glow="#38bdf8" glowAt={[200, 200]}>
      {/* Dimension line above the beam */}
      <g stroke="#93c5fd" strokeWidth="1.5" opacity="0.8">
        <line x1="60" y1="140" x2="60" y2="166" strokeDasharray="3 3" />
        <line x1="300" y1="140" x2="300" y2="166" strokeDasharray="3 3" />
        <line x1="64" y1="148" x2="296" y2="148" />
        <path d="M64 148 l8 -4 v8 Z M296 148 l-8 -4 v8 Z" fill="#93c5fd" />
      </g>
      <rect x="160" y="140" width="40" height="14" rx="3" fill="#0b1220" />
      <text x="180" y="151" textAnchor="middle" fontSize="10" fontWeight="700" fill="#bfdbfe" fontFamily="Sora, sans-serif">2400</text>

      {/* Fabricated I-beam with stiffeners */}
      <rect x="60" y="170" width="240" height="12" rx="2" fill="#94a3b8" />
      <rect x="66" y="182" width="228" height="46" fill="#475569" />
      <rect x="60" y="228" width="240" height="12" rx="2" fill="#94a3b8" />
      {stiffeners.map((x) => (
        <g key={x}>
          <rect x={x - 4} y="182" width="8" height="46" fill="#64748b" />
          <line x1={x - 5} y1="184" x2={x - 5} y2="226" stroke="#f59e0b" strokeWidth="2" strokeDasharray="2 2" />
          <line x1={x + 5} y1="184" x2={x + 5} y2="226" stroke="#f59e0b" strokeWidth="2" strokeDasharray="2 2" />
        </g>
      ))}

      {/* Weld scan sweeping along the beam */}
      <motion.g
        animate={{ x: [0, 120, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="112" y="166" width="16" height="78" rx="4" fill="#38bdf8" opacity="0.18" />
        <line x1="120" y1="166" x2="120" y2="244" stroke="#7dd3fc" strokeWidth="2" />
      </motion.g>

      {/* Vernier caliper */}
      <rect x="56" y="58" width="208" height="14" rx="3" fill="#e2e8f0" />
      {ticks.map((x, i) => (
        <line key={x} x1={x} y1="58" x2={x} y2={i % 5 === 0 ? 66 : 63} stroke="#64748b" strokeWidth="1.2" />
      ))}
      <path d="M56 72 H72 V118 L64 126 L56 118 Z" fill="#cbd5e1" />
      <motion.g
        animate={{ x: [0, 46, 46, 0] }}
        transition={{ duration: 5, repeat: Infinity, times: [0, 0.4, 0.7, 1], ease: 'easeInOut' }}
      >
        <rect x="118" y="52" width="44" height="26" rx="4" fill="#f25c05" />
        <rect x="126" y="58" width="28" height="10" rx="2" fill="#0b1220" />
        <text x="140" y="66" textAnchor="middle" fontSize="7" fontWeight="700" fill="#4ade80" fontFamily="monospace">12.0</text>
        <path d="M118 78 H134 V118 L126 126 L118 118 Z" fill="#cbd5e1" />
      </motion.g>

      {/* QC inspection tag hanging from the beam end */}
      <motion.g
        style={{ originX: '300px', originY: '176px' }}
        animate={{ rotate: [-4, 4, -4] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M300 176 Q318 150 336 106" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
        <g transform="rotate(8 344 140)">
          <path d="M318 100 H370 V178 H318 Z" fill="#f8fafc" />
          <circle cx="344" cy="108" r="4" fill="#0b1220" />
          <rect x="318" y="118" width="52" height="16" fill="#16a34a" />
          <text x="344" y="130" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff" fontFamily="Sora, sans-serif">QC</text>
          <motion.path
            d="M332 152 L340 160 L356 144"
            stroke="#16a34a" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"
            animate={{ pathLength: [0, 1, 1, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.3, 0.8, 1] }}
          />
          <rect x="326" y="166" width="36" height="4" rx="2" fill="#cbd5e1" />
        </g>
      </motion.g>
    </ArtFrame>
  )
}
