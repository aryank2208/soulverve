import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import HouseScene from '../components/HouseScene'
import SectionLabel from '../components/SectionLabel'
import Footer from '../components/Footer'
import { useScrollProgress } from '../hooks/useScrollProgress'

export default function Home({ progress }) {
  // House animation lives between 18% and 72% of total page scroll
  const HOUSE_START = 0.18
  const HOUSE_END   = 0.72
  const solarP = Math.max(0, Math.min(1,
    (progress - HOUSE_START) / (HOUSE_END - HOUSE_START)
  ))

  const solarLabel =
    solarP < 0.25 ? 'YOUR HOME TODAY' :
    solarP < 0.85 ? `SOLAR GOING ON... (${Math.min(6, Math.ceil(solarP * 8 - 2))} / 6)` :
                    'SOLAR PAYING OFF'

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end', padding: '120px 56px 80px',
      }}>
        <div style={{ maxWidth: 780 }}>
          <div style={{
            fontSize: 11, letterSpacing: 5, color: '#888',
            fontFamily: "'Space Mono', monospace", fontWeight: 700, marginBottom: 20,
          }}>// LUCKNOW'S SOLAR VANGUARD //</div>

          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(80px, 11vw, 148px)',
            lineHeight: 0.88, color: '#111', marginBottom: 28,
          }}>
            WE ARE<br />
            <span style={{ color: '#E8A020' }}>SOUL</span><br />
            VERVE
          </h1>

          <p style={{
            fontSize: 19, color: '#555', maxWidth: 520, lineHeight: 1.7,
            marginBottom: 40, fontFamily: "'DM Sans', sans-serif", fontWeight: 300,
          }}>
            <strong style={{ color: '#111', fontWeight: 700 }}>New. Bold. Unstoppable. </strong>
            Rewriting how Lucknow powers its future — engineering-grade solar, installed in a single day.
          </p>

          {/* Badges */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 44 }}>
            {['⚡ 1-Day Lucknow Install', '🏭 Production-Grade Solar',
              '📍 Lucknow Based', '💰 ROI in 3–5 Years'].map(b => (
              <span key={b} style={{
                padding: '8px 18px', border: '1px solid rgba(0,0,0,0.12)',
                borderRadius: 100, fontSize: 13, color: '#555',
                background: 'rgba(255,255,255,0.72)',
                fontFamily: "'DM Sans', sans-serif",
              }}>{b}</span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/calculator" style={{
              background: '#111', color: '#fff', padding: '15px 32px',
              borderRadius: 4, fontWeight: 700, fontSize: 18,
              fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em',
            }}>CALCULATE MY SAVINGS</Link>
            <Link to="/how-it-works" style={{
              border: '1px solid rgba(0,0,0,0.2)', color: '#111',
              padding: '15px 32px', borderRadius: 4, fontWeight: 700,
              fontSize: 18, fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: '0.05em',
            }}>HOW IT WORKS</Link>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{
          display: 'flex', gap: 52, marginTop: 60,
          paddingTop: 36, borderTop: '1px solid rgba(0,0,0,0.1)', flexWrap: 'wrap',
        }}>
          {[['1D','Lucknow Install'],['2D','Outstation'],['100%','Off-Grid Ready'],['25yr','Panel Warranty']].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 50, color: '#111', lineHeight: 1 }}>
                {n.split('').map((c, i) =>
                  /[DY%r]/i.test(c)
                    ? <span key={i} style={{ color: '#E8A020' }}>{c}</span>
                    : c
                )}
              </div>
              <div style={{
                fontSize: 11, color: '#888', marginTop: 4,
                letterSpacing: '0.07em', fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
              }}>{l.toUpperCase()}</div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="scroll-hint" style={{
          marginTop: 48, display: 'flex', alignItems: 'center',
          gap: 10, color: '#AAA', fontSize: 12,
          fontFamily: "'Space Mono', monospace",
        }}>
          <span>↓</span><span>SCROLL TO SEE YOUR HOME GO SOLAR</span>
        </div>
      </section>

      {/* ── ABOUT ──────────────────────────────────────────────────────────── */}
      <section style={{ padding: '100px 56px', background: 'rgba(255,255,255,0.9)' }}>
        <SectionLabel>01 — WHO WE ARE</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
          <div>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(56px,7vw,100px)', lineHeight: 0.9, color: '#111',
            }}>
              WE ARE<br /><span style={{ color: '#E8A020' }}>NEW.</span><br />
              BUT WE<br />ARE <span style={{ color: '#E8A020' }}>BEYOND.</span>
            </div>
            <p style={{
              color: '#555', fontSize: 17, marginTop: 32, lineHeight: 1.8,
              maxWidth: 460, fontFamily: "'DM Sans', sans-serif",
            }}>
              SoulVerve launched to challenge the sluggish, overpriced solar market.
              Engineering-grade precision, startup-level speed, and an obsession with
              getting you to energy independence — faster than anyone else.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ background: '#FAFAFA', border: '1px solid #EBEBEB', borderRadius: 12, padding: 36 }}>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#111', marginBottom: 12 }}>
                Production-Grade Only
              </h3>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: 15, fontFamily: "'DM Sans', sans-serif", marginBottom: 20 }}>
                Every component meets industrial standards. Tier-1 certified modules. Net metering ready from day one.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {['Tier-1 certified solar modules', 'Industrial-grade inverters & batteries',
                  'Full MNRE/UPNEDA compliance', 'Net metering ready'].map(p => (
                  <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10,
                                        fontSize: 14, color: '#444', fontFamily: "'DM Sans', sans-serif" }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#E8A020', flexShrink: 0 }} />
                    {p}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: '#111', border: '1px solid #222', borderRadius: 12, padding: 36 }}>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#E8A020', marginBottom: 12 }}>
                We Deliver Fast.
              </h3>
              <p style={{ color: '#888', lineHeight: 1.8, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>
                Site survey to switch-on in a single day for Lucknow. Two days for the rest of UP.
                We've compressed what others do in 3 weeks into hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOUSE ANIMATION ────────────────────────────────────────────────── */}
      <section style={{ minHeight: '220vh', padding: '0 56px', position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, paddingTop: 80, paddingBottom: 40 }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <SectionLabel>02 — YOUR HOME, TRANSFORMED</SectionLabel>
            <h2 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(44px,5vw,70px)', color: '#111', lineHeight: 1,
            }}>{solarLabel}</h2>
            <p style={{ fontSize: 15, color: '#777', marginTop: 10, fontFamily: "'DM Sans', sans-serif" }}>
              {solarP < 0.25
                ? 'Scroll down to watch your roof go solar.'
                : solarP < 0.85
                ? 'Panels appearing one by one — clean energy powering up.'
                : 'Your solar plant is live. The savings are flowing.'}
            </p>
          </div>

          <HouseScene solar={solarP} />

          {/* Economic callout — fades in after panels complete */}
          {solarP > 0.7 && (
            <div style={{
              maxWidth: 580, margin: '28px auto 0',
              background: 'rgba(255,255,255,0.94)',
              border: '1px solid #F0D060', borderRadius: 16,
              padding: '22px 36px',
              display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16,
              opacity: Math.min(1, (solarP - 0.7) * 4),
            }}>
              {[['~₹0','monthly bill'],['3–5 yrs','full payback'],['25 yrs','free energy']].map(([v, l]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 34, color: '#111' }}>{v}</div>
                  <div style={{ fontSize: 11, color: '#888', fontFamily: "'DM Sans', sans-serif",
                                letterSpacing: '0.06em' }}>{l.toUpperCase()}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────────────────────────── */}
      <section style={{ padding: '100px 56px', background: 'rgba(255,255,255,0.92)' }}>
        <SectionLabel>04 — PROCESS</SectionLabel>
        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(48px,6vw,80px)', color: '#111', lineHeight: 1, marginBottom: 48,
        }}>FROM CALL<br />TO CURRENT.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 3 }}>
          {[
            { n: '01', icon: '📋', t: 'Site Survey',  d: 'We visit, assess your roof, map shadow-free zones, and size your system precisely.' },
            { n: '02', icon: '🔩', t: 'Mounting',     d: 'Galvanised aluminium rails anchored to your roof. Wind-rated and corrosion-proof.' },
            { n: '03', icon: '☀️', t: 'Panel Install', d: 'Tier-1 panels clipped and torqued to spec. MC4 connectors sealed, strings wired.' },
            { n: '04', icon: '✅', t: 'System Live',  d: 'Inverter commissioned, net meter applied for, monitoring app live. You\'re generating.' },
          ].map(s => (
            <div key={s.n} style={{
              background: '#FAFAFA', border: '1px solid #EBEBEB',
              padding: '36px 28px', overflow: 'hidden',
            }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 80,
                            color: 'rgba(0,0,0,0.04)', lineHeight: 1, marginBottom: 12 }}>{s.n}</div>
              <div style={{ fontSize: 28, marginBottom: 14 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22,
                            color: '#111', marginBottom: 10 }}>{s.t}</div>
              <div style={{ fontSize: 14, color: '#666', lineHeight: 1.75,
                            fontFamily: "'DM Sans', sans-serif" }}>{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SPEED ──────────────────────────────────────────────────────────── */}
      <section style={{ padding: '100px 56px', background: 'rgba(255,255,255,0.88)' }}>
        <SectionLabel>05 — SPEED</SectionLabel>
        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(48px,6vw,80px)', color: '#111', lineHeight: 1, marginBottom: 48,
        }}>ONE DAY.<br />THAT'S ALL.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 36 }}>
          {[
            { time: '1D', lbl: 'Lucknow Installation', d: 'Survey to switch-on in a single calendar day. Our record is 6 hours.', tag: 'LOCAL ADVANTAGE', dark: true },
            { time: '2D', lbl: 'Outstation Install',   d: 'Rest of UP and surrounding cities. Two days, zero compromise on quality.', tag: 'PAN-UP COVERAGE', dark: false },
          ].map(c => (
            <div key={c.lbl} style={{
              background: c.dark ? '#111' : '#FAFAFA',
              border: `1px solid ${c.dark ? '#2A2A2A' : '#EBEBEB'}`,
              borderRadius: 16, padding: '44px 40px',
            }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 100,
                            color: c.dark ? '#E8A020' : '#CCC', lineHeight: 1, marginBottom: 4 }}>{c.time}</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28,
                            color: c.dark ? '#fff' : '#111', marginBottom: 12 }}>{c.lbl}</div>
              <div style={{ fontSize: 15, color: c.dark ? '#888' : '#666',
                            lineHeight: 1.75, fontFamily: "'DM Sans', sans-serif", marginBottom: 20 }}>{c.d}</div>
              <span style={{
                display: 'inline-block', padding: '6px 16px', borderRadius: 100,
                fontSize: 11, fontFamily: "'Space Mono', monospace", letterSpacing: '0.06em',
                background: c.dark ? 'rgba(232,160,32,0.15)' : 'rgba(0,0,0,0.05)',
                color: c.dark ? '#E8A020' : '#888',
              }}>{c.tag}</span>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div style={{ background: '#FAFAFA', borderRadius: 16, padding: '32px 36px', border: '1px solid #EBEBEB' }}>
          <p style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", color: '#BBB',
                      marginBottom: 28, letterSpacing: '0.08em' }}>INSTALLATION TIMELINE — LUCKNOW</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 20, left: '10%', right: '10%',
                          height: 2, background: 'linear-gradient(90deg,#E8A020,#ccc)', opacity: 0.3 }} />
            {[
              { n: '1', l: 'Site Survey', t: 'AM',       a: false },
              { n: '2', l: 'Mounting',    t: 'Forenoon', a: false },
              { n: '3', l: 'Panels',      t: 'Afternoon',a: false },
              { n: '4', l: 'Wiring',      t: 'Late PM',  a: false },
              { n: '✓', l: 'System Live', t: 'Same Day', a: true  },
            ].map(s => (
              <div key={s.l} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: s.a ? '#E8A020' : '#EBEBEB',
                  border: s.a ? 'none' : '2px solid #DDD',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 14px', fontWeight: 800, fontSize: 14,
                  color: s.a ? '#fff' : '#888', fontFamily: "'DM Sans', sans-serif",
                }}>{s.n}</div>
                <div style={{ fontSize: 12, color: '#333', fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{s.l}</div>
                <div style={{ fontSize: 10, color: '#AAA', marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>{s.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section style={{
        padding: '120px 56px', textAlign: 'center',
        background: 'rgba(255,255,255,0.95)',
        borderTop: '1px solid rgba(0,0,0,0.06)',
      }}>
        <SectionLabel>07 — GET STARTED</SectionLabel>
        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(60px,8vw,100px)', color: '#111', marginBottom: 24, lineHeight: 1,
        }}>
          THE SUN IS<br />ALREADY <span style={{ color: '#E8A020' }}>FREE.</span>
        </h2>
        <p style={{ fontSize: 19, color: '#666', marginBottom: 48, fontFamily: "'DM Sans', sans-serif" }}>
          Start capturing it today. SoulVerve handles everything — from design to switch-on.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
          <Link to="/contact" style={{
            background: '#111', color: '#fff', padding: '18px 44px',
            borderRadius: 4, fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 20, letterSpacing: '0.05em',
          }}>📞 CONTACT US</Link>
          <Link to="/calculator" style={{
            border: '1px solid rgba(0,0,0,0.2)', color: '#111',
            padding: '18px 44px', borderRadius: 4,
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 20, letterSpacing: '0.05em',
          }}>CALCULATE ROI</Link>
        </div>
        <p style={{ marginTop: 32, fontFamily: "'Space Mono', monospace", fontSize: 12, color: '#AAA' }}>
          📍 Based in Lucknow, UP &nbsp;|&nbsp; Serving all of Uttar Pradesh &nbsp;|&nbsp; MNRE/UPNEDA Compliant
        </p>
      </section>

      <Footer />
    </>
  )
}
