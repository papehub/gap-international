import { createFileRoute } from '@tanstack/react-router'
import { ExpertisePage } from '@/components/expertise-page'
import { expertiseHead } from '@/expertise'

export const Route = createFileRoute('/expertise/development')({
  head: () => expertiseHead('development'),
  component: () => <ExpertisePage area="development" />,
})
