interface FilterMarqueeProps {
  items: string[]
  activeFilter: string
  onSelect: (item: string) => void
  mode: 'freela' | 'dev' | 'mkt'
}

export default function FilterMarquee({ items, activeFilter, onSelect, mode }: FilterMarqueeProps) {
  return (
    <section className={`filter-strip filter-strip-${mode}`} aria-label="Filtrar projetos">
      <div className="filter-label"><span>EXPLORAR POR</span><b>＋</b></div>
      <div className="filter-track">
        <button type="button" className={`filter-chip ${activeFilter === '' ? 'selected' : ''}`} onClick={() => onSelect('')}>
          Todos <span>↗</span>
        </button>
        {items.map((item, index) => (
          <button type="button" key={item} className={`filter-chip ${activeFilter === item ? 'selected' : ''}`} onClick={() => onSelect(item)}>
            {item}<span>{index % 2 === 0 ? '✳' : '↗'}</span>
          </button>
        ))}
      </div>
      <span className="filter-count">{String(items.length).padStart(2, '0')} CATEGORIAS</span>
    </section>
  )
}