import { pageHead } from '@/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { resourcesSummary } from '@/editorial-summaries'
import { ResourcesPage } from '@/components/resources-page'

export const Route = createFileRoute('/resources')({
  head: () => pageHead('/resources', 'Insights & Resources | GAP International', resourcesSummary.intro),
  component: ResourcesPage,
})
