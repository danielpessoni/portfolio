import { useState } from 'react'
import { BrowserRouter, Navigate, useLocation } from 'react-router-dom'
import projectsData from './data/projects.json'
import { validateProjects } from './utils/validateProject'
import DevPage from './pages/DevPage'
import FreelaPage from './pages/FreelaPage'
import FullPage from './pages/FullPage'
import MktPage from './pages/MktPage'
import type { Mode } from './types/project'

const projects = validateProjects(projectsData)

function getDefaultMode(pathname: string): Mode {
  if (pathname === '/dev' || pathname === '/f') return 'dev'
  if (pathname === '/mkt') return 'mkt'
  return 'freela'
}

function PortfolioApp() {
  const { pathname } = useLocation()
  return <PortfolioRoute key={pathname} pathname={pathname} />
}

function PortfolioRoute({ pathname }: { pathname: string }) {
  const [mode, setMode] = useState<Mode>(() => getDefaultMode(pathname))

  if (pathname === '/dev') return <DevPage mode={mode} onModeChange={setMode} projects={projects} />
  if (pathname === '/mkt') return <MktPage />
  if (pathname === '/f') return <FullPage mode={mode} onModeChange={setMode} projects={projects} />
  if (pathname === '/') return <FreelaPage projects={projects} />
  return <Navigate to="/" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioApp />
    </BrowserRouter>
  )
}
