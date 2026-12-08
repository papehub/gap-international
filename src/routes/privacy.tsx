import { createFileRoute } from '@tanstack/react-router'
import { CompliancePage } from '@/components/compliance-page'
import { pageHead } from '@/page-head'

export const Route = createFileRoute('/privacy')({
  head: () => pageHead('/privacy', 'Privacy Policy | GAP International', 'How GAP International handles inquiry information, website requests and browser language preferences.'),
  component: () => <CompliancePage page="privacy" />,
})
