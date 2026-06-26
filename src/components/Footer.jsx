import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(0,0,0,0.07)',
      padding: '32px 56px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      background: 'rgba(255,255,255,0.97)',
      flexWrap: 'wrap', gap: 16,
    }}>
      <Link to="/" style={{ fontFamily: "'Bebas Neue', sans-serif",
                             fontSize: 22, color: '#111', letterSpacing: 2 }}>
        SOUL<span style={{ color: '#E8A020' }}>VERVE</span>
      </Link>
      <div style={{ color: '#AAA', fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>
        © 2025 SoulVerve Energy. Lucknow, Uttar Pradesh.
      </div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: '#CCC' }}>
        New. But Beyond.
      </div>
    </footer>
  )
}
