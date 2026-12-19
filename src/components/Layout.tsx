import type { ReactNode } from 'react'
import { ArrowDownToLine, ArrowUp, ArrowUpRight, Menu } from 'lucide-react'
import { profile } from '../content/profile'

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="text-link" href={href}>{children}<ArrowUpRight aria-hidden="true" /></a>
}

export function DownloadLink({ primary = false }: { primary?: boolean }) {
  return <a className={primary ? 'button primary' : 'button'} href="/resume.pdf" download="Deependra-Verma-Resume.pdf">
    <ArrowDownToLine aria-hidden="true" /> Download résumé
  </a>
}

const navigation = [
  ['/#projects', 'Work'],
  ['/#about', 'About'],
  ['/#contact', 'Contact'],
]

export function Layout({ children }: { children: ReactNode }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header" id="top">
      <div className="shell header-inner">
        <a className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">dv<span>.</span></span>
          <span>{profile.name}</span>
        </a>
        <nav className="desktop-nav" aria-label="Main">
          {navigation.map(([href, text]) => <a key={href} href={href}>{text}</a>)}
        </nav>
        <a className="button header-resume" href="/resume/">Résumé <ArrowUpRight aria-hidden="true" /></a>
        <details className="mobile-menu">
          <summary><Menu aria-hidden="true" />Menu</summary>
          <nav aria-label="Mobile">
            {navigation.map(([href, text]) => <a key={href} href={href}>{text}</a>)}
            <a href="/resume/">Résumé <ArrowUpRight aria-hidden="true" /></a>
          </nav>
        </details>
      </div>
    </header>
    {children}
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a className="brand" href="/"><span className="brand-mark" aria-hidden="true">dv<span>.</span></span>{profile.name}</a>
        <a className="text-link" href="#top">Back to top <ArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  </>
}
