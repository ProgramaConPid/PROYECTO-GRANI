import { useState } from 'react'
import './Carousel.css'

const SLIDES = [
  { src: '/assets/granizados/granizado-1.png',  alt: 'Granizado 1' },
  { src: '/assets/granizados/granizado-2.png',  alt: 'Granizado 2' },
  { src: '/assets/granizados/granizado-3.jpeg', alt: 'Granizado 3' },
  { src: '/assets/granizados/granizado-4.jpeg', alt: 'Granizado 4' },
]

export default function Carousel() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length)
  const next = () => setCurrent((c) => (c + 1) % SLIDES.length)

  return (
    <div className="carousel">
      <button className="carousel__arrow carousel__arrow--left" onClick={prev} aria-label="Anterior">
        ‹
      </button>

      <div className="carousel__track">
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`carousel__slide ${i === current ? 'carousel__slide--active' : ''}`}
          >
            <img src={slide.src} alt={slide.alt} draggable={false} />
            <span className="carousel__label">{slide.alt}</span>
          </div>
        ))}
      </div>

      <button className="carousel__arrow carousel__arrow--right" onClick={next} aria-label="Siguiente">
        ›
      </button>

      <div className="carousel__dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`carousel__dot ${i === current ? 'carousel__dot--active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Ir a imagen ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
