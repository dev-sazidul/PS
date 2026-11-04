"use client"

import { PageError } from "@/components/ui/primitives"

export default function SiteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <PageError message="Something went wrong while loading this page." onRetry={reset} />
}
