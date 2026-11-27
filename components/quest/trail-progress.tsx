'use client'

import { CHECKPOINT_LABELS, TOTAL_CHECKPOINTS } from '@/lib/quest'

export function TrailProgress({
  current,
  total = TOTAL_CHECKPOINTS,
}: {
  current: number
  total?: number
}) {
  const cappedStep = Math.max(0, Math.min(total, current))

  const label =
    current === 0
      ? 'The trailhead'
      : current > total
        ? 'Summit reached'
        : `Checkpoint ${current} of ${total} — ${CHECKPOINT_LABELS[current - 1]}`

  return (
    <div className="w-full">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          The Mountain Quest
        </span>
        <span className="font-serif text-sm text-primary">{label}</span>
      </div>

      <div className="relative flex items-center justify-between py-2">
        {/* Background track */}
        <div className="absolute left-0 top-1/2 -z-10 h-[2px] w-full -translate-y-1/2 bg-muted-foreground/20" />
        
        {/* Active track */}
        <div 
          className="absolute left-0 top-1/2 -z-10 h-[2px] -translate-y-1/2 bg-accent transition-all duration-700 ease-out"
          style={{ width: `${total === 0 ? 0 : (cappedStep / total) * 100}%` }}
        />

        {/* Checkpoints */}
        {Array.from({ length: total + 1 }).map((_, i) => {
          const isReached = i <= cappedStep
          const isCurrent = i === cappedStep
          
          return (
            <div key={i} className="relative flex flex-col items-center">
              <div 
                className={`flex h-[14px] w-[14px] items-center justify-center rounded-full border-2 transition-all duration-500 ${
                  isCurrent 
                    ? 'border-accent bg-background ring-4 ring-accent/20 scale-110' 
                    : isReached 
                      ? 'border-accent bg-accent' 
                      : 'border-muted-foreground/30 bg-background'
                }`}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
