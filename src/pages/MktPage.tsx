import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import FilterMarquee from '../components/FilterMarquee'
import AboutSection from '../components/AboutSection'
import Footer from '../components/Footer'
import type { Mode } from '../types/project'

interface MktPageProps {
  full?: boolean
  onModeChange?: (mode: Mode) => void
}

const focusAreas = ['Copywriting', 'Gestão de Ads', 'SEO / GEO', 'Criação de sites']

const credentials = [
  { area: 'Copywriting', title: 'Copywriting & conteúdo', kind: 'FORMAÇÃO / CERTIFICAÇÃO', description: 'Adicione aqui seus cursos, certificações e exemplos de escrita estratégica.', number: '01' },
  { area: 'Gestão de Ads', title: 'Mídia paga & performance', kind: 'FORMAÇÃO / CERTIFICAÇÃO', description: 'Apresente plataformas, formações e resultados que possam ser compartilhados.', number: '02' },
  { area: 'SEO / GEO', title: 'Busca orgânica & descoberta', kind: 'FORMAÇÃO / CERTIFICAÇÃO', description: 'Inclua seus estudos em SEO, conteúdo para mecanismos de busca e GEO.', number: '03' },
  { area: 'Criação de sites', title: 'Experiências que convertem', kind: 'PROJETOS / CASES', description: 'Mostre como conteúdo, experiência e estratégia se conectam em cada entrega.', number: '04' },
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
      <main>
        <Hero
          mode="mkt"
          eyebrow="ESTRATÉGIA • CONTEÚDO • PERFORMANCE"
          title="Marketing com intenção. Crescimento com direção."
          description="Estratégia digital que aproxima marcas das pessoas certas — com conteúdo relevante, mídia bem pensada e experiências que convidam à ação."
          action="Vamos falar de estratégia"
        />
        <FilterMarquee items={focusAreas} activeFilter={activeFilter} onSelect={setActiveFilter} mode="mkt" />
        <section className="credentials-section section-wrap" id="projetos">
          <div className="section-heading">
            <div><span className="eyebrow">REPERTÓRIO & CREDENCIAIS</span><h2>Estratégia que conecta<br />cada ponto da jornada.</h2></div>
            <p>Conteúdo, aquisição e experiência trabalham melhor juntos. Esta área está pronta para receber certificações e cases reais.</p>
          </div>
          <div className="credentials-grid">
            {visibleCredentials.map((item) => (
              <article className="credential-card" key={item.number}>
                <div className="credential-card-top"><span>{item.kind}</span><b>{item.number}</b></div>
                <div className="credential-graphic"><span className="credential-symbol">{item.number === '01' ? 'Aa' : item.number === '02' ? '↗' : item.number === '03' ? '⌕' : '✳'}</span><span className="credential-orbit" /></div>
                <span className="credential-area">{item.area}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="customize-label">PERSONALIZE COM SEUS DADOS</span>
              </article>
            ))}
          </div>
        </section>
        <section className="mkt-method section-wrap" id="metodo">
          <div className="section-heading">
            <div><span className="eyebrow">PENSAMENTO INTEGRADO</span><h2>Da descoberta à<br />próxima conversão.</h2></div>
            <p>Um bom plano começa ouvindo, transforma dados em escolhas e melhora com aprendizado contínuo.</p>
          </div>
          <div className="method-steps">
            {[
              ['01', 'Entender', 'Público, contexto e objetivo antes de escolher o canal.'],
              ['02', 'Posicionar', 'Uma proposta de valor clara e uma mensagem consistente.'],
              ['03', 'Ativar', 'Conteúdo e campanhas alinhados à intenção de cada pessoa.'],
              ['04', 'Aprender', 'Métricas úteis para ajustar, priorizar e crescer com confiança.'],
            ].map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </section>
        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}