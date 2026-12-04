import Reveal from './Reveal'

export default function AboutSection() {
  return (
    <section className="about-section section-wrap" id="sobre">
      <Reveal>
        <div className="about-kicker">
          <span className="eyebrow-dot" aria-hidden="true" />
          <span>UM POUCO SOBRE MIM</span>
        </div>
        <div className="about-content">
          <h2>Estratégia, tecnologia<br />e boas conversas.</h2>
          <div className="about-paragraphs">
            <p>Sou um profissional multidisciplinar que gosta de transformar ideias em experiências digitais úteis, bonitas e fáceis de usar.</p>
            <p>Este espaço reúne diferentes frentes do meu trabalho. Escolha um contexto e conheça soluções, projetos e processos com mais profundidade.</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
