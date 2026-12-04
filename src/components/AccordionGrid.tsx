import { useState } from 'react'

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
        return (
          <article className={`accordion-card ${isOpen ? 'accordion-open' : ''}`} key={item.title}>
            <button type="button" aria-expanded={isOpen} onClick={() => setOpenIndex(isOpen ? null : index)}>
              <span className="accordion-index">0{index + 1}</span><strong>{item.title}</strong><span className="accordion-toggle">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <div className="accordion-body"><p>{item.description}</p><div className="tag-row">{item.tags.map((tag) => <span className="tech-tag" key={tag}>{tag}</span>)}</div></div>}
          </article>
        )
      })}
    </div>
  )
}