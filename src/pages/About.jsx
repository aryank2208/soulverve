import React from 'react'
import SectionLabel from '../components/SectionLabel'
import Footer from '../components/Footer'

export default function About() {
  return (
    <>
      <section style={{ padding: '140px 56px 100px', minHeight: '100vh', background: 'rgba(255,255,255,0.92)' }}>
        <SectionLabel>— WHO WE ARE</SectionLabel>
        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(60px,9vw,120px)', color: '#111', lineHeight: 0.9, marginBottom: 40,
        }}>
          WE ARE<br /><span style={{ color: '#E8A020' }}>NEW.</span><br />
          BUT WE<br />ARE <span style={{ color: '#E8A020' }}>BEYOND.</span>
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, marginBottom: 80 }}>
          <p style={{ fontSize: 18, color: '#555', lineHeight: 1.8,
                      fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
            SoulVerve launched to challenge the sluggish, overpriced solar market in Uttar Pradesh.
            We bring engineering-grade precision, startup-level speed, and obsession with getting
            you to energy independence — faster than anyone else in Lucknow.
          </p>
          <p style={{ fontSize: 18, color: '#555', lineHeight: 1.8,
                      fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
            Every system we install is sized, wired, and commissioned to industrial standards.
            No shortcuts. No upsells. Just clean, bankable solar that performs for 25 years.
          </p>
        </div>

        {/* Values grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {[
            { icon: '⚡', title: 'Speed',     body: '1-day installs in Lucknow. 2-day outstation. We\'ve set a 6-hour record.' },
            { icon: '🔬', title: 'Precision', body: 'Every system engineered per IS/IEC standards. Zero compromise.' },
            { icon: '🤝', title: 'Honesty',   body: 'We tell you what size you actually need — never oversize to inflate revenue.' },
            { icon: '🏭', title: 'Tier-1',    body: 'Only Tier-1 certified modules and industrial inverters in every install.' },
            { icon: '📋', title: 'Compliance',body: 'Full MNRE/UPNEDA compliance. Net metering handled from day one.' },
            { icon: '🌱', title: 'Mission',   body: 'Every panel we install = 1 ton of CO₂ avoided per year. That\'s our scoreboard.' },
          ].map(v => (
            <div key={v.title} style={{
              background: '#FAFAFA', border: '1px solid #EBEBEB',
              borderRadius: 12, padding: 32,
            }}>
              <div style={{ fontSize: 32, marginBottom: 14 }}>{v.icon}</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26,
                            color: '#111', marginBottom: 10 }}>{v.title}</div>
              <div style={{ fontSize: 14, color: '#666', lineHeight: 1.75,
                            fontFamily: "'DM Sans', sans-serif" }}>{v.body}</div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  )
}
