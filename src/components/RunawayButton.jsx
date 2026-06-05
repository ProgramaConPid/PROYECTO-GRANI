import { useState, useRef } from 'react'
import './RunawayButton.css'

const BTN_W = 175
const BTN_H = 48
const MARGIN = 20

function randomPos() {
  const overlay = document.getElementById('runaway-overlay')
  const maxX = (overlay?.offsetWidth  ?? window.innerWidth)  - BTN_W - MARGIN
  const maxY = (overlay?.offsetHeight ?? window.innerHeight) - BTN_H - MARGIN
  return {
    x: Math.floor(MARGIN + Math.random() * (maxX - MARGIN)),
    y: Math.floor(MARGIN + Math.random() * (maxY - MARGIN)),
  }
}

export default function RunawayButton({ label }) {
  const btnRef = useRef(null)
  // null = inline flow | { x, y, animate: false } = snapped | { x, y, animate: true } = animating
  const [float, setFloat] = useState(null)
  const cooldown = useRef(false)

  const flee = () => {
    if (cooldown.current) return
    cooldown.current = true
    setTimeout(() => { cooldown.current = false }, 150)

    if (!float) {
      // First flee: snap to current screen position, then animate away
      const rect = btnRef.current.getBoundingClientRect()
      const origin = { x: Math.round(rect.left), y: Math.round(rect.top), animate: false }
      setFloat(origin)
      // Next frame: transition is now active, move to random target
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setFloat({ ...randomPos(), animate: true }))
      })
    } else {
      setFloat({ ...randomPos(), animate: true })
    }
  }

  if (float) {
    return (
      <div id="runaway-overlay" className="runaway-overlay" aria-hidden="true">
        <button
          className={`runaway-btn ${float.animate ? 'runaway-btn--animated' : ''}`}
          style={{ left: float.x, top: float.y }}
          onMouseEnter={flee}
          onMouseMove={flee}
        >
          {label}
        </button>
      </div>
    )
  }

  return (
    <button
      ref={btnRef}
      className="runaway-btn runaway-btn--inline"
      onMouseEnter={flee}
    >
      {label}
    </button>
  )
}
