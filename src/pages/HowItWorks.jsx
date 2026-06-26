import React from 'react'
import SectionLabel from '../components/SectionLabel'
import Footer from '../components/Footer'

export default function HowItWorks() {
  return (
    <>
      <section style={{ padding: '140px 56px 100px', minHeight: '100vh', background: 'rgba(255,255,255,0.92)' }}>
        <SectionLabel>— THE PROCESS</SectionLabel>
        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(60px,8vw,110px)', color: '#111', lineHeight: 0.9, marginBottom: 56,
        }}>
          FROM CALL<br />TO CURRENT.
        </h1>

        {/* Main steps */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 3, marginBottom: 60 }}>
          {[
            { n: '01', icon: '📋', t: 'Site Survey',
              d: 'We visit your property, measure roof area, assess shadow-free zones with a solar pathfinder, and calculate the exact system size you need.' },
            { n: '02', icon: '🔩', t: 'Mounting',
              d: 'Galvanised aluminium rails anchored with SS fasteners. Wind load calculated per IS 875. Corrosion-proof for 25 years.' },
            { n: '03', icon: '☀️', t: 'Panel Install',
              d: 'Tier-1 panels torqued to manufacturer spec. MC4 connectors crimped, sealed. Strings wired with 4mm² DC cable.' },
            { n: '04', icon: '✅', t: 'Commission',
              d: 'Inverter programmed, isolation tested, net meter application submitted. Monitoring app live. You\'re generating.' },
          ].map(s => (
            <div key={s.n} style={{
              background: '#FAFAFA', border: '1px solid #EBEBEB',
              padding: '36px 28px', overflow: 'hidden',
            }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 80,
                            color: 'rgba(0,0,0,0.04)', lineHeight: 1, marginBottom: 12 }}>{s.n}</div>
              <div style={{ fontSize: 32, marginBottom: 14 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24,
                            color: '#111', marginBottom: 10 }}>{s.t}</div>
              <div style={{ fontSize: 14, color: '#666', lineHeight: 1.75,
                            fontFamily: "'DM Sans', sans-serif" }}>{s.d}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div style={{ background: '#111', borderRadius: 16, padding: '44px 48px', marginBottom: 60 }}>
          <p style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", color: '#666',
                      marginBottom: 36, letterSpacing: '0.08em' }}>
            INSTALLATION TIMELINE — LUCKNOW (SINGLE DAY)
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 20, left: '10%', right: '10%',
                          height: 2, background: 'linear-gradient(90deg,#E8A020,#333)', opacity: 0.6 }} />
            {[
              { n: '1', l: 'Site Survey', t: '8:00 AM',  a: false },
              { n: '2', l: 'Mounting',    t: '10:00 AM', a: false },
              { n: '3', l: 'Panels',      t: '1:00 PM',  a: false },
              { n: '4', l: 'Wiring',      t: '4:00 PM',  a: false },
              { n: '✓', l: 'System Live', t: 'Same Day', a: true  },
            ].map(s => (
              <div key={s.l} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: s.a ? '#E8A020' : '#2A2A2A',
                  border: s.a ? 'none' : '2px solid #444',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 14px', fontWeight: 800, fontSize: 14,
                  color: s.a ? '#fff' : '#666', fontFamily: "'DM Sans', sans-serif",
                }}>{s.n}</div>
                <div style={{ fontSize: 12, color: '#ccc', fontWeight: 600,
                              fontFamily: "'DM Sans', sans-serif" }}>{s.l}</div>
                <div style={{ fontSize: 10, color: '#555', marginTop: 4,
                              fontFamily: "'Space Mono', monospace" }}>{s.t}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 56, color: '#111',
                     lineHeight: 1, marginBottom: 36 }}>COMMON QUESTIONS</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {[
            { q: 'Do I need net metering?',
              a: 'Yes, for grid-tied systems. We handle the DISCOM application for you — it usually takes 2–4 weeks.' },
            { q: 'What roof types work?',
              a: 'RCC flat, clay tile, metal sheet, PUF panel. We assess structural load and advise the right mounting.' },
            { q: 'Is there a warranty?',
              a: '25-year panel performance warranty, 5-year inverter warranty, 2-year installation workmanship warranty.' },
            { q: 'How long until I see savings?',
              a: 'From month 1 — your DISCOM bill drops immediately once net metering is active.' },
          ].map(f => (
            <div key={f.q} style={{ background: '#FAFAFA', border: '1px solid #EBEBEB',
                                     borderRadius: 12, padding: 28 }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20,
                            color: '#111', marginBottom: 10 }}>{f.q}</div>
              <div style={{ fontSize: 14, color: '#666', lineHeight: 1.75,
                            fontFamily: "'DM Sans', sans-serif" }}>{f.a}</div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  )
}
