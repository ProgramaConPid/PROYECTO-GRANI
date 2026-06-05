import { useMemo } from 'react'
import './FloatingEmojis.css'

const COUNT = 50

function overlaps(x, y, size, rect, pad = 24) {
  return (
    x + size > rect.left - pad &&
    x < rect.right + pad &&
    y + size > rect.top - pad &&
    y < rect.bottom + pad
  )
}

export default function FloatingEmojis({ cardRect }) {
  const items = useMemo(() => {
    const vw = window.innerWidth
    const vh = window.innerHeight
    const size = 36
    const list = []
    let attempts = 0

    while (list.length < COUNT && attempts < 2000) {
      attempts++
      const x = Math.random() * (vw - size)
      const y = Math.random() * (vh - size)
      if (cardRect && overlaps(x, y, size, cardRect)) continue
      list.push({
        id: list.length,
        x,
        y,
        size: size * (0.6 + Math.random() * 0.8),
        opacity: 0.25 + Math.random() * 0.45,
        rotate: Math.random() * 360,
        delay: Math.random() * 3,
      })
    }
    return list
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardRect?.left, cardRect?.top, cardRect?.right, cardRect?.bottom])

  return (
    <div className="floating-emojis" aria-hidden="true">
      {items.map((item) => (
        <img
          key={item.id}
          src="/emoji-granizado.png"
          className="floating-emoji"
          style={{
            left: item.x,
            top: item.y,
            width: item.size,
            height: item.size,
            opacity: item.opacity,
            transform: `rotate(${item.rotate}deg)`,
            animationDelay: `${item.delay}s`,
          }}
          alt=""
          draggable={false}
        />
      ))}
    </div>
  )
}
