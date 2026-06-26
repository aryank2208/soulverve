import React, { useState } from 'react'
import SectionLabel from '../components/SectionLabel'
import Footer from '../components/Footer'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', area: '', bill: '', note: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = () => {
    // In production: POST to your backend / WhatsApp API
    console.log('Form submitted:', form)
    setSent(true)
  }

  const inputStyle = {
    width: '100%', padding: '14px 18px',
    border: '1px solid #DDD', borderRadius: 8,
    fontSize: 15, fontFamily: "'DM Sans', sans-serif",
    background: '#FAFAFA', color: '#111',
    outline: 'none', transition: 'border 0.2s',
  }

  return (
    <>
      <section style={{ padding: '140px 56px 100px', minHeight: '100vh',
                        background: 'rgba(255,255,255,0.95)' }}>
        <SectionLabel>— GET IN TOUCH</SectionLabel>
        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(60px,8vw,110px)', color: '#111', lineHeight: 0.9, marginBottom: 16,
        }}>
          LET'S MAKE<br /><span style={{ color: '#E8A020' }}>YOUR ROOF</span><br />WORK.
        </h1>
        <p style={{ fontSize: 17, color: '#666', maxWidth: 520, lineHeight: 1.7,
                    marginBottom: 56, fontFamily: "'DM Sans', sans-serif" }}>
          Drop your details — we'll call you within 2 hours to discuss your project
          and schedule a free site survey.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 60 }}>

          {/* Form */}
          {!sent ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {[
                { name: 'name',  label: 'Full Name',           type: 'text',  ph: 'Rahul Sharma' },
                { name: 'phone', label: 'WhatsApp / Phone',    type: 'tel',   ph: '+91 98765 43210' },
                { name: 'area',  label: 'Area / Colony',       type: 'text',  ph: 'Gomti Nagar, Lucknow' },
                { name: 'bill',  label: 'Monthly Electricity Bill (₹)', type: 'number', ph: '5000' },
              ].map(f => (
                <div key={f.name}>
                  <label style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em',
                                  color: '#888', fontFamily: "'Space Mono', monospace",
                                  display: 'block', marginBottom: 8 }}>
                    {f.label.toUpperCase()}
                  </label>
                  <input type={f.type} name={f.name} placeholder={f.ph}
                         value={form[f.name]} onChange={handleChange}
                         style={inputStyle}
                         onFocus={e => e.target.style.border = '1px solid #E8A020'}
                         onBlur={e => e.target.style.border = '1px solid #DDD'} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em',
                                color: '#888', fontFamily: "'Space Mono', monospace",
                                display: 'block', marginBottom: 8 }}>
                  ANYTHING ELSE (OPTIONAL)
                </label>
                <textarea name="note" rows={3} placeholder="Roof type, shade issues, existing DG..."
                          value={form.note} onChange={handleChange}
                          style={{ ...inputStyle, resize: 'vertical' }}
                          onFocus={e => e.target.style.border = '1px solid #E8A020'}
                          onBlur={e => e.target.style.border = '1px solid #DDD'} />
              </div>
              <button onClick={handleSubmit} style={{
                background: '#111', color: '#fff',
                padding: '16px 36px', borderRadius: 4, border: 'none',
                fontFamily: "'Bebas Neue', sans-serif", fontSize: 20,
                letterSpacing: '0.05em', cursor: 'pointer',
                transition: 'background 0.2s', alignSelf: 'flex-start',
              }}
                onMouseEnter={e => e.currentTarget.style.background = '#E8A020'}
                onMouseLeave={e => e.currentTarget.style.background = '#111'}
              >SEND REQUEST</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center',
                          background: '#FAFAFA', border: '1px solid #EBEBEB',
                          borderRadius: 16, padding: 48 }}>
              <div style={{ fontSize: 48, marginBottom: 20 }}>✅</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 40,
                            color: '#111', marginBottom: 12 }}>WE'VE GOT IT</div>
              <p style={{ fontSize: 16, color: '#666', lineHeight: 1.75,
                          fontFamily: "'DM Sans', sans-serif" }}>
                Expect a call within 2 hours to discuss your project. If it's after 8 PM,
                we'll reach you by 9 AM tomorrow.
              </p>
            </div>
          )}

          {/* Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[
              { icon: '📍', t: 'Location', b: 'Lucknow, Uttar Pradesh\nServing pan-UP' },
              { icon: '⏰', t: 'Hours', b: 'Mon–Sat: 9 AM – 8 PM\nSun: 10 AM – 4 PM' },
              { icon: '⚡', t: 'Response', b: 'Call back within 2 hours\nSite survey in 24 hrs' },
            ].map(c => (
              <div key={c.t} style={{ background: '#FAFAFA', border: '1px solid #EBEBEB',
                                       borderRadius: 12, padding: 28,
                                       display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 28, flexShrink: 0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22,
                                color: '#111', marginBottom: 6 }}>{c.t}</div>
                  <div style={{ fontSize: 14, color: '#666', lineHeight: 1.75,
                                fontFamily: "'DM Sans', sans-serif",
                                whiteSpace: 'pre-line' }}>{c.b}</div>
                </div>
              </div>
            ))}

            <div style={{ background: '#111', border: '1px solid #222',
                          borderRadius: 12, padding: 28 }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22,
                            color: '#E8A020', marginBottom: 10 }}>FREE SITE SURVEY</div>
              <p style={{ fontSize: 14, color: '#888', lineHeight: 1.75,
                          fontFamily: "'DM Sans', sans-serif" }}>
                Our engineer visits, measures your roof, checks shading, and gives you a
                precise system design — no cost, no obligation.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
