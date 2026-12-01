import { pageHead } from '@/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { EditorialPage } from '@/components/editorial-page'
import { impactSummary } from '@/editorial-summaries'

export const Route = createFileRoute('/impact')({
  head: () => pageHead('/impact', `Impact | ${impactSummary.title} | GAP International`, impactSummary.intro),
  component: () => <EditorialPage page="impact" />,
})
