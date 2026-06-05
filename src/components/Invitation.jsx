import { useRef, useState, useLayoutEffect } from 'react'
import Carousel from './Carousel'
import RunawayButton from './RunawayButton'
import FloatingEmojis from './FloatingEmojis'
import './Invitation.css'

export default function Invitation({ onAccept }) {
  const cardRef = useRef(null)
  const [cardRect, setCardRect] = useState(null)

  useLayoutEffect(() => {
    if (cardRef.current) {
      setCardRect(cardRef.current.getBoundingClientRect())
    }
  }, [])

  return (
    <div className="invitation">
      <FloatingEmojis cardRect={cardRect} />

      <div className="invitation__card" ref={cardRef}>
        <p className="invitation__hero-emoji">🔥</p>
        <h1 className="invitation__title">
          ¿Te gustaría ir a<br />
          <span>motelear</span> conmigo?
        </h1>
        <p className="invitation__subtitle">Escoge el lugar 👇</p>

        <Carousel />

        <div className="invitation__actions">
          <button className="btn-yes" onClick={onAccept}>
            ¡Sí!, Me encantaría 🎉
          </button>
          <RunawayButton label="No, gracias 😅" />
        </div>
      </div>
    </div>
  )
}
