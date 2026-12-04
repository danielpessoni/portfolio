import { FreelaComplement } from './FreelaPage'
import ModePortfolio from '../components/ModePortfolio'
import MktPage from './MktPage'
import DevComplement from '../components/DevComplement'
import type { Mode, Project } from '../types/project'

interface FullPageProps {
  mode: Mode
  onModeChange: (mode: Mode) => void
  projects: Project[]
}

export default function FullPage({ mode, onModeChange, projects }: FullPageProps) {
  if (mode === 'mkt') return <MktPage full onModeChange={onModeChange} />

  return (
    <ModePortfolio
      mode={mode}
      homePath="/f"
      switchModes={['dev', 'freela', 'mkt']}
      onModeChange={onModeChange}
      projects={projects}
      complement={mode === 'freela' ? <FreelaComplement /> : <DevComplement projects={projects} />}
    />
  )
}