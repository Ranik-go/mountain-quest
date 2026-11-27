'use client'

import { QUEST_CONFIG, TOTAL_CHECKPOINTS } from '@/lib/quest'
import { QuestButton } from './checkpoint-shell'

export function IntroScreen({ onBegin }: { onBegin: () => void }) {
  return (
    <section className="flex flex-col items-center text-center">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-accent">
        An expedition through IIT Mandi
      </p>
      <h1 className="mt-5 whitespace-nowrap font-serif text-4xl leading-[1.02] text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
        The Mountain Quest
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Welcome to a short quest through IIT Mandi. Each checkpoint in this journey
        helps us understand student routines, study habits, and the paths people
        take across campus life.
      </p>

      <dl className="mt-10 flex flex-wrap justify-center gap-x-12 gap-y-6 border-t border-border pt-8">
        <div>
          <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            The climb
          </dt>
          <dd className="mt-1 font-serif text-2xl text-foreground">
            {TOTAL_CHECKPOINTS} checkpoints
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Base Camp to
          </dt>
          <dd className="mt-1 font-serif text-2xl text-foreground">The Summit</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Final ascent
          </dt>
          <dd className="mt-1 font-serif text-2xl text-foreground">
            {QUEST_CONFIG.summitLocation}
          </dd>
        </div>
      </dl>

      <div className="mt-12 flex justify-center">
        <QuestButton onClick={onBegin} className="px-8 py-3.5 text-lg">
          Begin the Climb
          <span aria-hidden="true">→</span>
        </QuestButton>
      </div>
    </section>
  )
}
