import type { Project, StackStat } from '../types/project'

export function getStackStats(projects: Project[]): StackStat[] {
  const counts = new Map<string, number>()

  for (const project of projects) {
    for (const stack of new Set(project.stacks)) {
      counts.set(stack, (counts.get(stack) ?? 0) + 1)
    }
  }

  return [...counts.entries()]
    .map(([stack, count]) => ({
      stack,
      count,
      percentage: projects.length === 0 ? 0 : Math.round((count / projects.length) * 100),
    }))
    .sort((a, b) => b.count - a.count || a.stack.localeCompare(b.stack))
}