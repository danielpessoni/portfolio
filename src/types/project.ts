export type Mode = 'freela' | 'dev' | 'mkt'

export interface Project {
  id: string
  active: boolean
  freelaTitle: string
  freelaDescription: string
  freelaScopes?: string[]
  freelaScope?: string[]
  freelaBenefits?: string[]
  devTitle: string
  devDescription: string
  stacks: string[]
  repoUrl: string
  deployUrl: string
  images: {
    desktop: string
    mobile: string
  }
}

export interface StackStat {
  stack: string
  count: number
  percentage: number
}

export interface ProjectGalleryProps {
  projects: Project[]
  mode: 'freela' | 'dev'
  activeFilter: string
  onClearFilter: () => void
}