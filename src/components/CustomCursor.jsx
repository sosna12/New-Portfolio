import { useState, useRef, useEffect } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [state, setState] = useState('default')
  const [isTouch, setIsTouch] = useState(false)
  const rafRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true)
      return
    }

    const handleMove = (event) => {
      setPos({ x: event.clientX, y: event.clientY })
    }

    const handleEnter = () => setState('hover')
    const handleLeave = () => setState('default')

    document.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseenter', handleEnter, true)
    document.addEventListener('mouseleave', handleLeave, true)

    document.querySelectorAll('a, button, .project-card, .skill-card, .timeline-entry, .learning-card, .btn, .nav-links a, .social-link, .contact-link').forEach((el) => {
      el.addEventListener('mouseenter', handleEnter)
      el.addEventListener('mouseleave', handleLeave)
    })

    return () => {
      document.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseenter', handleEnter, true)
      document.removeEventListener('mouseleave', handleLeave, true)
    }
  }, [])

  useEffect(() => {
    if (isTouch) return
    let last = { x: pos.x, y: pos.y }
    const loop = () => {
      last.x += (pos.x - last.x) * 0.15
      last.y += (pos.y - last.y) * 0.15
      const cursor = document.getElementById('custom-cursor')
      const trail = document.getElementById('custom-cursor-trail')
      if (cursor) {
        cursor.style.left = `${last.x}px`
        cursor.style.top = `${last.y}px`
        cursor.style.transform = `translate(-50%, -50%) scale(${state === 'hover' ? 1.6 : 1})`
      }
      if (trail) {
        trail.style.left = `${pos.x}px`
        trail.style.top = `${pos.y}px`
        trail.style.transform = `translate(-50%, -50%)`
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [pos, state, isTouch])

  if (isTouch) return null

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <>
      <div
        id="custom-cursor-trail"
        className={`cursor-trail ${prefersReduced ? 'reduced' : ''}`}
      />
      <div
        id="custom-cursor"
        className={`cursor-dot ${state} ${prefersReduced ? 'reduced' : ''}`}
      />
    </>
  )
}
