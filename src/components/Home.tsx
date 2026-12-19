import { ArrowDown, ArrowRight, Copy } from 'lucide-react'
import { profile } from '../content/profile'
import { projectPath, projects } from '../content/projects'
import { DownloadLink, ExternalLink } from './Layout'
import { ProjectImage, SelectedWork } from './Work'

function Hero() {
  const flagship = projects[0]
  const currentRole = profile.experience[0]
  return <section id="home" className="shell hero">
    <div className="hero-copy">
      <p className="eyebrow role"><span aria-hidden="true" />{currentRole.title} at {currentRole.company}</p>
      <h1>Deependra <em>Verma</em></h1>
      <p className="hero-intro">{profile.pitch}</p>
      <div className="inline-actions hero-actions">
        <a href="#projects" className="button primary">View selected work <ArrowDown aria-hidden="true" /></a>
        <DownloadLink />
      </div>
      <div className="inline-actions socials">
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
      </div>
    </div>
    <a className="hero-preview" href={projectPath(flagship)}>
      <figure>
        <div className="hero-art"><ProjectImage image={flagship.screenshots![0]} priority /></div>
        <figcaption><strong>{flagship.name}</strong><span>Case study <ArrowRight aria-hidden="true" /></span></figcaption>
      </figure>
    </a>
  </section>
}

function About() {
  return <section className="section about-section" id="about" aria-labelledby="about-heading">
    <div className="shell">
      <div className="about-grid">
        <h2 id="about-heading">About me</h2>
        <p className="about-intro">{profile.about}</p>
      </div>
      <div className="profile-grid">
        <section aria-labelledby="experience-heading">
          <h3 id="experience-heading">Experience & education</h3>
          <ol className="timeline">
            {profile.experience.map(entry => <li key={entry.company}>
              <p className="eyebrow">{entry.period}</p><strong>{entry.title}</strong><span>{entry.company}</span>
            </li>)}
            {profile.education.map(entry => <li key={entry.school}>
              <p className="eyebrow">{entry.period}</p><strong>{entry.title}</strong><span>{entry.school}</span>
            </li>)}
          </ol>
          <a className="text-link" href="/resume/">View résumé <ArrowRight aria-hidden="true" /></a>
        </section>
        <section aria-labelledby="expertise-heading">
          <h3 id="expertise-heading">Technical expertise</h3>
          <dl className="skill-list">
            {profile.skills.map(group => <div key={group.label}><dt>{group.label}</dt><dd>{group.items.join(' · ')}</dd></div>)}
          </dl>
        </section>
      </div>
    </div>
  </section>
}

function Contact() {
  return <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
    <div className="shell contact-grid">
      <h2 id="contact-heading">Contact</h2>
      <div className="contact-content">
        <div className="email-row">
          <a className="email-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <button className="button" type="button" data-copy-email={profile.email} hidden><Copy aria-hidden="true" /> Copy email</button>
        </div>
        <p className="copy-status small" role="status" aria-live="polite"></p>
        <div className="inline-actions"><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><ExternalLink href={profile.github}>GitHub</ExternalLink></div>
      </div>
    </div>
  </section>
}

export function Home() {
  return <main id="main" tabIndex={-1}><Hero /><SelectedWork /><About /><Contact /></main>
}
