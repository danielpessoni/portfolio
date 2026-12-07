import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import type { Mode } from '../types/project'

interface HeaderProps {
  mode: Mode
  homePath: string
  switchModes?: Mode[]
  onModeChange?: (mode: Mode) => void
}

const modeLabels: Record<Mode, string> = { freela: 'Freela', dev: 'Dev', mkt: 'Mkt' }

export default function Header({ mode, homePath, switchModes, onModeChange }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let rafId = 0
    const updateScroll = () => {
      rafId = 0
      const y = window.scrollY
      setScrolled(y > 16)
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0)
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll)
    }

    updateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const secondAnchor = mode === 'mkt'
    ? { href: '#metodo', label: 'Método' }
    : mode === 'freela'
      ? { href: '#processo', label: 'Processo' }
      : null

  return (
    <>
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div
          className="header-progress"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
        <div className="header-inner">
          <Link
            className="brand"
            to={homePath}
            aria-label="Voltar ao início deste contexto"
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-mark">dp<span>.</span></span>
            <span className="brand-name">Soluções<span>Digitais</span></span>
          </Link>

          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#projetos">{mode === 'mkt' ? 'Formações' : 'Projetos'}</a>
            {secondAnchor && <a href={secondAnchor.href}>{secondAnchor.label}</a>}
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
          </nav>

          {switchModes && onModeChange && (
            <div className="mode-switch" role="group" aria-label="Alternar contexto">
              {switchModes.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={item === mode ? 'mode-active' : ''}
                  aria-pressed={item === mode}
                  onClick={() => onModeChange(item)}
                >
                  {modeLabels[item]}
                </button>
              ))}
            </div>
          )}

          <a
            className="header-cta"
            href="https://wa.me/?text=Ol%C3%A1%2C%20vamos%20conversar%20sobre%20um%20projeto%3F"
            target="_blank"
            rel="noreferrer"
            aria-label="Vamos conversar no WhatsApp"
          >
            <span>Vamos conversar</span>
            <Icon name="arrow-up-right" size={15} className="header-cta-icon" />
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Navegação mobile">
            <a href="#projetos" onClick={() => setMenuOpen(false)}>
              {mode === 'mkt' ? 'Formações' : 'Projetos'}
            </a>
            {secondAnchor && (
              <a href={secondAnchor.href} onClick={() => setMenuOpen(false)}>
                {secondAnchor.label}
              </a>
            )}
            <a href="#sobre" onClick={() => setMenuOpen(false)}>
              Sobre
            </a>
            <a href="#contato" onClick={() => setMenuOpen(false)}>
              Contato
            </a>
          </nav>
        )}
      </header>
    </>
  )
}
