import Icon from './Icon'
import Reveal from './Reveal'
import type { Mode } from '../types/project'
import getWhatsAppLink from '../utils/getWhatsAppLink'

// FOOTER SOCIAL LINKS: configure quais perfis aparecem em cada página selecionada.
const socialLinksByMode: Record<Mode, { linkedIn: boolean; gitHub: boolean }> = {
  freela: { linkedIn: true, gitHub: false },
  dev: { linkedIn: true, gitHub: true },
  mkt: { linkedIn: true, gitHub: false },
}

interface FooterProps {
  mode: Mode
}

export default function Footer({ mode }: FooterProps) {
  const { linkedIn: showLinkedIn, gitHub: showGitHub } = socialLinksByMode[mode]

  return (
    <footer className="site-footer" id="contato">
      <Reveal className="footer-cta section-wrap">
        <div>
          <span className="eyebrow">TEM UMA IDEIA?</span>
          <h2>Vamos fazer<br />algo incrível.</h2>
        </div>
        <a
          className="footer-contact"
          href={getWhatsAppLink(mode)}
          target="_blank"
          rel="noreferrer"
        >
          <span className="footer-contact-text">
            <Icon name="message" size={18} className="footer-contact-icon" />
            <span>Chamar no WhatsApp</span>
          </span>
          <b aria-hidden="true">
            <Icon name="arrow-up-right" size={18} />
          </b>
        </a>
      </Reveal>

      <div className="footer-bottom section-wrap">
        <a className="brand" href="#top" aria-label="Voltar ao topo da página">
          <span className="brand-mark">dp<span>.</span></span>
          <span className="brand-name">Soluções<span>Digitais</span></span>
        </a>
        <p>© {new Date().getFullYear()} — Feito com intenção.</p>
        {/* FOOTER SOCIAL LINKS: renderizados conforme o modo selecionado acima. */}
        <div className="social-links">
          {showLinkedIn && (
            <a href="https://www.linkedin.com/in/daniel-pessoni/" target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <Icon name="arrow-up-right" size={13} />
            </a>
          )}
          {showGitHub && (
            <a href="https://github.com/danielpessoni" target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <Icon name="arrow-up-right" size={13} />
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
