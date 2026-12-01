import { createFileRoute } from '@tanstack/react-router'
import { EditorialPage } from '@/components/editorial-page'
import { impact } from '@/institutional-content'

export const Route = createFileRoute('/impact')({
  head: () => ({
    meta: [
      { title: `${impact.en.title} | GAP International` },
      { name: 'description', content: impact.en.intro },
    ],
  }),
  component: () => <EditorialPage page="impact" />,
})
