import { useState, useRef, useEffect, useCallback } from 'react'

export default function TiltCard({ children, className = '', intensity = 15 }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMove = useCallback((event) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * intensity
    const rotateY = -((x - centerX) / centerX) * intensity
    setTilt({ x: rotateX, y: rotateY })
  }, [intensity])

  const handleLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 })
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [handleMove, handleLeave])

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const transform = prefersReduced
    ? 'none'
    : `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`

  return (
    <div
      ref={ref}
      className={`tilt-card-wrapper ${className}`}
      style={{ transform, transition: prefersReduced ? 'none' : 'transform 0.1s ease-out' }}
    >
      {children}
    </div>
  )
}
