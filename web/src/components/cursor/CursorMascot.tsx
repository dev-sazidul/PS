"use client"

import { useEffect, useRef, useState } from "react"

type Mood = "idle" | "link" | "button" | "card" | "text"

/**
 * A small companion that trails the pointer. It never replaces the system
 * cursor, ignores pointer events, and stays off on touch devices, narrow
 * screens, and when the visitor prefers reduced motion.
 */
export function CursorMascot() {
  const node = useRef<HTMLDivElement>(null)
  const pupils = useRef<SVGGElement>(null)
  const [mood, setMood] = useState<Mood>("idle")
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)")
    const update = () => setEnabled(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const el = node.current
    const eyes = pupils.current
    if (!el || !eyes) return
    let x = window.innerWidth * 0.7
    let y = window.innerHeight * 0.3
    let cx = x
    let cy = y
    let frame = 0
    let currentMood: Mood = "idle"

    const onMove = (event: MouseEvent) => {
      x = event.clientX + 20
      y = event.clientY + 18
      setVisible(true)
      const target = event.target instanceof Element ? event.target : null
      const closest = target?.closest("button, a, input, textarea, select, [data-cursor]")
      let next: Mood = "idle"
      if (closest) {
        const explicit = closest.getAttribute("data-cursor")
        const tag = closest.tagName
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") next = "text"
        else if (explicit === "button" || tag === "BUTTON") next = "button"
        else if (explicit === "card") next = "card"
        else next = "link"
      }
      if (next !== currentMood) {
        currentMood = next
        setMood(next)
      }
    }
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    const loop = () => {
      const dx = x - cx
      const dy = y - cy
      cx += dx * 0.13
      cy += dy * 0.13
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      const px = Math.max(-2.2, Math.min(2.2, dx * 0.08))
      const py = Math.max(-1.8, Math.min(1.8, dy * 0.08))
      eyes.style.transform = `translate(${px}px, ${py}px)`
      frame = requestAnimationFrame(loop)
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    document.documentElement.addEventListener("mouseleave", onLeave)
    document.documentElement.addEventListener("mouseenter", onEnter)
    frame = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener("mousemove", onMove)
      document.documentElement.removeEventListener("mouseleave", onLeave)
      document.documentElement.removeEventListener("mouseenter", onEnter)
      cancelAnimationFrame(frame)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={node} className="mascot" data-mood={mood} data-visible={visible} aria-hidden="true">
      <svg viewBox="0 0 64 72" className="h-full w-full drop-shadow-[0_6px_14px_rgb(13_17_23/0.25)]">
        <defs>
          <linearGradient id="mascot-body" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#2a8f82" />
            <stop offset="1" stopColor="#176a60" />
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="67" rx="11" ry="2.6" fill="#0d1117" opacity="0.14" />
        <g className="mascot-body">
          <path className="spark" d="M51 10l1.6 3.4L56 15l-3.4 1.6L51 20l-1.6-3.4L46 15l3.4-1.6Z" fill="#c9a76b" />
          <line x1="32" y1="12" x2="32" y2="6" stroke="#c9a76b" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="32" cy="5" r="2.6" fill="#c9a76b" />
          <rect x="14" y="12" width="36" height="40" rx="16" fill="url(#mascot-body)" />
          <rect x="19" y="22" width="26" height="20" rx="10" fill="#faf8f3" />
          <g className="brow">
            <path d="M24 20.5c1.6-1.2 3.6-1.2 5.2 0" fill="none" stroke="#0d1117" strokeWidth="1.1" strokeLinecap="round" opacity="0.35" />
            <path d="M34.8 20.5c1.6-1.2 3.6-1.2 5.2 0" fill="none" stroke="#0d1117" strokeWidth="1.1" strokeLinecap="round" opacity="0.35" />
          </g>
          <g ref={pupils} className="pupil">
            <ellipse className="eye eye-l" cx="27" cy="31.5" rx="2.3" ry="2.9" fill="#0d1117" />
            <ellipse className="eye eye-r" cx="37" cy="31.5" rx="2.3" ry="2.9" fill="#0d1117" />
            <circle cx="27.9" cy="30.4" r="0.8" fill="#faf8f3" />
            <circle cx="37.9" cy="30.4" r="0.8" fill="#faf8f3" />
          </g>
          <path className="smile" d="M27.5 37.5c2 2.2 7 2.2 9 0" fill="none" stroke="#0d1117" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="22.5" cy="36" r="1.6" fill="#c9a76b" opacity="0.6" />
          <circle cx="41.5" cy="36" r="1.6" fill="#c9a76b" opacity="0.6" />
        </g>
      </svg>
    </div>
  )
}
