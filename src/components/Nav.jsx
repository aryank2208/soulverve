import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const LINKS = [
  { to: '/about',        label: 'About'        },
  { to: '/calculator',   label: 'Calculator'   },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/brands',       label: 'Brands'       },
]

export default function Nav({ scrollY }) {
  const solid    = scrollY > 60
  const location = useLocation()
  const [hover, setHover] = useState(null)

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '16px 56px',
      background:     solid ? 'rgba(255,255,255,0.96)' : 'transparent',
      backdropFilter: solid ? 'blur(20px)' : 'none',
      borderBottom:   solid ? '1px solid rgba(0,0,0,0.07)' : 'none',
      transition: 'all 0.35s ease',
    }}>
      {/* Logo */}
      <Link to="/" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26,
                             letterSpacing: 3, color: '#111' }}>
        SOUL<span style={{ color: '#E8A020' }}>VERVE</span>
      </Link>

      {/* Links */}
      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
        {LINKS.map(({ to, label }) => {
          const active = location.pathname === to
          return (
            <Link key={to} to={to}
              style={{
                color: active ? '#E8A020' : (hover === to ? '#E8A020' : '#444'),
                fontSize: 12, fontWeight: 700,
                letterSpacing: '0.07em',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'color 0.2s',
                borderBottom: active ? '1px solid #E8A020' : '1px solid transparent',
                paddingBottom: 2,
              }}
              onMouseEnter={() => setHover(to)}
              onMouseLeave={() => setHover(null)}
            >{label.toUpperCase()}</Link>
          )
        })}
        <Link to="/contact" style={{
          background: '#111', color: '#fff',
          padding: '9px 20px', borderRadius: 4,
          fontSize: 12, fontWeight: 700,
          fontFamily: "'DM Sans', sans-serif",
          letterSpacing: '0.07em',
          transition: 'background 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = '#E8A020'}
          onMouseLeave={e => e.currentTarget.style.background = '#111'}
        >GET QUOTE</Link>
      </div>
    </nav>
  )
}
