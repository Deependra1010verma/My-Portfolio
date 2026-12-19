import './index.css'

async function enhancePage() {
  if (import.meta.env.DEV) {
    const { renderDev } = await import('./dev')
    await renderDev()
  }

  const copy = document.querySelector<HTMLButtonElement>('[data-copy-email]')
  const status = document.querySelector<HTMLElement>('.copy-status')
  if (copy && status && navigator.clipboard) {
    const email = copy.dataset.copyEmail ?? ''
    copy.hidden = false
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email)
        status.textContent = 'Email address copied.'
      } catch {
        status.textContent = 'Copy unavailable. You can select the email address above.'
      }
    })
  }

  const print = document.querySelector<HTMLButtonElement>('[data-print]')
  if (print) {
    print.hidden = false
    print.addEventListener('click', () => window.print())
  }

  const menu = document.querySelector<HTMLDetailsElement>('.mobile-menu')
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false }))
  menu?.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false
      menu.querySelector('summary')?.focus()
    }
  })
}

void enhancePage()
