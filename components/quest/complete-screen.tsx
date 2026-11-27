'use client'

import { QUEST_CONFIG, type QuestData } from '@/lib/quest'

export function CompleteScreen({ data }: { data: QuestData }) {
  const sheetUrl = QUEST_CONFIG.googleSheetUrl

  return (
    <section className="flex flex-col">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-accent">
        Quest complete
      </p>
      <h1 className="mt-5 font-serif text-4xl leading-[1.04] text-foreground text-balance sm:text-5xl">
        The summit awaits.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Thank you for helping us understand the many paths that shape student life
        at IIT Mandi. Your quest checkpoints and demographic details have been successfully recorded!
      </p>

      <div className="mt-10 rounded-xl border border-accent/30 bg-card p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          In-Person Expedition Briefing
        </p>
        <p className="mt-3 font-serif text-2xl text-foreground">
          {QUEST_CONFIG.summitLocation}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          If you have not yet chosen your date and time slot, or wish to verify your reservation, you can access the official reservation sheet at any time:
        </p>

        <div className="mt-6">
          <a
            href={sheetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow transition-colors hover:bg-accent/90"
          >
            <span>Open Google Sheets Reservation Link</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        You can safely close this page now — your expedition is complete. See you at basecamp!
      </p>
    </section>
  )
}
