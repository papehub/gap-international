import { createFileRoute } from '@tanstack/react-router'
import { EditorialPage } from '@/components/editorial-page'
import { aboutSummary } from '@/editorial-summaries'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: `${aboutSummary.title} | GAP International` },
      { name: 'description', content: aboutSummary.intro },
    ],
  }),
  component: () => <EditorialPage page="about" />,
})
