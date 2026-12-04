import { FreelaComplement } from './FreelaPage'
import ModePortfolio from '../components/ModePortfolio'
import DevComplement from '../components/DevComplement'
import type { Mode, Project } from '../types/project'

interface DevPageProps {
  mode: Mode
  onModeChange: (mode: Mode) => void
  projects: Project[]
}

export default function DevPage({ mode, onModeChange, projects }: DevPageProps) {
  return (
    <ModePortfolio
      mode={mode === 'freela' ? 'freela' : 'dev'}
      homePath="/dev"
      switchModes={['dev', 'freela']}
      onModeChange={onModeChange}
      projects={projects}
      complement={mode === 'freela' ? <FreelaComplement /> : <DevComplement projects={projects} />}
    />
  )
}