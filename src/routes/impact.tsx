import { createFileRoute } from '@tanstack/react-router'
import { EditorialPage } from '@/components/editorial-page'
import { impactSummary } from '@/editorial-summaries'

export const Route = createFileRoute('/impact')({
  head: () => ({
    meta: [
      { title: `${impactSummary.title} | GAP International` },
      { name: 'description', content: impactSummary.intro },
    ],
  }),
  component: () => <EditorialPage page="impact" />,
})
