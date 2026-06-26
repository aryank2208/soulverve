// ── SKY COLOUR SYSTEM ──────────────────────────────────────────────────────
const SKY_STOPS = [
  { p: 0.00, top: '#FFF4E0', bot: '#FFCC70' },
  { p: 0.12, top: '#FFF9F0', bot: '#FFE090' },
  { p: 0.28, top: '#FFFFFF', bot: '#FFF5DC' },
  { p: 0.50, top: '#FFFFFF', bot: '#F8F8FF' },
  { p: 0.68, top: '#FFFBF0', bot: '#FFE0A0' },
  { p: 0.82, top: '#FFF0E0', bot: '#FFBB60' },
  { p: 1.00, top: '#FFE8D0', bot: '#FF7030' },
]

function hexToRgb(hex) {
  const m = hex.replace('#', '')
  return [
    parseInt(m.slice(0, 2), 16),
    parseInt(m.slice(2, 4), 16),
    parseInt(m.slice(4, 6), 16),
  ]
}

function lerpHex(c1, c2, t) {
  const [r1, g1, b1] = hexToRgb(c1)
  const [r2, g2, b2] = hexToRgb(c2)
  const r = v => Math.round(v)
  return `rgb(${r(r1+(r2-r1)*t)},${r(g1+(g2-g1)*t)},${r(b1+(b2-b1)*t)})`
}

export function getSky(p) {
  let a = SKY_STOPS[0], b = SKY_STOPS[1]
  for (let i = 0; i < SKY_STOPS.length - 1; i++) {
    if (p >= SKY_STOPS[i].p && p <= SKY_STOPS[i+1].p) {
      a = SKY_STOPS[i]; b = SKY_STOPS[i+1]; break
    }
  }
  const t = (p - a.p) / Math.max(0.001, b.p - a.p)
  return { top: lerpHex(a.top, b.top, t), bot: lerpHex(a.bot, b.bot, t) }
}

// ── UP SUBSIDY DATA ─────────────────────────────────────────────────────────
// PM Surya Ghar Muft Bijli Yojana (Central) + UPNEDA (State)
const SUBSIDY_TABLE = [
  { maxKw: 1,   central: 30000, state: 15000 },
  { maxKw: 2,   central: 60000, state: 30000 },
  { maxKw: 3,   central: 78000, state: 45000 },
  { maxKw: 10,  central: 78000, state: 45000 },
  { maxKw: 999, central: 0,     state: 0     }, // commercial >10kW
]

export function getSubsidy(kw) {
  const entry = SUBSIDY_TABLE.find(s => kw <= s.maxKw) || SUBSIDY_TABLE[SUBSIDY_TABLE.length - 1]
  return { central: entry.central, state: entry.state, total: entry.central + entry.state }
}

// ── SOLAR CALC ──────────────────────────────────────────────────────────────
export function calcSolar({ bill, cpw }) {
  const units      = bill / 8                              // ₹8/unit UP avg
  const kw         = Math.max(1, parseFloat((units / 30 / 5).toFixed(1)))
  const kwCeil     = Math.ceil(kw)
  const panels     = Math.ceil(kw / 0.35)                 // 350W panels
  const area       = panels * 10                           // ~10 sq.ft per panel
  const systemCost = Math.round(kw * 1000 * cpw)
  const sub        = getSubsidy(kwCeil)
  const netCost    = Math.max(0, systemCost - sub.total)
  const ratio      = Math.min(0.92, 0.65 + (bill / 10000) * 0.25)
  const monthly    = Math.round(bill * ratio)
  const annual     = monthly * 12
  const roi        = netCost > 0 ? (netCost / annual).toFixed(1) : '< 1'
  const gain25     = Math.max(0, annual * 25 - netCost)

  return { kw, kwCeil, panels, area, systemCost, sub, netCost, monthly, annual, roi, gain25, ratio }
}
