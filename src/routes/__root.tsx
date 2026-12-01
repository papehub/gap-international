import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { SiteLayout } from '@/components/site-layout'
import css from '../site.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'GAP International | Executive Consulting' },
      { name: 'description', content: 'Strategic advisory, professional development and community learning from Senegal, with an international outlook.' },
      { name: 'theme-color', content: '#f7f2ea' },
    ],
    links: [{ rel: 'stylesheet', href: css }],
  }),
  component: () => <SiteLayout><Outlet /></SiteLayout>,
  shellComponent: Document,
})

function Document({ children }: { children: ReactNode }) {
  return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>
}
