import React from 'react'
import SectionLabel from '../components/SectionLabel'
import Footer from '../components/Footer'

const BRANDS = [
  { name: 'Tata Solar',   cat: 'Panels',   note: 'India\'s most trusted' },
  { name: 'Adani Solar',  cat: 'Panels',   note: 'Listed Tier-1' },
  { name: 'Waaree',       cat: 'Panels',   note: 'Largest Indian exporter' },
  { name: 'Vikram Solar', cat: 'Panels',   note: 'IEC certified' },
  { name: 'RenewSys',     cat: 'Panels',   note: 'MNRE empanelled' },
  { name: 'Luminous',     cat: 'Inverter', note: 'Best seller in UP' },
  { name: 'Havells',      cat: 'Inverter', note: 'Grid-tie & hybrid' },
  { name: 'Growatt',      cat: 'Inverter', note: 'Smart monitoring' },
  { name: 'SMA',          cat: 'Inverter', note: 'German engineering' },
  { name: 'Fronius',      cat: 'Inverter', note: 'Premium efficiency' },
  { name: 'Solaredge',    cat: 'Inverter', note: 'Optimiser tech' },
  { name: 'Su-Kam',       cat: 'Battery',  note: 'Lithium & VRLA' },
  { name: 'Exide',        cat: 'Battery',  note: 'Best warranty' },
  { name: 'UTL Solar',    cat: 'Off-Grid', note: 'Full off-grid kits' },
  { name: 'Microtek',     cat: 'Off-Grid', note: 'Hybrid systems' },
  { name: 'Genus',        cat: 'Metering', note: 'Net meters & SMDs' },
]

const CATS = ['All', 'Panels', 'Inverter', 'Battery', 'Off-Grid', 'Metering']
const CAT_COLORS = {
  Panels:   '#E8F4E8',
  Inverter: '#E8E8F4',
  Battery:  '#F4EEE8',
  'Off-Grid': '#F4E8E8',
  Metering: '#E8F4F4',
}

export default function Brands() {
  const [filter, setFilter] = React.useState('All')

  const visible = filter === 'All' ? BRANDS : BRANDS.filter(b => b.cat === filter)

  return (
    <>
      <section style={{ padding: '140px 56px 100px', minHeight: '100vh',
                        background: 'rgba(255,255,255,0.92)' }}>
        <SectionLabel>— BRANDS WE INSTALL</SectionLabel>
        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(60px,8vw,110px)', color: '#111', lineHeight: 0.9, marginBottom: 20,
        }}>
          ANY BRAND.<br /><span style={{ color: '#E8A020' }}>YOUR CHOICE.</span>
        </h1>
        <div style={{ width: 56, height: 3, background: '#E8A020', margin: '20px 0 28px' }} />
        <p style={{ fontSize: 17, color: '#666', maxWidth: 560, lineHeight: 1.7,
                    marginBottom: 48, fontFamily: "'DM Sans', sans-serif" }}>
          We're brand-agnostic installers. You pick the manufacturer from your research
          or budget — we source, install, and commission to exacting standards.
        </p>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 40 }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              style={{
                padding: '8px 20px', borderRadius: 100, cursor: 'pointer',
                border: filter === c ? '1px solid #111' : '1px solid #DDD',
                background: filter === c ? '#111' : '#fff',
                color: filter === c ? '#fff' : '#555',
                fontSize: 12, fontWeight: 700,
                fontFamily: "'Space Mono', monospace", letterSpacing: '0.05em',
                transition: 'all 0.2s',
              }}>{c.toUpperCase()}</button>
          ))}
        </div>

        {/* Brand cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
          {visible.map(b => (
            <div key={b.name} style={{
              background: CAT_COLORS[b.cat] || '#FAFAFA',
              border: '1px solid rgba(0,0,0,0.07)',
              borderRadius: 10, padding: '20px 22px',
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 15,
                            fontWeight: 700, color: '#111', marginBottom: 6 }}>{b.name}</div>
              <div style={{ fontSize: 10, color: '#999', marginBottom: 4,
                            fontFamily: "'DM Sans', sans-serif",
                            letterSpacing: '0.06em' }}>{b.cat.toUpperCase()}</div>
              <div style={{ fontSize: 12, color: '#666',
                            fontFamily: "'DM Sans', sans-serif" }}>{b.note}</div>
            </div>
          ))}

          {/* Any other */}
          <div style={{
            background: '#111', border: '1px solid #222',
            borderRadius: 10, padding: '20px 22px',
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
          }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18,
                          color: '#E8A020', marginBottom: 6 }}>+ Any Other</div>
            <div style={{ fontSize: 12, color: '#666',
                          fontFamily: "'DM Sans', sans-serif" }}>
              Don't see your brand? We install it.
            </div>
          </div>
        </div>

        {/* Note */}
        <div style={{
          marginTop: 48, background: '#FAFAFA', border: '1px solid #EBEBEB',
          borderRadius: 12, padding: 28,
        }}>
          <p style={{ fontSize: 14, color: '#666', lineHeight: 1.75,
                      fontFamily: "'DM Sans', sans-serif" }}>
            <strong style={{ color: '#111' }}>Our recommendation:</strong> For Lucknow's climate and grid,
            we typically recommend Waaree or Tata Solar panels with a Growatt or Luminous hybrid inverter
            for residential, and Solaredge with Vikram for commercial. But the choice is always yours.
          </p>
        </div>
      </section>
      <Footer />
    </>
  )
}
