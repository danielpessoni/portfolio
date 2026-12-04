import { useMemo, useState } from 'react'
import type { ProjectGalleryProps } from '../types/project'

export default function ProjectGallery({ projects, mode, activeFilter, onClearFilter }: ProjectGalleryProps) {
  const [activeNiche, setActiveNiche] = useState('')
  const niches = useMemo(() => [...new Set(projects.map((project) => project.freelaNiche || 'Outros'))], [projects])
  const visibleProjects = projects.filter((project) => {
    const matchesFilter = !activeFilter || (mode === 'dev' ? project.stacks.includes(activeFilter) : project.freelaScopes?.includes(activeFilter))
    const matchesNiche = mode !== 'freela' || !activeNiche || (project.freelaNiche || 'Outros') === activeNiche
    return matchesFilter && matchesNiche
  })

  function clearFilters() {
    setActiveNiche('')
    onClearFilter()
  }

  return (
    <section className="projects-section section-wrap" id="projetos">
      <div className="section-heading projects-heading">
        <div><span className="eyebrow">{mode === 'dev' ? 'PROJETOS SELECIONADOS' : 'TRABALHOS & SOLUÇÕES'}</span><h2>{mode === 'dev' ? <>Do conceito ao<br />código publicado.</> : <>Projetos feitos para<br />gerar movimento.</>}</h2></div>
        <p>{mode === 'dev' ? 'Uma seleção de experiências digitais construídas com cuidado técnico e foco em quem vai usar.' : 'Cada negócio tem uma história. Aqui estão algumas formas de transformá-la em uma experiência digital.'}</p>
      </div>
      {mode === 'freela' && (
        <div className="gallery-controls">
          <label htmlFor="niche-filter">Filtrar por nicho</label>
          <select id="niche-filter" value={activeNiche} onChange={(event) => setActiveNiche(event.target.value)}>
            <option value="">Todos os nichos</option>
            {niches.map((niche) => <option key={niche} value={niche}>{niche}</option>)}
          </select>
          {(activeFilter || activeNiche) && <button className="clear-filter" type="button" onClick={clearFilters}>Limpar filtros ×</button>}
        </div>
      )}
      {visibleProjects.length > 0 ? (
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article className={`project-card project-card-${index + 1}`} key={project.id}>
              <div className="project-image">
                <picture>
                  <source media="(max-width: 640px)" srcSet={project.images.mobile} />
                  <img src={project.images.desktop} alt={`Prévia de ${mode === 'dev' ? project.devTitle : project.freelaTitle}`} loading="lazy" />
                </picture>
                <span className="project-number">0{index + 1}</span>
                <a className="image-open" href={project.deployUrl} target="_blank" rel="noreferrer" aria-label="Abrir demonstração">↗</a>
              </div>
              <div className="project-info">
                <div className="project-title-line">
                  <div><span className="project-type">{mode === 'dev' ? 'DESENVOLVIMENTO WEB' : project.freelaNiche || 'PROJETO'}</span><h3>{mode === 'dev' ? project.devTitle : project.freelaTitle}</h3></div>
                  <span className="project-arrow" aria-hidden="true">↗</span>
                </div>
                <p>{mode === 'dev' ? project.devDescription : project.freelaDescription}</p>
                {mode === 'dev' ? (
                  <div className="tag-row">{project.stacks.map((stack) => <span className="tech-tag" key={stack}>{stack}</span>)}</div>
                ) : (
                  project.freelaBenefits?.length
                    ? <ul className="benefit-list">{project.freelaBenefits.map((benefit) => <li key={benefit}><span>✓</span>{benefit}</li>)}</ul>
                    : null
                )}
                <div className="project-links">
                  {mode === 'dev' && <a href={project.repoUrl} target="_blank" rel="noreferrer">Repositório <span>↗</span></a>}
                  <a href={project.deployUrl} target="_blank" rel="noreferrer">Ver projeto <span>↗</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>◌</span><h3>Nenhum projeto encontrado</h3><p>Experimente remover um dos filtros para ver mais resultados.</p>
          <button type="button" className="button button-primary" onClick={clearFilters}>Limpar filtros <span>↗</span></button>
        </div>
      )}
      <div className="gallery-endnote"><span>★</span> Feito com intenção, detalhe e parceria.</div>
    </section>
  )
}