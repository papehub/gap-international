import { pageHead } from '@/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { EditorialPage } from '@/components/editorial-page'
import { aboutSummary } from '@/editorial-summaries'

export const Route = createFileRoute('/about')({
  head: () => pageHead('/about', 'About GAP International | Professional expertise. Human purpose.', aboutSummary.intro),
  component: () => <EditorialPage page="about" />,
})
