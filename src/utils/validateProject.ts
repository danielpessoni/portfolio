import type { Project } from '../types/project'

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

export function isCompleteProject(value: unknown): value is Project {
  if (typeof value !== 'object' || value === null) return false

  const project = value as Partial<Project>
  return project.active === true
    && isNonEmptyString(project.freelaTitle)
    && isNonEmptyString(project.freelaDescription)
    && isNonEmptyString(project.devTitle)
    && isNonEmptyString(project.devDescription)
    && Array.isArray(project.stacks)
    && project.stacks.length > 0
    && project.stacks.every(isNonEmptyString)
    && isNonEmptyString(project.repoUrl)
    && isNonEmptyString(project.deployUrl)
    && typeof project.images === 'object'
    && project.images !== null
    && isNonEmptyString(project.images.desktop)
    && isNonEmptyString(project.images.mobile)
}

export function validateProjects(value: unknown): Project[] {
  if (!Array.isArray(value)) return []
  return value.filter(isCompleteProject)
}