import { createFileRoute } from '@tanstack/react-router'
import { EditorialPage } from '@/components/editorial-page'
import { about } from '@/institutional-content'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: `${about.en.title} | GAP International` },
      { name: 'description', content: about.en.intro },
    ],
  }),
  component: () => <EditorialPage page="about" />,
})
