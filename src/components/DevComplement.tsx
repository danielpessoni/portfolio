import AccordionGrid from './AccordionGrid'
import Icon from './Icon'
import Reveal from './Reveal'
import StackChart from './StackChart'
import { getStackStats } from '../utils/getStackStats'
import type { Project } from '../types/project'

interface DevComplementProps {
  projects: Project[]
}

export default function DevComplement({ projects }: DevComplementProps) {
  return (
    <section className="dev-complement section-wrap" id="competencias">
      <Reveal>
        <div className="section-heading">
          <div>
            <span className="eyebrow">BASE TÉCNICA</span>
            <h2>Ferramentas para tirar ideias do papel.</h2>
          </div>
          <p>Experiência prática em interfaces, integrações e produtos web — com atenção à acessibilidade, performance e manutenção.</p>
        </div>
      </Reveal>

      <StackChart stats={getStackStats(projects)} />

      <AccordionGrid
        items={[
          { title: 'Frontend & interfaces', description: 'Componentes reutilizáveis, design responsivo, acessibilidade e interfaces orientadas a produto.', tags: ['React', 'TypeScript', 'CSS'] },
          { title: 'Integrações & automação', description: 'Conexão entre ferramentas e serviços para reduzir tarefas manuais e melhorar fluxos de trabalho.', tags: ['APIs REST', 'Node.js', 'Webhooks'] },
          { title: 'Qualidade & entrega', description: 'Código organizado, testes nos fluxos essenciais e publicação preparada para evoluir com o projeto.', tags: ['Git', 'Vite', 'CI/CD'] },
        ]}
      />

      <section className="dev-training" aria-labelledby="dev-training-title">
        <Reveal>
          <div className="section-heading">
            <div>
              <span className="eyebrow">FORMAÇÃO COMPLEMENTAR</span>
              <h2 id="dev-training-title">DevQuest — Frontend</h2>
            </div>
            <p>Formação concluída com mais de 80 horas de conteúdo teórico e prático em desenvolvimento frontend.</p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <article className="dev-training-card">
            <a
              className="dev-training-image"
              href="/certifications/DevQuest-frontend.jpg"
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir certificado de conclusão DevQuest Frontend"
            >
              <img src="/certifications/DevQuest-frontend.jpg" alt="Certificado de conclusão da formação DevQuest Frontend, com mais de 80 horas." loading="lazy" />
            </a>
            <div className="dev-training-copy">
              <span className="eyebrow">HTML · CSS · JAVASCRIPT · REACT · TYPESCRIPT</span>
              <p>Estudos da base web e de interfaces modernas, com projetos práticos ao longo da formação, incluindo aplicações desenvolvidas com React e TypeScript.</p>
              <a className="credential-link" href="/certifications/DevQuest-frontend.jpg" target="_blank" rel="noreferrer">
                <span>Ver documento</span>
                <Icon name="arrow-up-right" size={14} className="link-arrow" />
              </a>
            </div>
          </article>
        </Reveal>
      </section>
    </section>
  )
}
