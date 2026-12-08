import { createFileRoute } from '@tanstack/react-router'
import { ExpertisePage } from '@/components/expertise-page'
import { expertiseHead } from '@/expertise'

export const Route = createFileRoute('/expertise/advisory')({
  head: () => expertiseHead('advisory'),
  component: () => <ExpertisePage area="advisory" />,
})
