import { profile } from './profile'
import { projects, projectPath } from './projects'

export const routes = [
  { path: '/', title: `${profile.name} | ${profile.title}`, description: profile.pitch },
  ...projects.map(project => ({
    path: projectPath(project),
    title: `${project.name} case study | ${profile.name}`,
    description: project.description,
  })),
  { path: '/resume/', title: `Résumé | ${profile.name}`, description: profile.summary },
]
