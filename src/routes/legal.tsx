import { createFileRoute } from '@tanstack/react-router'
import { CompliancePage } from '@/components/compliance-page'
import { pageHead } from '@/page-head'

export const Route = createFileRoute('/legal')({
  head: () => pageHead('/legal', 'Legal Notice | GAP International', 'Publisher, business registration and hosting information for GAP International.'),
  component: () => <CompliancePage page="legal" />,
})
