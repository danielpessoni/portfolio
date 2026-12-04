import { Link } from 'react-router-dom'
import type { Mode } from '../types/project'

interface HeaderProps {
  mode: Mode
  homePath: string
  switchModes?: Mode[]
  onModeChange?: (mode: Mode) => void
}

const modeLabels: Record<Mode, string> = { freela: 'Freela', dev: 'Dev', mkt: 'Mkt' }

export default function Header({ mode, homePath, switchModes, onModeChange }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to={homePath} aria-label="Voltar ao início deste contexto">
          <span className="brand-mark">d<span>.</span></span>
          <span className="brand-name">digital<span>studio</span></span>
        </Link>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
        {switchModes && onModeChange && (
          <div className="mode-switch" aria-label="Alternar contexto">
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
        <a className="header-cta" href="https://wa.me/?text=Ol%C3%A1%2C%20vamos%20conversar%20sobre%20um%20projeto%3F" target="_blank" rel="noreferrer">
          Vamos conversar <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}