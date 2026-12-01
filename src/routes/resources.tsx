import { createFileRoute } from '@tanstack/react-router'
import { resourcesSummary } from '@/editorial-summaries'
import { ResourcesPage } from '@/components/resources-page'

export const Route = createFileRoute('/resources')({
  head: () => ({
    meta: [
      { title: 'Insights & Resources | GAP International' },
      { name: 'description', content: resourcesSummary.intro },
    ],
  }),
  component: ResourcesPage,
})
