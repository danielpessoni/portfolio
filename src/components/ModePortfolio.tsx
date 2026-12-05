import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Mode, Project } from '../types/project'
import Header from './Header'
import Hero from './Hero'
import FilterMarquee from './FilterMarquee'
import ProjectGallery from './ProjectGallery'
import Footer from './Footer'
import AboutSection from './AboutSection'

interface ModePortfolioProps {
  mode: 'freela' | 'dev'
  homePath: string
  switchModes?: Mode[]
  onModeChange?: (mode: Mode) => void
  projects: Project[]
  complement: ReactNode
}

const heroCopy = {
  freela: {
    eyebrow: 'ESTRATÉGIA DIGITAL • DESIGN • DESENVOLVIMENTO',
    title: 'Seu próximo passo digital começa com uma boa ideia.',
    description: 'Crio experiências digitais claras e envolventes para marcas que querem crescer, se conectar e fazer acontecer.',
    action: 'Vamos conversar',
  },
  dev: {
    eyebrow: 'FRONTEND DEVELOPER • CREATIVE TECHNOLOGIST',
    title: 'Interfaces que parecem simples. Porque foram pensadas em cada detalhe.',
    description: 'Desenvolvimento web com boas decisões de arquitetura, atenção à experiência e código que acompanha a evolução do produto.',
    action: 'Iniciar um projeto',
  },
}

export default function ModePortfolio({ mode, homePath, switchModes, onModeChange, projects, complement }: ModePortfolioProps) {
  const [filterState, setFilterState] = useState<{ mode: 'freela' | 'dev'; value: string }>({ mode, value: '' })
  const activeFilter = filterState.mode === mode ? filterState.value : ''
  const filters = mode === 'dev'
    ? [...new Set(projects.flatMap((project) => project.stacks))]
    : [
        { label: 'Todos', value: '' },
        { label: 'E-commerce', value: 'E-commerce', clickable: projects.some((project) => project.freelaScopes?.includes('E-commerce')) },
        { label: 'Página de vendas', value: 'Página de vendas', clickable: projects.some((project) => project.freelaScopes?.includes('Página de vendas')) },
        { label: 'Site institucional', value: 'Site institucional', clickable: projects.some((project) => project.freelaScopes?.includes('Site institucional')) },
        { label: 'Automações', value: 'Automações', clickable: projects.some((project) => project.freelaScopes?.includes('Automações')) },
        { label: 'Bot de atendimento', value: 'Bot de atendimento', clickable: projects.some((project) => project.freelaScopes?.includes('Bot de atendimento')) },
      ]

  useEffect(() => {
    document.documentElement.dataset.theme = mode
  }, [mode])

  return (
    <div id="top" className={`portfolio-page theme-${mode}`}>
      <Header mode={mode} homePath={homePath} switchModes={switchModes} onModeChange={onModeChange} />
      <main id="conteudo-principal" tabIndex={-1}>
        <Hero mode={mode} {...heroCopy[mode]} />
        <FilterMarquee items={filters} activeFilter={activeFilter} onSelect={(value) => setFilterState({ mode, value })} mode={mode} />
        <ProjectGallery projects={projects} mode={mode} activeFilter={activeFilter} onClearFilter={() => setFilterState({ mode, value: '' })} />
        {complement}
        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}
