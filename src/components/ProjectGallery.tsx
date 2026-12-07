import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Icon from './Icon'
import Reveal from './Reveal'
import type { Project, ProjectGalleryProps } from '../types/project'

export default function ProjectGallery({ projects, mode, activeFilter, onClearFilter }: ProjectGalleryProps) {
  const { pathname } = useLocation()
  const showRepositoryLinks = pathname === '/dev' && mode === 'dev'
  const [activeScope, setActiveScope] = useState('')
  const [previewProject, setPreviewProject] = useState<Project | null>(null)
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'mobile'>('desktop')
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)

  const scopes = [
    'Negócio local',
    'Loja física',
    'E-Commerce',
    'Produto digital',
    'Serviço',
  ]

  const visibleProjects = projects.filter((project) => {
    const matchesFilter = !activeFilter || (
      mode === 'dev'
        ? project.stacks.includes(activeFilter)
        : project.freelaScopes?.includes(activeFilter)
    )
    const matchesScope = mode !== 'freela' || !activeScope || project.freelaScope?.includes(activeScope)
    return matchesFilter && matchesScope
  })

  useEffect(() => {
    if (!previewProject) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewProject(null)
        openerRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [previewProject])

  function clearFilters() {
    setActiveScope('')
    onClearFilter()
  }

  function openPreview(project: Project, trigger: HTMLButtonElement) {
    openerRef.current = trigger
    setPreviewViewport('desktop')
    setPreviewProject(project)
  }

  function closePreview() {
    setPreviewProject(null)
    openerRef.current?.focus()
  }

  const hasFilters = Boolean(activeFilter || (mode === 'freela' && activeScope))

  return (
    <section className="projects-section section-wrap" id="projetos">
      <Reveal>
        <div className="section-heading projects-heading">
          <div>
            <span className="eyebrow">{mode === 'dev' ? 'PROJETOS SELECIONADOS' : 'TRABALHOS & SOLUÇÕES'}</span>
            <h2>
              {mode === 'dev'
                ? <>Do conceito ao<br />código publicado.</>
                : <>Projetos feitos para<br />gerar movimento.</>}
            </h2>
          </div>
          <p>
            {mode === 'dev'
              ? 'Uma seleção de experiências digitais construídas com cuidado técnico e foco em quem vai usar.'
              : 'Cada negócio tem uma história. Aqui estão algumas formas de transformá-la em uma experiência digital.'}
          </p>
        </div>
      </Reveal>

      <div className="gallery-toolbar">
        {mode === 'freela' && (
          <div className="gallery-controls">
            <label htmlFor="scope-filter">Filtrar por escopo</label>
            <select
              id="scope-filter"
              value={activeScope}
              onChange={(event) => setActiveScope(event.target.value)}
            >
              <option value="">Todos os escopos</option>
              {scopes.map((scope) => <option key={scope} value={scope}>{scope}</option>)}
            </select>
            {hasFilters && (
              <button className="clear-filter" type="button" onClick={clearFilters}>
                <span>Limpar filtros</span>
                <Icon name="close" size={13} />
              </button>
            )}
          </div>
        )}
        <p className="gallery-status" aria-live="polite">
          Exibindo <strong>{visibleProjects.length}</strong> de {projects.length} projetos
          {activeFilter ? ` · ${activeFilter}` : ''}
        </p>
      </div>

      {visibleProjects.length > 0 ? (
        <div className="project-grid">
          {visibleProjects.map((project, index) => {
            const title = mode === 'dev' ? project.devTitle : project.freelaTitle
            const description = mode === 'dev' ? project.devDescription : project.freelaDescription

            return (
              <Reveal key={project.id} delay={(index % 2) * 80}>
                <article className={`project-card project-card-${index + 1}`}>
                  <div className="project-frame">
                    <div className="project-frame-bar" aria-hidden="true">
                      <div className="frame-dots">
                        <span /><span /><span />
                      </div>
                      <span className="frame-index">0{index + 1}</span>
                    </div>
                    <div className="project-image">
                      <picture>
                        <source media="(max-width: 640px)" srcSet={project.images.mobile} />
                        <img src={project.images.desktop} alt={`Prévia de ${title}`} loading="lazy" />
                      </picture>
                      <div className="project-image-actions">
                        <button
                          type="button"
                          className="image-preview-btn"
                          onClick={(event) => openPreview(project, event.currentTarget)}
                          aria-label={`Ampliar prévia de ${title}`}
                        >
                          <Icon name="expand" size={16} />
                          <span>Prévia</span>
                        </button>
                        <a
                          className="image-open"
                          href={project.deployUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Abrir demonstração de ${title}`}
                        >
                          <Icon name="arrow-up-right" size={18} />
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="project-info">
                    <div className="project-title-line">
                      <div>
                        <span className="project-type">
                          {mode === 'dev' ? 'DESENVOLVIMENTO WEB' : project.freelaScope?.[0] || 'PROJETO'}
                        </span>
                        <h3>{title}</h3>
                      </div>
                    </div>
                    <p>{description}</p>

                    {mode === 'dev' ? (
                      <div className="tag-row">
                        {project.stacks.map((stack) => (
                          <span className="tech-tag" key={stack}>{stack}</span>
                        ))}
                      </div>
                    ) : (
                      project.freelaBenefits?.length ? (
                        <ul className="benefit-list">
                          {project.freelaBenefits.map((benefit) => (
                            <li key={benefit}>
                              <span className="benefit-icon" aria-hidden="true">
                                <Icon name="check" size={14} />
                              </span>
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null
                    )}

                    <div className="project-links">
                      {showRepositoryLinks && (
                        <a href={project.repoUrl} target="_blank" rel="noreferrer">
                          <Icon name="code" size={14} />
                          <span>Repositório</span>
                          <Icon name="arrow-up-right" size={14} className="link-arrow" />
                        </a>
                      )}
                      <a href={project.deployUrl} target="_blank" rel="noreferrer">
                        <span>Ver projeto</span>
                        <Icon name="arrow-up-right" size={14} className="link-arrow" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">
            <Icon name="search-empty" size={32} />
          </span>
          <h3>Nenhum projeto encontrado</h3>
          <p>Experimente remover um dos filtros para ver mais resultados.</p>
          <button type="button" className="button button-primary" onClick={clearFilters}>
            <span>Limpar filtros</span>
            <Icon name="arrow-up-right" size={16} />
          </button>
        </div>
      )}

      <div className="gallery-endnote">
        <Icon name="sparkle" size={14} className="endnote-icon" />
        <span>Feito com intenção, detalhe e parceria.</span>
      </div>

      {previewProject && (
        <div
          className="preview-modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) closePreview()
          }}
        >
          <div
            className="preview-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-modal-title"
          >
            <div className="preview-modal-header">
              <div>
                <span className="eyebrow">
                  {mode === 'dev' ? 'PRÉVIA DO PROJETO' : previewProject.freelaScope?.[0] || 'PROJETO'}
                </span>
                <h3 id="preview-modal-title">
                  {mode === 'dev' ? previewProject.devTitle : previewProject.freelaTitle}
                </h3>
              </div>
              <div className="preview-modal-controls">
                <div className="viewport-toggle" role="group" aria-label="Alternar visualização">
                  <button
                    type="button"
                    className={previewViewport === 'desktop' ? 'is-active' : ''}
                    aria-pressed={previewViewport === 'desktop'}
                    onClick={() => setPreviewViewport('desktop')}
                  >
                    <Icon name="monitor" size={15} />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    className={previewViewport === 'mobile' ? 'is-active' : ''}
                    aria-pressed={previewViewport === 'mobile'}
                    onClick={() => setPreviewViewport('mobile')}
                  >
                    <Icon name="smartphone" size={15} />
                    <span>Mobile</span>
                  </button>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="preview-close-btn"
                  aria-label="Fechar prévia"
                  onClick={closePreview}
                >
                  <Icon name="close" size={18} />
                </button>
              </div>
            </div>

            <div className={`preview-stage preview-stage-${previewViewport}`}>
              <img
                src={previewViewport === 'desktop' ? previewProject.images.desktop : previewProject.images.mobile}
                alt={`Captura ${previewViewport} de ${mode === 'dev' ? previewProject.devTitle : previewProject.freelaTitle}`}
              />
            </div>

            <div className="preview-modal-footer">
              <p>{mode === 'dev' ? previewProject.devDescription : previewProject.freelaDescription}</p>
              <div className="preview-modal-links">
                {showRepositoryLinks && (
                  <a className="button button-quiet" href={previewProject.repoUrl} target="_blank" rel="noreferrer">
                    <Icon name="code" size={15} />
                    <span>Repositório</span>
                  </a>
                )}
                <a className="button button-primary" href={previewProject.deployUrl} target="_blank" rel="noreferrer">
                  <span>Abrir projeto</span>
                  <Icon name="arrow-up-right" size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
