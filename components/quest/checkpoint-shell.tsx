'use client'

import { cn } from '@/lib/utils'

export function QuestButton({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled,
  className,
}: {
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit'
  variant?: 'primary' | 'ghost'
  disabled?: boolean
  className?: string
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-base font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'primary' &&
          'bg-accent text-accent-foreground hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        variant === 'ghost' &&
          'text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      {children}
    </button>
  )
}

export function CheckpointShell({
  index,
  name,
  title,
  intro,
  children,
  onContinue,
  onBack,
  continueLabel = 'Continue the climb',
}: {
  index: number
  name: string
  title: string
  intro: string
  children: React.ReactNode
  onContinue: () => void
  onBack?: () => void
  continueLabel?: string
}) {
  return (
    <section className="flex flex-col">
      <header className="mb-8 border-b border-border pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
          Checkpoint {index} — {name}
        </p>
        <h2 className="mt-3 font-serif text-4xl leading-[1.05] text-foreground text-balance sm:text-5xl">
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
          {intro}
        </p>
      </header>

      <div className="flex flex-col gap-7">{children}</div>

      <footer className="mt-10 flex items-center justify-between gap-4">
        {onBack ? (
          <QuestButton variant="ghost" onClick={onBack}>
            ← Back down
          </QuestButton>
        ) : (
          <span />
        )}
        <QuestButton onClick={onContinue}>
          {continueLabel}
          <span aria-hidden="true">→</span>
        </QuestButton>
      </footer>
    </section>
  )
}
