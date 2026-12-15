import { useState, useRef, useCallback, useEffect } from 'react'

export default function OpenToWork() {
  const [position, setPosition] = useState({ x: window.innerWidth - 110, y: window.innerHeight - 140 })
  const [isDragging, setIsDragging] = useState(false)
  const [hasMoved, setHasMoved] = useState(false)
  const ref = useRef(null)
  const startRef = useRef({ x: 0, y: 0 })

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

  const handlePointerDown = useCallback((event) => {
    event.preventDefault()
    setIsDragging(true)
    setHasMoved(false)
    startRef.current = {
      x: event.clientX - position.x,
      y: event.clientY - position.y,
    }
  }, [position])

  const handlePointerMove = useCallback((event) => {
    if (!isDragging) return
    setHasMoved(true)
    const badgeWidth = ref.current ? ref.current.offsetWidth : 0
    const badgeHeight = ref.current ? ref.current.offsetHeight : 0
    const x = clamp(event.clientX - startRef.current.x, 0, window.innerWidth - badgeWidth)
    const y = clamp(event.clientY - startRef.current.y, 0, window.innerHeight - badgeHeight)
    setPosition({ x, y })
  }, [isDragging])

  const handlePointerUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove)
      window.addEventListener('pointerup', handlePointerUp)
      window.addEventListener('pointercancel', handlePointerUp)
      document.body.style.userSelect = 'none'
    } else {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
      document.body.style.userSelect = ''
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
      document.body.style.userSelect = ''
    }
  }, [isDragging, handlePointerMove, handlePointerUp])

  const scrollToContact = useCallback((event) => {
    if (hasMoved) return
    event.preventDefault()
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hasMoved])

  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div
      ref={ref}
      className={`open-to-work-badge ${isDragging ? 'dragging' : ''} ${prefersReducedMotion ? 'reduced-motion' : ''}`}
      style={{
        left: position.x,
        top: position.y,
      }}
      onPointerDown={handlePointerDown}
      onClick={scrollToContact}
      role="button"
      tabIndex={0}
      aria-label="Open to work - contact me"
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          scrollToContact(event)
        }
      }}
    >
      <div className="indicator" />
      <span className="label">SEEKING OPPORTUNITIES</span>
    </div>
  )
}
