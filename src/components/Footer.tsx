import Icon from './Icon'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer className="site-footer" id="contato">
      <Reveal className="footer-cta section-wrap">
        <div>
          <span className="eyebrow">TEM UMA IDEIA?</span>
          <h2>Vamos fazer<br />algo incrível.</h2>
        </div>
        <a
          className="footer-contact"
          href="https://wa.me/?text=Ol%C3%A1%2C%20quero%20conversar%20sobre%20um%20projeto."
          target="_blank"
          rel="noreferrer"
        >
          <span className="footer-contact-text">
            <Icon name="message" size={18} className="footer-contact-icon" />
            <span>Conte um pouco sobre o seu projeto</span>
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
        <div className="social-links">
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            <Icon name="arrow-up-right" size={13} />
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <Icon name="arrow-up-right" size={13} />
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            <span>Instagram</span>
            <Icon name="arrow-up-right" size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
