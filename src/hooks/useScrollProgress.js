import { useState, useEffect } from 'react'

export function useScrollProgress() {
  const [scrollY, setScrollY] = useState(0)
  const [docH,    setDocH]    = useState(3000)

  useEffect(() => {
    const update = () => {
      setScrollY(window.scrollY)
      setDocH(Math.max(1, document.body.scrollHeight - window.innerHeight))
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const progress = Math.min(1, scrollY / docH)
  return { scrollY, progress }
}
