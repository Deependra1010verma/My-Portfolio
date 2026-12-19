import { renderToStaticMarkup } from 'react-dom/server'
import { App } from './App'
import { routes } from './content/routes'
import { profile } from './content/profile'
import { projects, sourceUrl } from './content/projects'

export const siteUrl = profile.url
export const pages = [
  ...routes.map(({ path, title, description }) => ({ path, title, description, index: true })),
  { path: '/404.html', title: `Page not found | ${profile.name}`, description: 'This portfolio page could not be found.', index: false },
]

export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: profile.url,
  jobTitle: 'Software Engineer',
  sameAs: [profile.github, profile.linkedin],
  alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education[0].school },
}

export function render(path: string) {
  // React puts eager image preloads ahead of the document content. The in-body image
  // already declares its priority, so the HTML generator only needs the page markup.
  return renderToStaticMarkup(<App path={path} />)
}

export function resumeText() {
  return [
    profile.name, 'Software Developer | Full-Stack Engineer',
    profile.email, profile.github, profile.linkedin, profile.url, '',
    'SUMMARY', profile.summary, '',
    'EXPERIENCE', ...profile.experience.map(role => `${role.title} | ${role.company} | ${role.period}`), '',
    'PROJECTS', ...projects.flatMap(project => [
      `${project.name} | ${project.stack.join(', ')}`,
      sourceUrl(project), ...project.resume.map(bullet => `- ${bullet}`), '',
    ]),
    'TECHNICAL SKILLS', ...profile.skills.map(skill => `${skill.label}: ${skill.items.join(', ')}`), '',
    'EDUCATION', profile.education[0].title,
    `${profile.education[0].school} | ${profile.education[0].period}`, '',
  ].join('\n')
}
