import Button from './Button'

interface HeroProps {
  mode: 'freela' | 'dev' | 'mkt'
  eyebrow: string
  title: string
  description: string
  action: string
}

export default function Hero({ mode, eyebrow, title, description, action }: HeroProps) {
  return (
    <section className={`hero hero-${mode}`}>
      <div className="hero-copy">
        <div className="hero-eyebrow"><span className="eyebrow-dot" />{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="hero-actions">
          <Button href="#contato">{action}</Button>
          <a className="text-link" href="#projetos">Conheça meu trabalho <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-note"><span className="availability-dot" /> Disponível para novos projetos</div>
      </div>
      <div className="hero-visual">
        <div className="portrait-frame">
          <img src="/portrait.svg" alt="Ilustração abstrata de perfil" />
          <div className="portrait-caption"><span>OLÁ, EU SOU</span><strong>CRIATIVIDADE EM MOVIMENTO</strong></div>
        </div>
        <div className="hero-sticker"><span>✳</span><b>IDEIAS<br />QUE VIRAM<br />EXPERIÊNCIAS</b></div>
        <span className="hero-orbit orbit-one" />
        <span className="hero-orbit orbit-two" />
      </div>
      <div className="hero-index"><span>01</span> / 04</div>
    </section>
  )
}