'use client'

import { useEffect, useRef, useState } from 'react'
import {
  CHECKPOINT_LABELS,
  EMPTY_QUEST,
  TOTAL_CHECKPOINTS,
  type QuestData,
} from '@/lib/quest'
import { TrailProgress } from '@/components/quest/trail-progress'
import { IntroScreen } from '@/components/quest/intro-screen'
import {
  Checkpoint1,
  Checkpoint2,
  Checkpoint3,
  Checkpoint4,
  Checkpoint5,
} from '@/components/quest/checkpoints'
import { CompleteScreen } from '@/components/quest/complete-screen'
import { supabase } from '@/lib/supabase'

type Errors = Partial<Record<keyof QuestData, string>>


const STORAGE_KEY = 'mountain-quest-progress'

// step: 0 = intro, 1..6 = checkpoints, 7 = complete
export default function Page() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<QuestData>(EMPTY_QUEST)
  const [errors, setErrors] = useState<Errors>({})
  const [hydrated, setHydrated] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const topRef = useRef<HTMLDivElement>(null)

  // Restore progress on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed.data) setData({ ...EMPTY_QUEST, ...parsed.data })
        if (typeof parsed.step === 'number' && parsed.step < TOTAL_CHECKPOINTS + 1) {
          setStep(parsed.step)
        }
      }
    } catch {
      // ignore corrupted state
    }
    setHydrated(true)
  }, [])

  // Persist progress
  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ step, data }))
    } catch {
      // ignore quota errors
    }
  }, [step, data, hydrated])

  // Scroll to top on step change
  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [step])

  function update<K extends keyof QuestData>(key: K, value: QuestData[K]) {
    setData((d) => ({ ...d, [key]: value }))
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e))
  }

  function validate(current: number): Errors {
    const e: Errors = {}
    if (current === 1) {
      if (!data.full_name.trim()) e.full_name = 'This peak needs a name.'
      if (!data.enrollment_no.trim()) e.enrollment_no = 'Add your enrollment number to register.'
      if (!data.institute_email.trim()) e.institute_email = 'We need a way to reach you.'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.institute_email.trim()))
        e.institute_email = 'That email doesn\u2019t look quite right.'
      if (!data.phone_number.trim()) e.phone_number = 'Add a phone number so we can reach you.'
      if (!data.department.trim()) e.department = 'Tell us your department or school.'
      if (!data.degree.trim()) e.degree = 'Tell us your degree.'
      if (!data.specialisation.trim()) e.specialisation = 'Tell us your specialisation.'
      if (!data.year_of_study) e.year_of_study = 'Pick your year.'
    }
    if (current === 2) {
      if (!data.day_start_place.trim()) e.day_start_place = 'Tell us where you usually start your day.'
      if (!data.personal_base.trim()) e.personal_base = 'Tell us what place feels like your personal base.'
      if (!data.news_source.trim()) e.news_source = 'Tell us how you hear about campus news.'
      if (!data.busy_trigger.trim()) e.busy_trigger = 'Tell us what makes your day feel busy.'
      if (!data.stay_on_track.trim()) e.stay_on_track = 'Tell us what helps you stay on track.'
    }
    if (current === 3) {
      if (!data.hostel) e.hostel = 'Choose your basecamp.'
      if (!data.room_no.trim()) e.room_no = 'Add your tent number.'
      if (!data.mess) e.mess = 'Choose where you refuel.'
      if (!data.food_spot.trim()) e.food_spot = 'Tell us your favourite eating spot.'
      if (data.clubs.length === 0) e.clubs = 'Add at least one club or group (or type "None").'
    }
    if (current === 4) {
      if (data.courses.length === 0) e.courses = 'Add at least one peak you\u2019re climbing.'
      if (!data.faculty_advisor.trim()) e.faculty_advisor = 'Name your basecamp guide.'
      if (!data.toughest_course.trim()) e.toughest_course = 'Name your toughest course this semester.'
      if (!data.group_assignment_style.trim()) e.group_assignment_style = 'Tell us how you handle group assignments.'
      if (!data.help_source.trim()) e.help_source = 'Tell us who helps you when you get stuck.'
      if (!data.semester_word.trim()) e.semester_word = 'Add a word describing your semester.'
      if (!data.questing_pack_gear.trim()) e.questing_pack_gear = 'Tell us the software and tools you use.'
      if (!data.dream_kingdom.trim()) e.dream_kingdom = 'Tell us your dream company or organization.'
    }
    if (current === 5) {
      if (!data.summit_reflection.trim()) e.summit_reflection = 'Please share your reflection before completing your quest.'
    }
    return e
  }

  function goNext() {
    const current = step
    if (current >= 1 && current <= TOTAL_CHECKPOINTS) {
      const e = validate(current)
      if (Object.values(e).some(Boolean)) {
        setErrors(e)
        return
      }
    }
    setErrors({})
    setStep((s) => s + 1)
  }

  function goBack() {
    setErrors({})
    setStep((s) => Math.max(0, s - 1))
  }

  async function confirmSummit() {
    const e = validate(5)
    if (Object.values(e).some(Boolean)) {
      setErrors(e)
      return
    }
    setSubmitting(true)
    if (supabase) {
      try {
        const payload = {
          NAME: data.full_name,
          ROLL_NO: data.enrollment_no,
          INSTITUTE_EMAIL: data.institute_email,
          PHONE_NO: data.phone_number,
          DEPARTMENT: data.department,
          DEGREE: data.degree,
          SPECIALISATION: data.specialisation,
          YEAR: data.year_of_study,
          DAY_START_PLACE: data.day_start_place,
          PERSONAL_BASE: data.personal_base,
          NEWS_SOURCE: data.news_source,
          BUSY_TRIGGER: data.busy_trigger,
          STAY_ON_TRACK: data.stay_on_track,
          HOSTEL: data.hostel,
          ROOM_NO: data.room_no,
          MESS: data.mess,
          FOOD_SPOT: data.food_spot,
          CLUBS: data.clubs,
          COURSES: data.courses,
          FACULTY_ADVISOR: data.faculty_advisor,
          TOUGHEST_COURSE: data.toughest_course,
          GROUP_ASSIGNMENT_STYLE: data.group_assignment_style,
          HELP_SOURCE: data.help_source,
          SEMESTER_WORD: data.semester_word,
          SOFTWARE: data.questing_pack_gear,
          DREAM_COMPANY: data.dream_kingdom,
          SUMMIT_REFLECTION: data.summit_reflection,
          SLOT_DATE: data.slot_date,
          SLOT_TIME: data.slot_time,
        }
        const { error } = await supabase.from('quest_submissions').insert([payload])
        if (error) {
          console.error('Error saving submission to Supabase:', error.message || error)
        }
      } catch (err) {
        console.error('Supabase submission exception:', err)
      }
    } else {
      // Fallback simulation if Supabase is not yet configured
      await new Promise((r) => setTimeout(r, 500))
    }
    setSubmitting(false)
    // Clear saved progress once the quest is complete.
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
    setStep(TOTAL_CHECKPOINTS + 1)
  }

  // Cycle through the new beautiful background images provided by the user
  const bgImages = ['/bg1.jpg', '/bg2.jpg', '/bg3.jpg']
  const bgImage = bgImages[step % bgImages.length]
  const isScenic = step === 0 || step >= TOTAL_CHECKPOINTS

  return (
    <main className="relative min-h-screen bg-background">
      {/* Fixed mountain backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center transition-[background-image] duration-700"
          style={{ backgroundImage: `url(${bgImage})` }}
          aria-hidden="true"
        />
        {/* Veil keeps text readable: lighter on scenic screens, stronger behind checkpoints. */}
        <div
          className={
            isScenic
              ? 'absolute inset-0 bg-background/10'
              : 'absolute inset-0 bg-background/30'
          }
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10">
      <div ref={topRef} />

      {/* Persistent trail progress */}
      {step > 0 && step <= TOTAL_CHECKPOINTS ? (
        <div className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-sm">
          <div className="mx-auto max-w-2xl px-6 py-4">
            <TrailProgress current={step} />
          </div>
        </div>
      ) : null}

      <div
        className={`mx-auto max-w-2xl px-6 pb-24 sm:pb-32 ${
          isScenic
            ? 'flex min-h-[calc(100vh-4rem)] flex-col justify-center'
            : 'pt-14 sm:pt-20'
        }`}
      >
        <div
          key={step}
          className={
            'animate-checkpoint-in' +
            (step > 0 && step <= TOTAL_CHECKPOINTS
              ? ' rounded-2xl border border-border/60 bg-background/80 p-6 shadow-sm backdrop-blur-md sm:p-9'
              : '')
          }
        >
          {step === 0 && <IntroScreen onBegin={goNext} />}
          {step === 1 && (
            <Checkpoint1 data={data} update={update} errors={errors} onContinue={goNext} />
          )}
          {step === 2 && (
            <Checkpoint2 data={data} update={update} errors={errors} onContinue={goNext} onBack={goBack} />
          )}
          {step === 3 && (
            <Checkpoint3 data={data} update={update} errors={errors} onContinue={goNext} onBack={goBack} />
          )}
          {step === 4 && (
            <Checkpoint4 data={data} update={update} errors={errors} onContinue={goNext} onBack={goBack} />
          )}
          {step === 5 && (
            <Checkpoint5
              data={data}
              update={update}
              errors={errors}
              onContinue={confirmSummit}
              onBack={goBack}
              submitting={submitting}
            />
          )}
          {step === 6 && <CompleteScreen data={data} />}
        </div>

      </div>
      </div>

      <footer className="absolute bottom-0 left-0 right-0 z-10 pb-6 pt-2 text-center text-sm font-medium text-white/90 sm:text-base">
        <div className="drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
          {"\u00A9 2026 ACSLab, IIT Mandi"}
          <span className="mx-2 opacity-60">&middot;</span>
          {"Credits: Prof. Varun Dutt, Peehul and Ranik Goyal"}
        </div>
      </footer>

      {/* Photo Credits in Bottom Right Corner */}
      <div className="fixed bottom-3 right-4 z-20 text-xs font-medium text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] sm:bottom-4 sm:right-6 sm:text-sm">
        P.C. - Anuj Kumar Gupta
      </div>
    </main>
  )
}

