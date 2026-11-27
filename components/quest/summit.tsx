'use client'

import { useState } from 'react'
import { QUEST_CONFIG, type QuestData } from '@/lib/quest'
import { QuestButton } from './checkpoint-shell'

export function Summit({
  data,
  update,
  onConfirm,
  onBack,
  submitting = false,
}: {
  data: QuestData
  update: <K extends keyof QuestData>(key: K, value: QuestData[K]) => void
  onConfirm: () => void
  onBack: () => void
  bookedSlots?: Record<string, number>
  submitting?: boolean
}) {
  const [error, setError] = useState('')

  function handleConfirm() {
    if (!data.slot_date) update('slot_date', 'Google Sheet')
    if (!data.slot_time) update('slot_time', 'Google Sheet')
    setError('')
    onConfirm()
  }

  const sheetUrl = QUEST_CONFIG.googleSheetUrl

  return (
    <section className="flex flex-col">
      <header className="mb-8 border-b border-border pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
          Checkpoint 6 — Unlock the Summit
        </p>
        <h2 className="mt-3 font-serif text-4xl leading-[1.05] text-foreground text-balance sm:text-5xl">
          The Final Summit
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
          You&apos;ve completed the climb through data — but every quest has a final
          summit, and this one waits for you in person. The last checkpoint unlocks
          at {QUEST_CONFIG.summitLocation}, where you&apos;ll complete the expedition
          and step into the final challenge.
        </p>
      </header>

      {/* Google Sheets Reservation Block */}
      <div className="mb-8 rounded-xl border border-accent/40 bg-accent/5 p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="font-serif text-2xl text-foreground">
              Step 1: Reserve Your Slot in Google Sheets
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              To choose your preferred date and time block for visiting {QUEST_CONFIG.summitLocation}, please open our official reservation sheet and fill in your slot details:
            </p>
          </div>

          <div className="pt-2">
            <a
              href={sheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (!data.slot_date) update('slot_date', 'Google Sheet')
                if (!data.slot_time) update('slot_time', 'Google Sheet')
              }}
              className="inline-flex items-center gap-2.5 rounded-lg bg-accent px-6 py-3.5 text-base font-semibold text-accent-foreground shadow-md transition-all hover:bg-accent/90 hover:shadow-lg"
            >
              <span>Open Google Sheets Reservation Link</span>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="mb-6 rounded-lg border border-border bg-card p-5">
        <h4 className="mb-1.5 text-sm font-semibold uppercase tracking-wider text-foreground">
          Step 2: Complete Your Quest Submission
        </h4>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Once you have recorded your slot details in the Google Sheet above, click the button below to save all your quest checkpoints to our research database and finish your expedition!
        </p>
      </div>

      {error ? (
        <p className="mt-4 text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <footer className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-6">
        <QuestButton variant="ghost" onClick={onBack}>
          ← Back down
        </QuestButton>
        <QuestButton onClick={handleConfirm} disabled={submitting}>
          {submitting ? 'Saving Quest…' : 'Complete My Quest'}
        </QuestButton>
      </footer>
    </section>
  )
}
