// ---------------------------------------------------------------------------
// THE MOUNTAIN QUEST — configuration & shared data
// ---------------------------------------------------------------------------
// Admins: adjust the values in QUEST_CONFIG below to control the final
// checkpoint (available visit dates, time slots, and capacity per slot).
// ---------------------------------------------------------------------------

export const QUEST_CONFIG = {
  // Available dates the summit (ACSLab visit) can be booked on.
  // Use ISO format: 'YYYY-MM-DD'. Add or remove entries freely.
  availableDates: [
    '2026-07-08',
    '2026-07-09',
    '2026-07-10',
    '2026-07-13',
    '2026-07-14',
    '2026-07-15',
  ] as string[],

  // Time slot blocks offered on each available date.
  timeSlots: [
    '10:00 – 11:00',
    '11:00 – 12:00',
    '12:00 – 13:00',
    '14:00 – 15:00',
    '15:00 – 16:00',
    '16:00 – 17:00',
  ] as string[],

  // Maximum bookings allowed per (date + slot) before it shows as full.
  capacityPerSlot: 1,

  // Where the summit takes place.
  summitLocation: 'ACSLab, 4th floor, A18 building, North campus, IIT Mandi',

  // Google Sheet URL for slot selection
  googleSheetUrl: 'https://docs.google.com/spreadsheets/d/1DQz49IG2AgZlzD7CJvJJdsyUTY0LACUxw3nC2iw0W_g/edit?gid=0#gid=0',
}

export const TOTAL_CHECKPOINTS = 5

// ---------------------------------------------------------------------------
// Dropdown data (IIT Mandi). These are editable lists; adjust as needed.
// ---------------------------------------------------------------------------

export const YEARS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  '5th Year',
]

export const HOSTELS = [
  'Beaskund Hostel',
  'Chandrataal Hostel',
  'Dashir Hostel',
  'Gaurikund Hostel',
  'Manimahesh Hostel',
  'Nako Hostel',
  'Prashar Hostel',
  'Renuka Hostel',
  'Rewalsar Hostel',
  'Surajtaal Hostel',
  'Suvalsar Hostel',
  'Other / Not listed',
]

export const MESSES = [
  'Alder Mess',
  'Amaltaas Mess',
  'Cedar (D1) Mess',
  'Gulmohar (D3) Mess',
  'Maple (D2) Mess',
  'Oak Mess',
  'Peepal Mess',
  'Pine Mess',
  'Sanobar Mess',
  'Tulsi Mess',
  'Other / Not listed',
]

// ---------------------------------------------------------------------------
// Quest response shape. Field names mirror the downstream DB columns so the
// data can be piped straight into the study tool without relabeling.
// ---------------------------------------------------------------------------

export type QuestData = {
  // Checkpoint 1 — Base Camp Registration (required)
  full_name: string
  enrollment_no: string
  institute_email: string
  phone_number: string
  department: string
  degree: string
  specialisation: string
  year_of_study: string

  // Checkpoint 2 — First Trail (flavor / optional)
  day_start_place: string
  personal_base: string
  news_source: string
  busy_trigger: string
  stay_on_track: string

  // Checkpoint 3 — Hidden Path (required + flavor)
  hostel: string
  room_no: string
  mess: string
  food_spot: string
  clubs: string[]

  // Checkpoint 4 — The Challenge Zone (required + flavor)
  courses: string[]
  faculty_advisor: string
  toughest_course: string
  group_assignment_style: string
  help_source: string
  semester_word: string
  questing_pack_gear: string
  dream_kingdom: string

  // Checkpoint 5 — Summit Reflection (flavor)
  summit_reflection: string

  // Checkpoint 6 — Unlock the Summit
  slot_date: string
  slot_time: string
}

export const EMPTY_QUEST: QuestData = {
  full_name: '',
  enrollment_no: '',
  institute_email: '',
  phone_number: '',
  department: '',
  degree: '',
  specialisation: '',
  year_of_study: '',
  day_start_place: '',
  personal_base: '',
  news_source: '',
  busy_trigger: '',
  stay_on_track: '',
  hostel: '',
  room_no: '',
  mess: '',
  food_spot: '',
  clubs: [],
  courses: [],
  faculty_advisor: '',
  toughest_course: '',
  group_assignment_style: '',
  help_source: '',
  semester_word: '',
  questing_pack_gear: '',
  dream_kingdom: '',
  summit_reflection: '',
  slot_date: '',
  slot_time: '',
}

export const CHECKPOINT_LABELS = [
  'Base Camp',
  'First Trail',
  'Hidden Path',
  'Challenge Zone',
  'Summit Reflection',
]

// Nice human date, e.g. "Wed, 8 Jul 2026"
export function formatDate(iso: string): string {
  if (!iso) return ''
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
