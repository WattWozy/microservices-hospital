import { cn } from '@/lib/utils'

export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn('spinner', className)} role="status" aria-label="Loading">
      <span className="sr-only">Loading…</span>
    </div>
  )
}
