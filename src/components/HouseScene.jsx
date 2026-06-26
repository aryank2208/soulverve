import React from 'react'

// Right roof slope:  apex (350,105)  →  eave (540,238)
// We place panels in a 2-row × 3-col grid ON the slope surface.
// All positions computed relative to the slope, then rotated.
//
// Slope vector: dx=190, dy=133  →  length≈232px, angle≈35°
// Panel footprint on slope: ~50px along-slope × 28px cross-slope
// 3 columns spaced ~55px, 2 rows stacked ~32px apart.

const SLOPE_ANGLE = Math.atan2(238 - 105, 540 - 350) * (180 / Math.PI) // ≈ 35°

// 6 panel (cx,cy) positions placed evenly along the right slope
// Computed by walking from apex down the slope in a 2×3 grid.
// Row 0 = closer to ridge, Row 1 = closer to eave
const PANELS = [
  // col 0            col 1             col 2
  { cx: 392, cy: 128 }, { cx: 432, cy: 154 }, { cx: 472, cy: 180 }, // row 0 (upper)
  { cx: 400, cy: 148 }, { cx: 440, cy: 174 }, { cx: 480, cy: 200 }, // row 1 (lower)
]

function Panel({ cx, cy, opacity }) {
  return (
    <g transform={`translate(${cx},${cy}) rotate(${SLOPE_ANGLE})`} opacity={opacity}>
      {/* Panel body */}
      <rect x={-22} y={-13} width={44} height={26}
            fill="url(#panG)" stroke="#3A6ABF" strokeWidth={1} rx={2} />
      {/* Grid lines — 3 cols */}
      <line x1={-7}  y1={-13} x2={-7}  y2={13} stroke="#2A5090" strokeWidth={0.8} opacity={0.7} />
      <line x1={7}   y1={-13} x2={7}   y2={13} stroke="#2A5090" strokeWidth={0.8} opacity={0.7} />
      {/* Grid lines — 2 rows */}
      <line x1={-22} y1={0}   x2={22}  y2={0}  stroke="#2A5090" strokeWidth={0.8} opacity={0.7} />
      {/* Glare */}
      <rect x={-20} y={-11} width={10} height={5} fill="white" opacity={0.13} rx={1} />
    </g>
  )
}

export default function HouseScene({ solar }) {
  // solar: 0 → 1  (from scroll progress)

  // Phase 1  (0 → 0.25): house fades in
  const houseOpacity = Math.min(1, solar * 4)

  // Phase 2  (0.25 → 1.0): panels appear one by one
  // panelProgress goes 0→1 across the remaining 75% of the animation
  const panelProgress = Math.max(0, (solar - 0.25) / 0.75)

  // Each panel gets 1/6 of the panelProgress window
  const panelOpacity = (i) => Math.min(1, Math.max(0, (panelProgress - i * (1 / 6)) * 8))
  const numVisible = Math.ceil(panelProgress * 6)

  const glowOpacity   = panelProgress * 0.65
  const energyOpacity = Math.min(1, Math.max(0, (panelProgress - 0.6) * 3))
  const badgeOpacity  = Math.min(1, Math.max(0, (panelProgress - 0.85) * 7))

  return (
    <svg viewBox="0 0 700 450" width="100%"
         style={{ display: 'block', maxWidth: 700, margin: '0 auto' }}>
      <defs>
        <radialGradient id="sunG" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#FFD060" stopOpacity={glowOpacity} />
          <stop offset="100%" stopColor="#FF8C00" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="roofG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#3A3A3A" />
          <stop offset="100%" stopColor="#1A1A1A" />
        </linearGradient>
        <linearGradient id="wallG" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#F5F0EC" />
          <stop offset="100%" stopColor="#E8E0D5" />
        </linearGradient>
        <linearGradient id="panG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#1A3A6B" />
          <stop offset="100%" stopColor="#091428" />
        </linearGradient>
        <linearGradient id="groundG" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#D8CEBC" />
          <stop offset="100%" stopColor="#C2B49C" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Sun glow halo behind house */}
      <ellipse cx={350} cy={90} rx={210} ry={140}
               fill="url(#sunG)" opacity={houseOpacity} />

      {/* Ground */}
      <rect x={0} y={395} width={700} height={55} fill="url(#groundG)" opacity={houseOpacity} />
      <rect x={0} y={399} width={700} height={4}  fill="rgba(0,0,0,0.06)" opacity={houseOpacity} />

      {/* ── HOUSE BODY ── */}
      <rect x={185} y={238} width={330} height={162}
            fill="url(#wallG)" opacity={houseOpacity} rx={2} />

      {/* Door */}
      <rect x={312} y={298} width={66} height={102}
            fill="#C8A87A" opacity={houseOpacity} rx={3} />
      <rect x={312} y={298} width={66} height={102}
            fill="none" stroke="#A88A60" strokeWidth={2} opacity={houseOpacity} rx={3} />
      {/* Door panels detail */}
      <rect x={318} y={305} width={25} height={38}
            fill="none" stroke="#A88A60" strokeWidth={1} opacity={houseOpacity} rx={1} />
      <rect x={349} y={305} width={23} height={38}
            fill="none" stroke="#A88A60" strokeWidth={1} opacity={houseOpacity} rx={1} />
      <circle cx={365} cy={352} r={5} fill="#7A5A30" opacity={houseOpacity} />

      {/* Left window */}
      <rect x={213} y={270} width={74} height={62}
            fill="#D0EAFF" opacity={houseOpacity} rx={4} />
      <line x1={250} y1={270} x2={250} y2={332}
            stroke="#A0C8E8" strokeWidth={1.5} opacity={houseOpacity} />
      <line x1={213} y1={301} x2={287} y2={301}
            stroke="#A0C8E8" strokeWidth={1.5} opacity={houseOpacity} />
      {/* Window sill */}
      <rect x={209} y={330} width={82} height={5}
            fill="#CCC0AA" opacity={houseOpacity} rx={2} />

      {/* Right window */}
      <rect x={413} y={270} width={74} height={62}
            fill="#D0EAFF" opacity={houseOpacity} rx={4} />
      <line x1={450} y1={270} x2={450} y2={332}
            stroke="#A0C8E8" strokeWidth={1.5} opacity={houseOpacity} />
      <line x1={413} y1={301} x2={487} y2={301}
            stroke="#A0C8E8" strokeWidth={1.5} opacity={houseOpacity} />
      <rect x={409} y={330} width={82} height={5}
            fill="#CCC0AA" opacity={houseOpacity} rx={2} />

      {/* ── ROOF ── */}
      {/* Left slope */}
      <polygon points="160,242 350,105 350,105"
               fill="url(#roofG)" opacity={houseOpacity} />
      {/* Full roof */}
      <polygon points="160,242 350,105 540,242"
               fill="url(#roofG)" opacity={houseOpacity} />
      <polygon points="160,242 350,105 540,242"
               fill="none" stroke="#111" strokeWidth={2} opacity={houseOpacity} />
      {/* Fascia board */}
      <line x1={155} y1={242} x2={545} y2={242}
            stroke="#222" strokeWidth={3} opacity={houseOpacity} />
      {/* Ridge cap */}
      <rect x={341} y={101} width={18} height={9}
            fill="#555" opacity={houseOpacity} rx={2} />

      {/* ── SOLAR PANELS (6 total, appear one by one) ── */}
      {PANELS.map((p, i) => (
        <Panel key={i} cx={p.cx} cy={p.cy} opacity={panelOpacity(i)} />
      ))}

      {/* ── ENERGY FLOW LINES ── */}
      {energyOpacity > 0 && (
        <g opacity={energyOpacity}>
          {/* Wire from panels down to inverter on wall */}
          <path d="M 470 210 Q 510 280 500 340 Q 495 365 480 380"
                stroke="#FFD060" strokeWidth={2} fill="none" strokeDasharray="6 4">
            <animate attributeName="stroke-dashoffset"
                     values="0;-20" dur="1.2s" repeatCount="indefinite" />
          </path>
          {/* Inverter box on wall */}
          <rect x={460} y={278} width={44} height={30}
                fill="#222" stroke="#FFD060" strokeWidth={1.2} rx={4}
                opacity={energyOpacity} />
          <text x={482} y={297} textAnchor="middle"
                fill="#FFD060" fontSize={8} fontFamily="monospace" fontWeight="700">INV</text>

          {/* From inverter into house */}
          <path d="M 482 308 Q 482 350 460 370 Q 420 395 370 395"
                stroke="#FFD060" strokeWidth={2} fill="none" strokeDasharray="6 4"
                opacity={0.7}>
            <animate attributeName="stroke-dashoffset"
                     values="0;-20" dur="1.6s" repeatCount="indefinite" />
          </path>
          {/* Power dot */}
          <circle cx={370} cy={395} r={6} fill="#FFD060" opacity={0.9}>
            <animate attributeName="r" values="4;9;4" dur="2s" repeatCount="indefinite" />
          </circle>
          <text x={370} y={392} textAnchor="middle"
                fill="#111" fontSize={7} fontFamily="monospace"
                fontWeight="700" dy={-12} opacity={0.75}>POWER</text>
        </g>
      )}

      {/* ── SAVINGS BADGE ── */}
      {badgeOpacity > 0 && (
        <g opacity={badgeOpacity} filter="url(#glow)">
          <rect x={10} y={238} width={152} height={80}
                rx={12} fill="#111" stroke="#E8A020" strokeWidth={1.5} />
          <text x={86} y={260} textAnchor="middle"
                fill="#E8A020" fontSize={10} fontFamily="monospace"
                fontWeight="700" letterSpacing={1}>SAVING NOW</text>
          <text x={86} y={288} textAnchor="middle"
                fill="white" fontSize={24} fontFamily="monospace"
                fontWeight="700">₹0 bill</text>
          <text x={86} y={308} textAnchor="middle"
                fill="#888" fontSize={9} fontFamily="sans-serif">net metered ⚡</text>
        </g>
      )}

      {/* ── PROGRESS LABEL ── */}
      {panelProgress > 0.01 && panelProgress < 0.99 && (
        <g opacity={Math.min(1, panelProgress * 5)}>
          <rect x={270} y={420} width={160} height={22} rx={11}
                fill="rgba(0,0,0,0.06)" />
          <text x={350} y={435} textAnchor="middle"
                fill="#555" fontSize={10} fontFamily="monospace">
            {`PANEL ${Math.min(6, numVisible)} / 6 INSTALLED`}
          </text>
        </g>
      )}
    </svg>
  )
}
