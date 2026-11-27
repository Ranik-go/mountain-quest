'use client'

import { QUEST_CONFIG, type QuestData } from '@/lib/quest'

export function CompleteScreen({ data }: { data: QuestData }) {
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
          Applied Congnitive Science (ACS) Lab, 4th Floor, A18 Building, North Campus, IIT Mandi.
        </p>
      </div>

    </section>
  )
}
