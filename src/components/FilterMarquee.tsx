import Icon from './Icon'

interface FilterMarqueeProps {
  items: string[] | Array<{ label: string; value: string; clickable?: boolean }>
  activeFilter: string
  onSelect: (item: string) => void
  mode: 'freela' | 'dev' | 'mkt'
}

export default function FilterMarquee({ items, activeFilter, onSelect, mode }: FilterMarqueeProps) {
  if (mode !== 'mkt') {
    const filters = typeof items[0] === 'string'
      ? [{ label: 'Todos', value: '' }, ...(items as string[]).map((item) => ({ label: item, value: item, clickable: true }))]
      : items as Array<{ label: string; value: string; clickable?: boolean }>

    return (
      <section
        className={`filter-strip filter-strip-${mode}`}
        aria-label={mode === 'dev' ? 'Filtrar projetos por tecnologia' : 'Filtrar projetos por área de atuação'}
      >
        <div className="filter-marquee-viewport">
          <div className="filter-marquee-track">
            {[0, 1, 2, 3, 4, 5].map((copyIndex) => (
              <div
                className="filter-marquee-group"
                role={copyIndex === 0 ? 'group' : undefined}
                aria-label={copyIndex === 0 ? 'Filtros disponíveis' : undefined}
                aria-hidden={copyIndex === 0 ? undefined : true}
                key={copyIndex}
              >
                {filters.map(({ label, value, clickable = true }) => {
                  const isSelected = activeFilter === value
                  return (
                    <span className="filter-marquee-item" key={value || 'all'}>
                      <span className="filter-marquee-separator" aria-hidden="true">/</span>
                      {clickable ? (
                        <button
                          type="button"
                          className={`filter-marquee-filter ${isSelected ? 'selected' : ''}`}
                          aria-pressed={isSelected}
                          tabIndex={copyIndex === 0 ? undefined : -1}
                          onClick={() => onSelect(isSelected ? '' : value)}
                        >
                          {label}
                        </button>
                      ) : (
                        <span className="filter-marquee-filter filter-marquee-static" aria-hidden={copyIndex === 0 ? undefined : true}>
                          {label}
                        </span>
                      )}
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
          const label = typeof item === 'string' ? item : item.label
          const isSelected = activeFilter === label
          return (
            <button
              type="button"
              key={label}
              className={`filter-chip ${isSelected ? 'selected' : ''}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(isSelected ? '' : label)}
            >
              <span>{label}</span>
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
