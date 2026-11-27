'use client'

import {
  HOSTELS,
  MESSES,
  YEARS,
  type QuestData,
} from '@/lib/quest'
import { CheckpointShell } from './checkpoint-shell'
import { ChipInput, SelectField, TextArea, TextField } from './fields'

type Errors = Partial<Record<keyof QuestData, string>>

type StepProps = {
  data: QuestData
  update: <K extends keyof QuestData>(key: K, value: QuestData[K]) => void
  errors: Errors
  onContinue: () => void
  onBack?: () => void
}

export function Checkpoint1({ data, update, errors, onContinue, onBack }: StepProps) {
  return (
    <CheckpointShell
      index={1}
      name="Base Camp Registration"
      title="Base Camp"
      intro="Start your quest by sharing a few basic details."
      onContinue={onContinue}
      onBack={onBack}
    >
      <TextField
        id="full_name"
        label="Full Name (e.g., Tenzin Norgay)"
        value={data.full_name}
        onChange={(v) => update('full_name', v)}
        error={errors.full_name}
      />
      <TextField
        id="enrollment_no"
        label="Enrollment Number (e.g., B21XXX)"
        value={data.enrollment_no}
        onChange={(v) => update('enrollment_no', v)}
        error={errors.enrollment_no}
      />
      <TextField
        id="institute_email"
        label="Institute Email (e.g., you@students.iitmandi.ac.in)"
        type="email"
        inputMode="email"
        value={data.institute_email}
        onChange={(v) => update('institute_email', v)}
        error={errors.institute_email}
      />
      <TextField
        id="phone_number"
        label="Phone Number (e.g., +91 …)"
        type="tel"
        inputMode="tel"
        hint="So we can reach you on WhatsApp/Telegram for the next steps."
        value={data.phone_number}
        onChange={(v) => update('phone_number', v)}
        error={errors.phone_number}
      />
      <TextField
        id="department"
        label="Department / School (e.g., School of Computing)"
        value={data.department}
        onChange={(v) => update('department', v)}
        error={errors.department}
      />
      <TextField
        id="degree"
        label="Degree (e.g., BTech)"
        value={data.degree}
        onChange={(v) => update('degree', v)}
        error={errors.degree}
      />
      <TextField
        id="specialisation"
        label="Specialisation (e.g., Computer Science)"
        value={data.specialisation}
        onChange={(v) => update('specialisation', v)}
        error={errors.specialisation}
      />
      <SelectField
        id="year_of_study"
        label="Year of Study"
        value={data.year_of_study}
        onChange={(v) => update('year_of_study', v)}
        options={YEARS}
        error={errors.year_of_study}
      />
    </CheckpointShell>
  )
}

export function Checkpoint2({ data, update, errors, onContinue, onBack }: StepProps) {
  return (
    <CheckpointShell
      index={2}
      name="First Trail Checkpoint"
      title="First Trail"
      intro="Every quest begins with a few daily choices."
      onContinue={onContinue}
      onBack={onBack}
    >
      <TextField
        id="day_start_place"
        label="Where do you usually start your day? (e.g., A place, a habit, a first stop…)"
        value={data.day_start_place}
        onChange={(v) => update('day_start_place', v)}
        error={errors.day_start_place}
      />
      <TextField
        id="personal_base"
        label="What place feels like your personal base? (e.g., Your corner of campus)"
        value={data.personal_base}
        onChange={(v) => update('personal_base', v)}
        error={errors.personal_base}
      />
      <TextField
        id="news_source"
        label="How do you hear about campus news? (e.g., Groups, friends, notice boards…)"
        value={data.news_source}
        onChange={(v) => update('news_source', v)}
        error={errors.news_source}
      />
      <TextField
        id="busy_trigger"
        label="What makes your day feel busy?"
        value={data.busy_trigger}
        onChange={(v) => update('busy_trigger', v)}
        error={errors.busy_trigger}
      />
      <TextField
        id="stay_on_track"
        label="What helps you stay on track?"
        value={data.stay_on_track}
        onChange={(v) => update('stay_on_track', v)}
        error={errors.stay_on_track}
      />
    </CheckpointShell>
  )
}

export function Checkpoint3({ data, update, errors, onContinue, onBack }: StepProps) {
  return (
    <CheckpointShell
      index={3}
      name="Hidden Path Survey"
      title="Hidden Path"
      intro="This checkpoint helps us map the places that matter to you."
      onContinue={onContinue}
      onBack={onBack}
    >
      <SelectField
        id="hostel"
        label="Which basecamp are you stationed at?"
        hint="Your allotted hostel."
        value={data.hostel}
        onChange={(v) => update('hostel', v)}
        options={HOSTELS}
        error={errors.hostel}
      />
      <TextField
        id="room_no"
        label="Your tent number at basecamp (e.g., B-214)"
        hint="Room number."
        value={data.room_no}
        onChange={(v) => update('room_no', v)}
        error={errors.room_no}
      />
      <SelectField
        id="mess"
        label="Where do you refuel?"
        hint="Your allotted mess."
        value={data.mess}
        onChange={(v) => update('mess', v)}
        options={MESSES}
        error={errors.mess}
      />
      <TextField
        id="food_spot"
        label="What is your favourite eating spot in or near campus? (e.g., Himalayan Cafe, Monal Canteen, Nescafe, etc.)"
        value={data.food_spot}
        onChange={(v) => update('food_spot', v)}
        error={errors.food_spot}
      />
      <ChipInput
        id="clubs"
        label="Clubs or student groups you're part of"
        hint="Add as many as you like — press Enter after each."
        values={data.clubs}
        onChange={(v) => update('clubs', v)}
        error={errors.clubs}
        placeholder="Add a club and press Enter"
      />
    </CheckpointShell>
  )
}

export function Checkpoint4({ data, update, errors, onContinue, onBack }: StepProps) {
  return (
    <CheckpointShell
      index={4}
      name="The Challenge Zone"
      title="Challenge Zone"
      intro="Now we move into the academic part of the quest."
      onContinue={onContinue}
      onBack={onBack}
    >
      <ChipInput
        id="courses"
        label="List the peaks you're climbing this semester"
        hint="Your enrolled courses — add each and press Enter."
        values={data.courses}
        onChange={(v) => update('courses', v)}
        error={errors.courses}
        placeholder="Add a course and press Enter"
      />
      <TextField
        id="faculty_advisor"
        label="Who's your basecamp guide for this expedition? (e.g., Advisor's name)"
        hint="Faculty advisor."
        value={data.faculty_advisor}
        onChange={(v) => update('faculty_advisor', v)}
        error={errors.faculty_advisor}
      />
      <TextField
        id="toughest_course"
        label="Which course is your toughest climb this semester?"
        value={data.toughest_course}
        onChange={(v) => update('toughest_course', v)}
        error={errors.toughest_course}
      />
      <TextArea
        id="group_assignment_style"
        label="How do you usually handle group assignments?"
        value={data.group_assignment_style}
        onChange={(v) => update('group_assignment_style', v)}
        error={errors.group_assignment_style}
        rows={3}
      />
      <TextField
        id="help_source"
        label="Who helps you when you get stuck?"
        value={data.help_source}
        onChange={(v) => update('help_source', v)}
        error={errors.help_source}
      />
      <TextField
        id="semester_word"
        label="What word describes your current semester? (e.g., One word)"
        value={data.semester_word}
        onChange={(v) => update('semester_word', v)}
        error={errors.semester_word}
      />
      <TextField
        id="questing_pack_gear"
        label="What gear is in your questing pack? (e.g., AutoCAD, MATLAB, VS Code, Adobe…)"
        hint="The tools and software you can't survive the semester without — AutoCAD, MATLAB, SPSS, Adobe etc."
        value={data.questing_pack_gear}
        onChange={(v) => update('questing_pack_gear', v)}
        error={errors.questing_pack_gear}
      />
      <TextField
        id="dream_kingdom"
        label="Every traveler dreams of a final kingdom to conquer — which one is yours? (e.g., Google, ISRO, Microsoft, startup…)"
        hint="The company or org you'd love to work for someday."
        value={data.dream_kingdom}
        onChange={(v) => update('dream_kingdom', v)}
        error={errors.dream_kingdom}
      />
    </CheckpointShell>
  )
}

export function Checkpoint5({
  data,
  update,
  errors,
  onContinue,
  onBack,
  submitting = false,
}: StepProps & { submitting?: boolean }) {
  return (
    <CheckpointShell
      index={5}
      name="Summit Reflection"
      title="Summit Reflection"
      intro="End the quest with a memorable line."
      onContinue={onContinue}
      onBack={onBack}
      continueLabel="Complete My Quest"
      submitting={submitting}
    >
      <TextArea
        id="summit_reflection"
        label="If your IIT Mandi journey were a quest, what kind of traveler would you be — the explorer, the strategist, the lone climber, the helper, or the surprise wildcard? Why? (e.g., Take your time. There are no wrong answers on this trail.)"
        value={data.summit_reflection}
        onChange={(v) => update('summit_reflection', v)}
        error={errors.summit_reflection}
        rows={6}
      />
    </CheckpointShell>
  )
}
