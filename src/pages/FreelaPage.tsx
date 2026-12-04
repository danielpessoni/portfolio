import Carousel from '../components/Carousel'
import ModePortfolio from '../components/ModePortfolio'
import type { Project } from '../types/project'

interface FreelaPageProps {
  projects: Project[]
}

const processSteps = [
  { eyebrow: 'PRIMEIRO CONTATO', title: 'Uma conversa sem complicação.', description: 'Entendo o momento do seu negócio, os desafios e o que você gostaria de alcançar.' },
  { eyebrow: 'IMERSÃO & PLANO', title: 'Um caminho feito para você.', description: 'Organizo prioridades, referências e funcionalidades em uma proposta clara.' },
  { eyebrow: 'DESIGN & CONSTRUÇÃO', title: 'A ideia ganha forma.', description: 'Desenvolvo a experiência com checkpoints para você acompanhar cada etapa.' },
  { eyebrow: 'LANÇAMENTO & CUIDADO', title: 'Pronto para o próximo passo.', description: 'Publicamos, revisamos os detalhes e deixamos tudo preparado para evoluir.' },
]

export function FreelaComplement() {
  return (
    <section className="freela-complement section-wrap" id="processo">
      <div className="section-heading">
        <div><span className="eyebrow">DO PRIMEIRO OI AO LANÇAMENTO</span><h2>Um processo leve.<br />Um resultado com intenção.</h2></div>
        <p>Você acompanha tudo de perto, entende cada decisão e sabe exatamente qual é o próximo passo.</p>
      </div>
      <div className="process-layout">
        <Carousel items={processSteps} />
        <div className="promise-card"><span className="promise-mark">✳</span><span className="eyebrow">PARCERIA DE VERDADE</span><h3>Seu negócio no centro de cada decisão.</h3><p>Estratégia, design e desenvolvimento trabalham juntos para criar algo útil para você e para quem você atende.</p><a href="#contato">Vamos conversar <span>↗</span></a></div>
      </div>
    </section>
  )
}

export default function FreelaPage({ projects }: FreelaPageProps) {
  return <ModePortfolio mode="freela" homePath="/" projects={projects} complement={<FreelaComplement />} />
}