import React from 'react'

export default function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 11, letterSpacing: 5, color: '#E8A020',
      fontFamily: "'Space Mono', monospace", fontWeight: 700,
      marginBottom: 14,
    }}>
      {children}
    </div>
  )
}
