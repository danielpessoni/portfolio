import { useEffect, useState } from 'react'
import AboutSection from '../components/AboutSection'
import FilterMarquee from '../components/FilterMarquee'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import type { Mode } from '../types/project'

interface MktPageProps {
  full?: boolean
  onModeChange?: (mode: Mode) => void
}

const focusAreas = ['Copywriting', 'SEO']

const credentials = [
  {
    area: 'Copywriting',
    title: 'Formação APL Experience',
    kind: 'CURSO CONCLUÍDO · 70 HORAS',
    description: 'Formação em copywriting com pesquisa de público, estruturas persuasivas e prática de anúncios, e-mails e páginas de vendas.',
    image: '/certifications/APL-Experience.jpg',
    imageAlt: 'Certificado de conclusão da Formação APL Experience, com 70 horas, concluída em 2022.',
    number: '01',
  },
  {
    area: 'SEO',
    title: 'Curso de SEO — Agência Mestre',
    kind: 'CURSO CONCLUÍDO',
    description: 'Estudos de SEO técnico e on-page, conteúdo, link building, métricas e Google Search Console.',
    image: '/certifications/AgMestre-SEO.jpg',
    imageAlt: 'Certificado de conclusão do Curso de SEO da Agência Mestre, emitido em 18 de fevereiro de 2026.',
    number: '02',
  },
]

export default function MktPage({ full = false, onModeChange }: MktPageProps) {
  const [activeFilter, setActiveFilter] = useState('')
  const visibleCredentials = credentials.filter((item) => !activeFilter || item.area === activeFilter)

  useEffect(() => {
    document.documentElement.dataset.theme = 'mkt'
  }, [])

  return (
    <div id="top" className="portfolio-page theme-mkt">
      <Header mode="mkt" homePath={full ? '/f' : '/mkt'} switchModes={full ? ['dev', 'freela', 'mkt'] : undefined} onModeChange={onModeChange} />
      <main id="conteudo-principal" tabIndex={-1}>
        <Hero
          mode="mkt"
          eyebrow="ESTRATÉGIA • CONTEÚDO • PERFORMANCE"
          title="Marketing com intenção. Crescimento com direção."
          description="Estratégia digital que aproxima marcas das pessoas certas — com conteúdo relevante, mídia bem pensada e experiências que convidam à ação."
          action="Vamos falar de estratégia"
        />
        <FilterMarquee items={focusAreas} activeFilter={activeFilter} onSelect={setActiveFilter} mode="mkt" />

        <section className="credentials-section section-wrap" id="projetos">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">CURSOS & FORMAÇÃO COMPLEMENTAR</span>
                <h2>Estudos em conteúdo<br />e busca orgânica.</h2>
              </div>
              <p>Formações concluídas e seus temas de estudo, apresentados como cursos — não como certificações profissionais.</p>
            </div>
          </Reveal>

          <div className="credentials-grid">
            {visibleCredentials.map((item, index) => (
              <Reveal key={item.number} delay={index * 80}>
                <article className="credential-card">
                  <div className="credential-card-top">
                    <span>{item.kind}</span>
                    <b>{item.number}</b>
                  </div>
                  <a
                    className="credential-graphic credential-image-link"
                    href={item.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Abrir documento: ${item.title}`}
                  >
                    <img src={item.image} alt={item.imageAlt} loading="lazy" />
                  </a>
                  <span className="credential-area">{item.area}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a className="credential-link" href={item.image} target="_blank" rel="noreferrer">
                    <span>Ver documento</span>
                    <Icon name="arrow-up-right" size={14} className="link-arrow" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mkt-method section-wrap" id="metodo">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">PENSAMENTO INTEGRADO</span>
                <h2>Da descoberta à<br />próxima conversão.</h2>
              </div>
              <p>Um bom plano começa ouvindo, transforma dados em escolhas e melhora com aprendizado contínuo.</p>
            </div>
          </Reveal>

          <div className="method-steps">
            {[
              ['01', 'Entender', 'Público, contexto e objetivo antes de escolher o canal.'],
              ['02', 'Posicionar', 'Uma proposta de valor clara e uma mensagem consistente.'],
              ['03', 'Ativar', 'Conteúdo e campanhas alinhados à intenção de cada pessoa.'],
              ['04', 'Aprender', 'Métricas úteis para ajustar, priorizar e crescer com confiança.'],
            ].map(([number, title, description], index) => (
              <Reveal key={number} delay={index * 65}>
                <article>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}
