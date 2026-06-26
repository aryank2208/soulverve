import React from 'react'
import { getSky } from '../utils/solar'

export default function SkyBackground({ progress }) {
  const sky = getSky(progress)

  // Sun arc: rises bottom-right → peaks top-centre → sets bottom-left
  const ang  = progress * Math.PI
  const sunX = 50 + 42 * Math.cos(Math.PI - ang)
  const sunY = 62 - 42 * Math.sin(ang)
  const sunR = 48 + 20 * Math.sin(ang)

  return (
    <>
      {/* Sky gradient */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `linear-gradient(180deg, ${sky.top} 0%, ${sky.bot} 100%)`,
        transition: 'background 0.5s ease',
      }} />
      {/* Sun orb */}
      <div style={{
        position: 'fixed',
        left:  `${sunX}%`,
        top:   `${sunY}%`,
        width:  sunR * 2,
        height: sunR * 2,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,222,80,0.88) 0%, rgba(255,160,30,0.42) 55%, transparent 80%)',
        transform: 'translate(-50%,-50%)',
        filter: 'blur(4px)',
        zIndex: 1,
        pointerEvents: 'none',
        transition: 'width 0.3s, height 0.3s',
      }} />
    </>
  )
}
