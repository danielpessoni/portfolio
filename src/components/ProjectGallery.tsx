import { useEffect, useRef, useState } from 'react'
import type { ReactNode, TouchEvent } from 'react'
import { useLocation } from 'react-router-dom'
import Icon from './Icon'
import Reveal from './Reveal'
import type { Project, ProjectGalleryProps } from '../types/project'

const MOBILE_PROJECT_SLIDE_WIDTH = 86
const MOBILE_PROJECT_SLIDE_INSET = (100 - MOBILE_PROJECT_SLIDE_WIDTH) / 2

interface MobileProjectCarouselProps {
  projects: Project[]
  renderProject: (project: Project, index: number) => ReactNode
  getProjectTitle: (project: Project) => string
}

function MobileProjectCarousel({ projects, renderProject, getProjectTitle }: MobileProjectCarouselProps) {
  const [slideIndex, setSlideIndex] = useState(projects.length > 1 ? 1 : 0)
  const [transitionEnabled, setTransitionEnabled] = useState(true)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const isSwiping = useRef(false)
  const isTransitioning = useRef(false)
  const ignoreClick = useRef(false)

  const slides = projects.length > 1
    ? [
        { project: projects[projects.length - 1], projectIndex: projects.length - 1, isClone: true },
        ...projects.map((project, projectIndex) => ({ project, projectIndex, isClone: false })),
        { project: projects[0], projectIndex: 0, isClone: true },
      ]
    : projects.map((project, projectIndex) => ({ project, projectIndex, isClone: false }))

  useEffect(() => {
    if (transitionEnabled) return

    const frame = window.requestAnimationFrame(() => {
      setTransitionEnabled(true)
      isTransitioning.current = false
    })
    return () => window.cancelAnimationFrame(frame)
  }, [slideIndex, transitionEnabled])

  function moveSlide(delta: number) {
    if (projects.length < 2 || isTransitioning.current) return
    isTransitioning.current = true
    setSlideIndex((current) => current + delta)
  }

  function handleTransitionEnd() {
    if (slideIndex === 0 || slideIndex === projects.length + 1) {
      setTransitionEnabled(false)
      setSlideIndex(slideIndex === 0 ? projects.length : 1)
      return
    }

    isTransitioning.current = false
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (!touchStart.current) return

    const deltaX = event.changedTouches[0].clientX - touchStart.current.x
    const deltaY = event.changedTouches[0].clientY - touchStart.current.y
    touchStart.current = null

    if (isSwiping.current && Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
      ignoreClick.current = true
      moveSlide(deltaX < 0 ? 1 : -1)
    }
    isSwiping.current = false
  }

  if (!projects.length) return null

  return (
    <div
      className="mobile-project-carousel"
      role="region"
      aria-label="Projetos"
      aria-roledescription="carrossel"
      tabIndex={projects.length > 1 ? 0 : undefined}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          moveSlide(1)
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          moveSlide(-1)
        }
      }}
      onTouchStart={(event) => {
        if (projects.length < 2) return
        touchStart.current = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY,
        }
        isSwiping.current = false
        ignoreClick.current = false
      }}
      onTouchMove={(event) => {
        if (!touchStart.current) return
        const deltaX = event.touches[0].clientX - touchStart.current.x
        const deltaY = event.touches[0].clientY - touchStart.current.y
        isSwiping.current = Math.abs(deltaX) > 10 && Math.abs(deltaX) > Math.abs(deltaY)
      }}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null
        isSwiping.current = false
      }}
      onClickCapture={(event) => {
        if (!ignoreClick.current) return
        event.preventDefault()
        event.stopPropagation()
        ignoreClick.current = false
      }}
    >
      <div
        className="mobile-project-carousel-track"
        style={{
          width: `${slides.length * MOBILE_PROJECT_SLIDE_WIDTH}%`,
          transform: `translateX(${(
            (MOBILE_PROJECT_SLIDE_INSET - slideIndex * MOBILE_PROJECT_SLIDE_WIDTH)
            / (slides.length * MOBILE_PROJECT_SLIDE_WIDTH)
          ) * 100}%)`,
          transition: transitionEnabled ? undefined : 'none',
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {slides.map(({ project, projectIndex, isClone }) => {
          const activeIndex = slideIndex === 0
            ? projects.length - 1
            : slideIndex === projects.length + 1
              ? 0
              : slideIndex - 1
          const isActive = !isClone && projectIndex === activeIndex

          return (
            <div
              className="mobile-project-slide"
              key={`${isClone ? 'clone-' : ''}${project.id}`}
              style={{ width: `${100 / slides.length}%` }}
              role="group"
              aria-roledescription="slide"
              aria-label={getProjectTitle(project)}
              aria-hidden={!isActive || undefined}
              inert={!isActive}
            >
              {renderProject(project, projectIndex)}
            </div>
          )
        })}
      </div>
    </div>
  )
}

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
  const getProjectTitle = (project: Project) => mode === 'dev' ? project.devTitle : project.freelaTitle

  function renderProjectCard(project: Project, index: number) {
    const title = getProjectTitle(project)
    const description = mode === 'dev' ? project.devDescription : project.freelaDescription

    return (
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
              <source media="(max-width: 720px)" srcSet={project.images.mobile} />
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
    )
  }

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
        <>
          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <Reveal key={project.id} delay={(index % 2) * 80}>
                {renderProjectCard(project, index)}
              </Reveal>
            ))}
          </div>
          <MobileProjectCarousel
            key={visibleProjects.map((project) => project.id).join('|')}
            projects={visibleProjects}
            renderProject={renderProjectCard}
            getProjectTitle={getProjectTitle}
          />
        </>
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
