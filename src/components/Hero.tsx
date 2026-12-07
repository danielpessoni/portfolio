import type { CSSProperties } from 'react'
import Button from './Button'
import Icon from './Icon'
import getWhatsAppLink from '../utils/getWhatsAppLink'

interface HeroProps {
  mode: 'freela' | 'dev' | 'mkt'
  eyebrow: string
  title: string
  description: string
}

const badgeByMode = {
  freela: { label: 'FOCO', title: 'Ideias que viram experiências' },
  dev: { label: 'STACK', title: 'Arquitetura & interface limpa' },
  mkt: { label: 'DIREÇÃO', title: 'Conteúdo que gera ação' },
}

export default function Hero({ mode, eyebrow, title, description }: HeroProps) {
  const badge = badgeByMode[mode]

  return (
    <section className={`hero hero-${mode}`}>
      <div className="hero-copy">
        <div className="hero-eyebrow hero-stagger" style={{ '--stagger-index': 0 } as CSSProperties}>
          <span className="eyebrow-dot" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h1 className="hero-stagger" style={{ '--stagger-index': 1 } as CSSProperties}>{title}</h1>
        <p className="hero-lead hero-stagger" style={{ '--stagger-index': 2 } as CSSProperties}>{description}</p>
        <div className="hero-actions hero-stagger" style={{ '--stagger-index': 3 } as CSSProperties}>
          <Button href={getWhatsAppLink(mode)} target="_blank" rel="noreferrer">Chamar no WhatsApp</Button>
          <a className="text-link" href="#projetos">
            <span>{mode === 'mkt' ? 'Ver formações' : 'Conheça meu trabalho'}</span>
            <Icon name="arrow-down" size={15} className="text-link-icon" />
          </a>
        </div>
        <div className="hero-note hero-stagger" style={{ '--stagger-index': 4 } as CSSProperties}>
          <span className="availability-dot" aria-hidden="true" />
          <span>Disponível para novos projetos</span>
        </div>
      </div>

      <div className="hero-visual hero-stagger" style={{ '--stagger-index': 2 } as CSSProperties}>
        <div className="hero-glow" aria-hidden="true" />
        <div className="portrait-frame">
          <img src="/portrait.png" alt="Ilustração editorial de perfil profissional" />
          <div className="portrait-scrim" aria-hidden="true" />
          <div className="portrait-caption">
            <span>OLÁ, ME CHAMO</span>
            <strong>Daniel Pessoni</strong>
          </div>
        </div>
        <div className="hero-badge" aria-hidden="true">
          <span className="hero-badge-icon"><Icon name="sparkle" size={16} /></span>
          <div className="hero-badge-copy">
            <small>{badge.label}</small>
            <b>{badge.title}</b>
          </div>
        </div>
      </div>

      <div className="hero-index" aria-hidden="true"><span>01</span> / 04</div>
    </section>
  )
}
