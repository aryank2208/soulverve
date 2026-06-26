import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionLabel from '../components/SectionLabel'
import Footer from '../components/Footer'
import { calcSolar } from '../utils/solar'

function Slider({ label, value, display, min, max, onChange, color = '#E8A020' }) {
  const pct = ((value - min) / (max - min) * 100).toFixed(1)
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <span style={{ fontSize: 12, color: '#777', fontFamily: "'Space Mono', monospace",
                       letterSpacing: '0.06em' }}>▸ {label}</span>
        <strong style={{ fontSize: 16, color: '#111', fontFamily: "'Space Mono', monospace" }}>
          {display}
        </strong>
      </div>
      <input type="range" min={min} max={max} value={value}
             onChange={e => onChange(+e.target.value)}
             style={{
               width: '100%', height: 5, borderRadius: 3,
               background: `linear-gradient(to right,${color} 0%,${color} ${pct}%,#E8E8E8 ${pct}%,#E8E8E8 100%)`,
             }} />
    </div>
  )
}

function Card({ label, value, sub, big, dark }) {
  return (
    <div style={{
      background: dark ? '#111' : '#FAFAFA',
      border: `1px solid ${dark ? '#2A2A2A' : '#EBEBEB'}`,
      borderRadius: 14,
      padding: big ? '28px 30px' : '22px 28px',
    }}>
      <div style={{ fontSize: 10, letterSpacing: '0.1em',
                    color: dark ? '#666' : '#AAA',
                    fontFamily: "'Space Mono', monospace", marginBottom: 8 }}>▸ {label}</div>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: big ? 50 : 38,
                    color: dark ? '#fff' : '#111', lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 13, color: dark ? '#E8A020' : '#888',
                    marginTop: 7, fontFamily: "'DM Sans', sans-serif" }}>{sub}</div>
    </div>
  )
}

export default function Calculator() {
  const [bill, setBill] = useState(5000)
  const [cpw,  setCpw]  = useState(65)

  const s = calcSolar({ bill, cpw })

  return (
    <>
      <section style={{ padding: '140px 56px 100px', background: 'rgba(255,255,255,0.97)', minHeight: '100vh' }}>
        <SectionLabel>— ROI CALCULATOR</SectionLabel>
        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(48px,6vw,84px)', color: '#111', lineHeight: 1, marginBottom: 12,
        }}>
          WHAT WILL<br />SOLAR SAVE YOU?
        </h1>
        <p style={{ fontSize: 16, color: '#666', maxWidth: 480, lineHeight: 1.7,
                    marginBottom: 56, fontFamily: "'DM Sans', sans-serif" }}>
          Real numbers for Uttar Pradesh — including PM Surya Ghar Muft Bijli Yojana
          (Central) and UPNEDA (State) subsidies.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 44 }}>

          {/* ── LEFT: INPUTS ── */}
          <div>
            {/* Sliders */}
            <div style={{ background: '#FAFAFA', borderRadius: 16, padding: 36,
                          border: '1px solid #EBEBEB', marginBottom: 20 }}>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
                          color: '#BBB', marginBottom: 24, fontFamily: "'Space Mono', monospace" }}>
                YOUR INPUTS
              </p>
              <Slider label="MONTHLY ELECTRICITY BILL"
                      value={bill} display={`₹${bill.toLocaleString('en-IN')}`}
                      min={1000} max={20000} onChange={setBill} />
              <Slider label="COST PER WATT (INSTALLED)"
                      value={cpw}  display={`₹${cpw}/W`}
                      min={40} max={100} onChange={setCpw} color="#3A86FF" />
            </div>

            {/* System specs */}
            <div style={{ background: '#FAFAFA', borderRadius: 16, padding: 28,
                          border: '1px solid #EBEBEB', marginBottom: 20 }}>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
                          color: '#BBB', marginBottom: 18, fontFamily: "'Space Mono', monospace" }}>
                SYSTEM RECOMMENDATION
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                {[
                  { l: 'SYSTEM SIZE', v: `${s.kw} kW` },
                  { l: 'PANELS',      v: `${s.panels}` },
                  { l: 'ROOF AREA',   v: `~${s.area} sq.ft` },
                ].map(d => (
                  <div key={d.l} style={{ background: '#fff', border: '1px solid #E8E8E8',
                                          borderRadius: 10, padding: '14px 10px', textAlign: 'center' }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontWeight: 800,
                                  fontSize: 18, color: '#111' }}>{d.v}</div>
                    <div style={{ fontSize: 9, color: '#AAA', marginTop: 5,
                                  fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.07em' }}>
                      {d.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Subsidy box */}
            <div style={{ background: '#FFF9E8', border: '1px solid #F0D060',
                          borderRadius: 16, padding: 28 }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#B07A00',
                          letterSpacing: '0.1em', marginBottom: 18,
                          fontFamily: "'Space Mono', monospace" }}>
                GOVT. SUBSIDIES FOR {s.kwCeil} kW (UP)
              </p>
              {[
                { l: 'Central — PM Surya Ghar', v: s.sub.central },
                { l: 'State — UPNEDA',          v: s.sub.state   },
              ].map(r => (
                <div key={r.l} style={{ display: 'flex', justifyContent: 'space-between',
                                         fontSize: 14, fontFamily: "'DM Sans', sans-serif",
                                         marginBottom: 10 }}>
                  <span style={{ color: '#555' }}>{r.l}</span>
                  <strong style={{ color: '#111', fontFamily: "'Space Mono', monospace" }}>
                    ₹{r.v.toLocaleString('en-IN')}
                  </strong>
                </div>
              ))}
              <div style={{ borderTop: '1px solid #E8C830', paddingTop: 12,
                            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: 700, color: '#B07A00',
                               fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>Total Subsidy</span>
                <span style={{ fontWeight: 800, color: '#B07A00', fontSize: 18,
                               fontFamily: "'Space Mono', monospace" }}>
                  ₹{s.sub.total.toLocaleString('en-IN')}
                </span>
              </div>
              <p style={{ fontSize: 10, color: '#C8A030', marginTop: 12,
                          fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6 }}>
                * Residential rooftop only. Disbursed post-installation via DISCOM.
                Commercial &gt;10 kW: no subsidy.
              </p>
            </div>
          </div>

          {/* ── RIGHT: RESULTS ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Card label="SYSTEM COST (BEFORE SUBSIDY)"
                  value={`₹${s.systemCost.toLocaleString('en-IN')}`}
                  sub={`Net after subsidy: ₹${s.netCost.toLocaleString('en-IN')}`} />
            <Card label="MONTHLY SAVINGS"
                  value={`₹${s.monthly.toLocaleString('en-IN')}`}
                  sub={`${Math.round(s.ratio * 100)}% bill reduction via solar`}
                  big dark />
            <Card label="ANNUAL SAVINGS"
                  value={`₹${s.annual.toLocaleString('en-IN')}`}
                  sub="credited via net metering" />
            <Card label="PAYBACK PERIOD"
                  value={`${s.roi} yrs`}
                  sub="from net cost after subsidy" />
            <Card label="25-YEAR NET GAIN"
                  value={`₹${s.gain25.toLocaleString('en-IN')}`}
                  sub="after recovering full system cost"
                  big />

            <div style={{ marginTop: 8, padding: '18px 24px',
                          background: '#FAFAFA', borderRadius: 12,
                          border: '1px solid #EBEBEB', textAlign: 'center' }}>
              <p style={{ fontSize: 13, color: '#666', fontFamily: "'DM Sans', sans-serif",
                          marginBottom: 14, lineHeight: 1.6 }}>
                Ready to get a precise quote for your property?
              </p>
              <Link to="/contact" style={{
                display: 'inline-block',
                background: '#111', color: '#fff',
                padding: '12px 28px', borderRadius: 4,
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 18, letterSpacing: '0.05em',
              }}>GET FREE SITE SURVEY</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
