import AccordionGrid from './AccordionGrid'
import StackChart from './StackChart'
import { getStackStats } from '../utils/getStackStats'
import type { Project } from '../types/project'

interface DevComplementProps {
  projects: Project[]
}

export default function DevComplement({ projects }: DevComplementProps) {
  return (
    <section className="dev-complement section-wrap" id="competencias">
      <div className="section-heading">
        <div><span className="eyebrow">BASE TÉCNICA</span><h2>Ferramentas para tirar ideias do papel.</h2></div>
        <p>Experiência prática em interfaces, integrações e produtos web — com atenção à acessibilidade, performance e manutenção.</p>
      </div>
      <StackChart stats={getStackStats(projects)} />
      <AccordionGrid
        items={[
          { title: 'Frontend & interfaces', description: 'Componentes reutilizáveis, design responsivo, acessibilidade e interfaces orientadas a produto.', tags: ['React', 'TypeScript', 'CSS'] },
          { title: 'Integrações & automação', description: 'Conexão entre ferramentas e serviços para reduzir tarefas manuais e melhorar fluxos de trabalho.', tags: ['APIs REST', 'Node.js', 'Webhooks'] },
          { title: 'Qualidade & entrega', description: 'Código organizado, testes nos fluxos essenciais e publicação preparada para evoluir com o projeto.', tags: ['Git', 'Vite', 'CI/CD'] },
        ]}
      />
    </section>
  )
}
