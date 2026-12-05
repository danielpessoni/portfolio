import Icon from './Icon'

interface FilterMarqueeProps {
  items: string[]
  activeFilter: string
  onSelect: (item: string) => void
  mode: 'freela' | 'dev' | 'mkt'
}

export default function FilterMarquee({ items, activeFilter, onSelect, mode }: FilterMarqueeProps) {
  if (mode !== 'mkt') {
    const filters = [{ label: 'Todos', value: '' }, ...items.map((item) => ({ label: item, value: item }))]

    return (
      <section
        className={`filter-strip filter-strip-${mode}`}
        aria-label={mode === 'dev' ? 'Filtrar projetos por tecnologia' : 'Filtrar projetos por área de atuação'}
      >
        <div className="filter-marquee-viewport">
          <div className="filter-marquee-track">
            {[false, true].map((isDuplicate) => (
              <div
                className="filter-marquee-group"
                role="group"
                aria-label={isDuplicate ? undefined : 'Filtros disponíveis'}
                aria-hidden={isDuplicate || undefined}
                key={String(isDuplicate)}
              >
                {filters.map(({ label, value }) => {
                  const isSelected = activeFilter === value
                  return (
                    <span className="filter-marquee-item" key={value || 'all'}>
                      <span className="filter-marquee-separator" aria-hidden="true">/</span>
                      <button
                        type="button"
                        className={`filter-marquee-filter ${isSelected ? 'selected' : ''}`}
                        aria-pressed={isSelected}
                        tabIndex={isDuplicate ? -1 : undefined}
                        onClick={() => onSelect(isSelected ? '' : value)}
                      >
                        {label}
                      </button>
                    </span>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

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
