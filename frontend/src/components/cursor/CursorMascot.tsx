import { useEffect, useRef, useState } from "react"

type Mood = "idle" | "link" | "button" | "card"

export function CursorMascot() {
  const node = useRef<HTMLDivElement>(null)
  const [mood, setMood] = useState<Mood>("idle")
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
    if (!el) return
    let x = window.innerWidth * 0.7
    let y = window.innerHeight * 0.3
    let cx = x
    let cy = y
    let frame = 0
    const onMove = (event: MouseEvent) => {
      x = event.clientX + 18
      y = event.clientY + 16
      const target = event.target instanceof Element ? event.target : null
      const closest = target?.closest("button, a, [data-cursor]")
      if (!closest) {
        setMood("idle")
        return
      }
      const explicit = closest.getAttribute("data-cursor")
      if (explicit === "button" || closest.tagName === "BUTTON") setMood("button")
      else if (explicit === "card") setMood("card")
      else setMood("link")
    }
    const loop = () => {
      cx += (x - cx) * 0.14
      cy += (y - cy) * 0.14
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      frame = requestAnimationFrame(loop)
    }
    window.addEventListener("mousemove", onMove)
    frame = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={node} className="mascot" data-mood={mood} aria-hidden="true">
      <svg viewBox="0 0 64 72" className="h-full w-full">
        <ellipse cx="32" cy="66" rx="12" ry="3" fill="#12171f" opacity="0.15" />
        <g className="mascot-body">
          <path d="M18 20c0-8 6-14 14-14 10 0 16 7 16 16 0 14-8 22-16 28-8-6-14-14-14-30Z" fill="#1b655c" />
          <circle cx="46" cy="18" r="5" fill="#c6a36a" />
          <rect x="20" y="24" width="24" height="20" rx="10" fill="#fbf9f5" />
          <ellipse className="eye eye-l" cx="28" cy="33" rx="2.1" ry="2.6" fill="#12171f" />
          <ellipse className="eye eye-r" cx="37" cy="33" rx="2.1" ry="2.6" fill="#12171f" />
          <path className="smile" d="M28 39c1.6 2 6.4 2 8 0" fill="none" stroke="#12171f" strokeWidth="1.4" strokeLinecap="round" opacity="0" />
        </g>
      </svg>
    </div>
  )
}
