import { useState } from 'react'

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
  if (!items.length) return null

  const item = items[index]
  const change = (direction: number) => setIndex((current) => (current + direction + items.length) % items.length)

  return (
    <div className="process-carousel">
      <div className="process-topline"><span>{item.eyebrow}</span><div className="carousel-controls"><button type="button" onClick={() => change(-1)} aria-label="Etapa anterior">←</button><button type="button" onClick={() => change(1)} aria-label="Próxima etapa">→</button></div></div>
      <div className="process-copy" key={item.title}><span className="process-number">0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></div>
      <div className="carousel-progress">{items.map((step, stepIndex) => <button key={step.title} type="button" aria-label={`Ir para ${step.title}`} aria-current={stepIndex === index} onClick={() => setIndex(stepIndex)}><span style={{ width: stepIndex === index ? '100%' : '0%' }} /></button>)}</div>
    </div>
  )
}