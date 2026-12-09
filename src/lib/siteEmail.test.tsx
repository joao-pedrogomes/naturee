import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import SiteContentProvider from '@/content/SiteContentProvider'
import { defaultContent } from '@/content/defaultContent'
import { withSiteEmail } from '@/lib/siteEmail'
import Privacy from '@/pages/Privacy'

describe('withSiteEmail', () => {
  it('leaves text without the token untouched', () => {
    expect(withSiteEmail('Sem e-mail aqui.', 'a@b.com')).toBe('Sem e-mail aqui.')
  })

  it('turns every token into a mailto link', () => {
    const { container } = render(<p>{withSiteEmail('Escreva para {email} ou {email}.', 'a@b.com')}</p>)
    expect(container.textContent).toBe('Escreva para a@b.com ou a@b.com.')
    expect(container.querySelectorAll('a[href="mailto:a@b.com"]')).toHaveLength(2)
  })
})

describe('Privacy page', () => {
  it('shows the e-mail configured in the admin and never a hard-coded address', () => {
    const content = { ...defaultContent, site: { ...defaultContent.site, email: 'configurado@exemplo.com' } }
    const { container } = render(
      <MemoryRouter>
        <SiteContentProvider content={content}>
          <Privacy />
        </SiteContentProvider>
      </MemoryRouter>,
    )
    expect(container.querySelectorAll('a[href="mailto:configurado@exemplo.com"]').length).toBeGreaterThanOrEqual(2)
    expect(container.textContent).not.toContain('{email}')
    expect(container.textContent).not.toMatch(/contato@/)
  })
})
