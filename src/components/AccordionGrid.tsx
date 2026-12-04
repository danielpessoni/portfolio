import { useState } from 'react'
import Icon from './Icon'
import Reveal from './Reveal'

interface AccordionItem {
  title: string
  description: string
  tags: string[]
}

interface AccordionGridProps {
  items: AccordionItem[]
}

export default function AccordionGrid({ items }: AccordionGridProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="accordion-grid">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const panelId = `accordion-panel-${index}`
        return (
          <Reveal key={item.title} delay={index * 70}>
            <article className={`accordion-card ${isOpen ? 'accordion-open' : ''}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="accordion-index">0{index + 1}</span>
                <strong>{item.title}</strong>
                <span className="accordion-toggle" aria-hidden="true">
                  <Icon name={isOpen ? 'minus' : 'plus'} size={16} />
                </span>
              </button>
              <div id={panelId} className="accordion-collapse" aria-hidden={!isOpen}>
                <div className="accordion-body">
                  <p>{item.description}</p>
                  <div className="tag-row">
                    {item.tags.map((tag) => (
                      <span className="tech-tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}
