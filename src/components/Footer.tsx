export default function Footer() {
  return (
    <footer className="site-footer" id="contato">
      <div className="footer-cta section-wrap">
        <div><span className="eyebrow">TEM UMA IDEIA?</span><h2>Vamos fazer<br />algo incrível.</h2></div>
        <a className="footer-contact" href="https://wa.me/?text=Ol%C3%A1%2C%20quero%20conversar%20sobre%20um%20projeto." target="_blank" rel="noreferrer">
          <span>Conte um pouco sobre o seu projeto</span><b aria-hidden="true">↗</b>
        </a>
      </div>
      <div className="footer-bottom section-wrap">
        <a className="brand" href="#top"><span className="brand-mark">d<span>.</span></span><span className="brand-name">digital<span>studio</span></span></a>
        <p>© {new Date().getFullYear()} — Feito com intenção.</p>
        <div className="social-links">
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
      </div>
    </footer>
  )
}