import Icon from './Icon'

interface FilterMarqueeProps {
  items: string[]
  activeFilter: string
  onSelect: (item: string) => void
  mode: 'freela' | 'dev' | 'mkt'
}

export default function FilterMarquee({ items, activeFilter, onSelect, mode }: FilterMarqueeProps) {
  return (
    <section className={`filter-strip filter-strip-${mode}`} aria-label="Filtrar conteúdo por categoria">
      <div className="filter-label">
        <span>EXPLORAR POR</span>
        <Icon name="sliders" size={15} className="filter-label-icon" />
      </div>
      <div className="filter-track" role="group" aria-label="Filtros disponíveis">
        <button
          type="button"
          className={`filter-chip ${activeFilter === '' ? 'selected' : ''}`}
          aria-pressed={activeFilter === ''}
          onClick={() => onSelect('')}
        >
          <span>Todos</span>
          <Icon name="arrow-up-right" size={13} className="chip-icon" />
        </button>
        {items.map((item, index) => {
          const isSelected = activeFilter === item
          return (
            <button
              type="button"
              key={item}
              className={`filter-chip ${isSelected ? 'selected' : ''}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(isSelected ? '' : item)}
            >
              <span>{item}</span>
              <Icon
                name={isSelected ? 'check' : index % 2 === 0 ? 'sparkle' : 'arrow-up-right'}
                size={13}
                className="chip-icon"
              />
            </button>
          )
        })}
      </div>
      <span className="filter-count">{String(items.length).padStart(2, '0')} CATEGORIAS</span>
    </section>
  )
}
