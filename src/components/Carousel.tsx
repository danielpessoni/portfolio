import { useState } from 'react'
import Icon from './Icon'

export interface CarouselItem {
  eyebrow: string
  title: string
  description: string
}

interface CarouselProps {
  items: CarouselItem[]
}

export default function Carousel({ items }: CarouselProps) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  if (!items.length) return null

  const item = items[index]
  const change = (delta: number) => {
    setDirection(delta >= 0 ? 'next' : 'prev')
    setIndex((current) => (current + delta + items.length) % items.length)
  }

  return (
    <div
      className="process-carousel"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') change(1)
        if (event.key === 'ArrowLeft') change(-1)
      }}
      aria-roledescription="carousel"
      aria-label="Etapas do processo de trabalho"
    >
      <div className="process-topline">
        <span className="process-eyebrow">
          <span className="process-step-counter">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <span>{item.eyebrow}</span>
        </span>
        <div className="carousel-controls">
          <button type="button" onClick={() => change(-1)} aria-label="Etapa anterior">
            <Icon name="arrow-left" size={16} />
          </button>
          <button type="button" onClick={() => change(1)} aria-label="Próxima etapa">
            <Icon name="arrow-right" size={16} />
          </button>
        </div>
      </div>

      <div className={`process-copy process-enter-${direction}`} key={item.title} aria-live="polite">
        <span className="process-number" aria-hidden="true">0{index + 1}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>

      <div className="carousel-progress" role="tablist" aria-label="Selecionar etapa">
        {items.map((step, stepIndex) => (
          <button
            key={step.title}
            type="button"
            role="tab"
            aria-selected={stepIndex === index}
            aria-label={`Ir para ${step.title}`}
            onClick={() => {
              setDirection(stepIndex >= index ? 'next' : 'prev')
              setIndex(stepIndex)
            }}
          >
            <span style={{ transform: `scaleX(${stepIndex === index ? 1 : 0})` }} />
          </button>
        ))}
      </div>
    </div>
  )
}
