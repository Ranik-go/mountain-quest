'use client'

import { useState, type KeyboardEvent } from 'react'
import { cn } from '@/lib/utils'

function renderLabel(label: React.ReactNode) {
  if (typeof label !== 'string') return label
  const match = label.match(/^(.*?)\s*(\(.*\))$/)
  if (!match) return label
  return (
    <>
      <span>{match[1]}</span>{' '}
      <span className="text-base font-sans font-normal text-muted-foreground/65">
        {match[2]}
      </span>
    </>
  )
}

function FieldFrame({
  label,
  hint,
  error,
  children,
  htmlFor,
}: {
  label: React.ReactNode
  hint?: string
  error?: string
  children: React.ReactNode
  htmlFor?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="font-serif text-lg leading-snug text-foreground text-pretty"
      >
        {renderLabel(label)}
      </label>
      {hint ? (
        <p className="-mt-1 text-sm leading-relaxed text-muted-foreground">{hint}</p>
      ) : null}
      {children}
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const inputBase =
  'w-full rounded-md border border-input bg-card px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/25'

export function TextField({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  type = 'text',
  inputMode,
}: {
  id: string
  label: React.ReactNode
  hint?: string
  error?: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  inputMode?: 'text' | 'email' | 'tel' | 'numeric'
}) {
  return (
    <FieldFrame label={label} hint={hint} error={error} htmlFor={id}>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={cn(inputBase, error && 'border-destructive focus:border-destructive focus:ring-destructive/25')}
        aria-invalid={!!error}
      />
    </FieldFrame>
  )
}

export function TextArea({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  id: string
  label: React.ReactNode
  hint?: string
  error?: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  rows?: number
}) {
  return (
    <FieldFrame label={label} hint={hint} error={error} htmlFor={id}>
      <textarea
        id={id}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={cn(inputBase, 'resize-none leading-relaxed', error && 'border-destructive focus:border-destructive focus:ring-destructive/25')}
        aria-invalid={!!error}
      />
    </FieldFrame>
  )
}

export function SelectField({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  options,
  placeholder = 'Choose one…',
}: {
  id: string
  label: React.ReactNode
  hint?: string
  error?: string
  value: string
  onChange: (v: string) => void
  options: string[]
  placeholder?: string
}) {
  return (
    <FieldFrame label={label} hint={hint} error={error} htmlFor={id}>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            inputBase,
            'appearance-none pr-10',
            !value && 'text-muted-foreground/60',
            error && 'border-destructive focus:border-destructive focus:ring-destructive/25',
          )}
          aria-invalid={!!error}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="text-foreground">
              {o}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </FieldFrame>
  )
}

export function ChipInput({
  id,
  label,
  hint,
  error,
  values,
  onChange,
  placeholder = 'Type and press Enter…',
}: {
  id: string
  label: React.ReactNode
  hint?: string
  error?: string
  values: string[]
  onChange: (v: string[]) => void
  placeholder?: string
}) {
  const [draft, setDraft] = useState('')

  function commit() {
    const v = draft.trim()
    if (!v) return
    if (!values.includes(v)) onChange([...values, v])
    setDraft('')
  }

  function handleKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      commit()
    } else if (e.key === 'Backspace' && !draft && values.length) {
      onChange(values.slice(0, -1))
    }
  }

  return (
    <FieldFrame label={label} hint={hint} error={error} htmlFor={id}>
      <div
        className={cn(
          'flex flex-wrap gap-2 rounded-md border border-input bg-card px-2.5 py-2 transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25',
          error && 'border-destructive focus-within:border-destructive focus-within:ring-destructive/25',
        )}
      >
        {values.map((v) => (
          <span
            key={v}
            className="inline-flex items-center gap-1.5 rounded-sm bg-primary/10 px-2.5 py-1 text-sm text-primary"
          >
            {v}
            <button
              type="button"
              onClick={() => onChange(values.filter((x) => x !== v))}
              className="text-primary/60 transition-colors hover:text-primary"
              aria-label={`Remove ${v}`}
            >
              <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M3 3l6 6M9 3l-6 6" strokeLinecap="round" />
              </svg>
            </button>
          </span>
        ))}
        <input
          id={id}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKey}
          onBlur={commit}
          placeholder={values.length ? '' : placeholder}
          className="min-w-[8rem] flex-1 bg-transparent px-1.5 py-1 text-base text-foreground placeholder:text-muted-foreground/60 outline-none"
        />
      </div>
    </FieldFrame>
  )
}
