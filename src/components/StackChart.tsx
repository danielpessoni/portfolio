import type { CSSProperties } from 'react'
import Reveal from './Reveal'
import type { StackStat } from '../types/project'

interface StackChartProps {
  stats: StackStat[]
}

export default function StackChart({ stats }: StackChartProps) {
  return (
    <Reveal className="stack-chart">
      <div className="chart-heading">
        <div>
          <span className="eyebrow">STACK EM USO</span>
          <h3>Tecnologias nos projetos</h3>
        </div>
        <span className="chart-total">
          {stats.length.toString().padStart(2, '0')} <small>TECNOLOGIAS</small>
        </span>
      </div>

      {stats.length ? (
        <div className="chart-list">
          {stats.map((stat, index) => (
            <div className="chart-row" key={stat.stack}>
              <span className="chart-name">{stat.stack}</span>
              <div className="chart-track" role="presentation">
                <span
                  className="chart-bar-fill"
                  style={
                    {
                      '--bar-scale': Math.max(0.04, stat.percentage / 100),
                      '--bar-delay': `${index * 45}ms`,
                    } as CSSProperties
                  }
                />
              </div>
              <span className="chart-count">
                {stat.percentage}% <small>({stat.count})</small>
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="chart-empty">Adicione projetos ativos para visualizar as tecnologias.</p>
      )}

      <p className="chart-footnote">Frequência calculada automaticamente a partir dos projetos ativos.</p>
    </Reveal>
  )
}
