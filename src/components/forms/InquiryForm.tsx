import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react'
import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { SolutionKey } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import {
  ApiNetworkError,
  ApiNotConfiguredError,
  ApiValidationError,
  submitInquiry,
  type InquiryPayload,
  type InquirySource,
} from '../../lib/api'
import { EASE } from '../../lib/motion'
import { Button } from '../ui/Button'

type SolutionValue = SolutionKey | 'other'

interface Values {
  fullName: string
  company: string
  email: string
  phone: string
  country: string
  solution: SolutionValue | ''
  projectType: string
  description: string
  consent: boolean
  website: string
}

type FieldName = Exclude<keyof Values, 'website'>
type Errors = Partial<Record<FieldName, string>>
type Status = { kind: 'idle' } | { kind: 'submitting' } | { kind: 'success' } | { kind: 'error'; message: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s.-]{6,20}$/

/** Laravel field names → form field names (for server-side validation errors). */
const SERVER_FIELDS: Record<string, FieldName> = {
  full_name: 'fullName',
  company: 'company',
  email: 'email',
  phone: 'phone',
  country: 'country',
  solution: 'solution',
  project_type: 'projectType',
  description: 'description',
  consent: 'consent',
}

function Field({
  inputId,
  label,
  optional,
  optionalLabel,
  error,
  children,
}: {
  inputId: string
  label: string
  optional?: boolean
  optionalLabel: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="relative">
      <label htmlFor={inputId} className="tech-label block text-white/70">
        {label}
        {optional ? <span className="ml-2 tracking-normal text-white/35 normal-case">({optionalLabel})</span> : <span className="text-accent"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${inputId}-error`} className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
          <CircleAlert className="h-3.5 w-3.5" aria-hidden />
          {error}
        </p>
      )}
    </div>
  )
}

export function InquiryForm({
  source = 'contact',
  defaultSolution,
  technical = false,
}: {
  source?: InquirySource
  defaultSolution?: SolutionKey
  technical?: boolean
}) {
  const { t, lang } = useI18n()
  const f = t.common.form
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)

  const initial: Values = {
    fullName: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    solution: defaultSolution ?? '',
    projectType: '',
    description: '',
    consent: false,
    website: '',
  }
  const [values, setValues] = useState<Values>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  const validate = (v: Values): Errors => {
    const e: Errors = {}
    if (!v.fullName.trim()) e.fullName = f.validation.required
    if (!v.company.trim()) e.company = f.validation.required
    if (!v.email.trim()) e.email = f.validation.required
    else if (!EMAIL_RE.test(v.email.trim())) e.email = f.validation.email
    if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = f.validation.phone
    if (!v.country.trim()) e.country = f.validation.required
    if (!v.solution) e.solution = f.validation.required
    if (!v.description.trim()) e.description = f.validation.required
    else if (v.description.trim().length < 20) e.description = f.validation.minDescription
    if (!v.consent) e.consent = f.validation.consent
    return e
  }

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    const next = { ...values, [key]: value }
    setValues(next)
    if (key !== 'website' && touched[key as FieldName]) setErrors(validate(next))
  }

  const blur = (key: FieldName) => {
    setTouched((s) => ({ ...s, [key]: true }))
    setErrors(validate(values))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched(Object.fromEntries(Object.keys(found).map((k) => [k, true])))
    if (Object.keys(found).length > 0) {
      // focus the first invalid field once error states have rendered
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }
    setStatus({ kind: 'submitting' })
    const payload: InquiryPayload = {
      full_name: values.fullName.trim(),
      company: values.company.trim(),
      email: values.email.trim(),
      phone: values.phone.trim() || null,
      country: values.country.trim(),
      solution: values.solution as SolutionValue,
      project_type: values.projectType || null,
      description: values.description.trim(),
      consent: values.consent,
      source,
      locale: lang,
      website: values.website,
    }
    try {
      await submitInquiry(payload)
      setStatus({ kind: 'success' })
    } catch (err) {
      if (err instanceof ApiValidationError) {
        const mapped: Errors = {}
        for (const [field, messages] of Object.entries(err.fields)) {
          const name = SERVER_FIELDS[field]
          if (name && messages[0]) mapped[name] = messages[0]
        }
        setErrors(mapped)
        setTouched(Object.fromEntries(Object.keys(mapped).map((k) => [k, true])))
        setStatus({ kind: 'error', message: f.validation.fixErrors })
      } else if (err instanceof ApiNotConfiguredError) {
        setStatus({ kind: 'error', message: f.notConfigured })
      } else if (err instanceof ApiNetworkError) {
        setStatus({ kind: 'error', message: f.networkError })
      } else {
        setStatus({ kind: 'error', message: f.errorText })
      }
    }
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
    setTouched({})
    setStatus({ kind: 'idle' })
  }

  const id = (name: string) => `${uid}-${name}`
  const err = (name: FieldName) => (touched[name] ? errors[name] : undefined)

  const inputCls = (name: FieldName) =>
    `peer w-full border-0 border-b bg-transparent px-0 py-3 text-base text-white placeholder:text-white/30 transition-colors focus:ring-0 focus:outline-none ${
      err(name) ? 'border-red-400' : 'border-white/25 focus:border-accent'
    }`

  const aria = (name: FieldName) => ({
    id: id(name),
    name,
    'aria-invalid': err(name) ? true : undefined,
    'aria-describedby': err(name) ? `${id(name)}-error` : undefined,
    onBlur: () => blur(name),
  })

  if (status.kind === 'success') {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }} className="border border-accent/40 bg-accent/5 p-10" role="status">
        <CircleCheck className="h-10 w-10 text-accent" strokeWidth={1.4} aria-hidden />
        <h3 className="mt-6 text-2xl font-bold">{f.successTitle}</h3>
        <p className="mt-3 max-w-md text-white/70">{f.successText}</p>
        <Button onClick={reset} variant="outline" className="mt-8">
          {f.sendAnother}
        </Button>
      </motion.div>
    )
  }

  const submitting = status.kind === 'submitting'

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="space-y-9" aria-busy={submitting}>
      <div className="grid gap-9 md:grid-cols-2">
        <Field inputId={id('fullName')} label={f.fields.fullName} error={err('fullName')} optionalLabel={f.optional}>
          <input {...aria('fullName')} type="text" autoComplete="name" required value={values.fullName} placeholder={f.placeholders.fullName} onChange={(e) => update('fullName', e.target.value)} className={inputCls('fullName')} />
        </Field>
        <Field inputId={id('company')} label={f.fields.company} error={err('company')} optionalLabel={f.optional}>
          <input {...aria('company')} type="text" autoComplete="organization" required value={values.company} placeholder={f.placeholders.company} onChange={(e) => update('company', e.target.value)} className={inputCls('company')} />
        </Field>
        <Field inputId={id('email')} label={f.fields.email} error={err('email')} optionalLabel={f.optional}>
          <input {...aria('email')} type="email" autoComplete="email" required value={values.email} placeholder={f.placeholders.email} onChange={(e) => update('email', e.target.value)} className={inputCls('email')} />
        </Field>
        <Field inputId={id('phone')} label={f.fields.phone} error={err('phone')} optionalLabel={f.optional} optional>
          <input {...aria('phone')} type="tel" autoComplete="tel" value={values.phone} placeholder={f.placeholders.phone} onChange={(e) => update('phone', e.target.value)} className={inputCls('phone')} />
        </Field>
        <Field inputId={id('country')} label={f.fields.country} error={err('country')} optionalLabel={f.optional}>
          <input {...aria('country')} type="text" autoComplete="country-name" required value={values.country} placeholder={f.placeholders.country} onChange={(e) => update('country', e.target.value)} className={inputCls('country')} />
        </Field>
        <Field inputId={id('solution')} label={f.fields.solution} error={err('solution')} optionalLabel={f.optional}>
          <select {...aria('solution')} required value={values.solution} onChange={(e) => update('solution', e.target.value as SolutionValue | '')} className={`${inputCls('solution')} appearance-none bg-[length:12px] bg-[right_4px_center] bg-no-repeat [&>option]:bg-navy`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%2358b8d2' stroke-width='1.5'/%3E%3C/svg%3E\")" }}>
            <option value="">{f.select}</option>
            {(['fire', 'microwave', 'leak', 'other'] as const).map((k) => (
              <option key={k} value={k}>
                {f.solutionOptions[k]}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className="tech-label mb-4 text-white/70">
          {f.fields.projectType} <span className="ml-1 tracking-normal text-white/35 normal-case">({f.optional})</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {f.projectTypes.map((p) => {
            const checked = values.projectType === p.value
            return (
              <label
                key={p.value}
                className={`cursor-pointer border px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                  checked ? 'border-accent bg-accent text-ink' : 'border-white/20 text-white/75 hover:border-white/50'
                }`}
              >
                <input type="radio" name="projectType" value={p.value} checked={checked} onChange={() => update('projectType', p.value)} className="sr-only" />
                {p.label}
              </label>
            )
          })}
        </div>
      </fieldset>

      <Field inputId={id('description')} label={f.fields.description} error={err('description')} optionalLabel={f.optional}>
        <textarea
          {...aria('description')}
          required
          rows={5}
          value={values.description}
          placeholder={technical ? f.placeholders.technicalDescription : f.placeholders.description}
          onChange={(e) => update('description', e.target.value)}
          className={`${inputCls('description')} resize-y`}
        />
      </Field>

      {/* Honeypot (hidden from users and assistive technology) */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update('website', e.target.value)} />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-white/70">
          <input
            {...aria('consent')}
            type="checkbox"
            checked={values.consent}
            onChange={(e) => update('consent', e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
          />
          <span>{f.fields.consent}</span>
        </label>
        {err('consent') && (
          <p id={`${id('consent')}-error`} className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
            <CircleAlert className="h-3.5 w-3.5" aria-hidden />
            {err('consent')}
          </p>
        )}
      </div>

      <AnimatePresence>
        {status.kind === 'error' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
            role="alert"
          >
            <div className="flex items-start gap-3 border border-red-400/40 bg-red-400/5 p-4 text-sm">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden />
              <div>
                <p className="font-semibold text-white">{f.errorTitle}</p>
                <p className="mt-1 text-white/70">{status.message}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-white/45">{f.privacyNote}</p>
        <Button type="submit" disabled={submitting} icon={!submitting}>
          {submitting ? (
            <span className="flex items-center gap-2">
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />
              {f.submitting}
            </span>
          ) : status.kind === 'error' ? (
            f.retry
          ) : (
            f.submit
          )}
        </Button>
      </div>
    </form>
  )
}
