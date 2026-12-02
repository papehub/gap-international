import { createFileRoute } from '@tanstack/react-router'
import { ExpertisePage } from '@/components/expertise-page'
import { expertiseHead } from '@/expertise'

export const Route = createFileRoute('/expertise/community')({
  head: () => expertiseHead('community'),
  component: () => <ExpertisePage area="community" />,
})
