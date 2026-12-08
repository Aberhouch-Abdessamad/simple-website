import { CircleDashed, PencilLine } from 'lucide-react'
import type { ValidationStatus } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'

/** Visible marker for statements that must be validated by SAFECORE. */
export function ConfirmBadge({ status, className = '' }: { status?: ValidationStatus; className?: string }) {
  const { t } = useI18n()
  if (status !== 'confirm') return null
  return (
    <span
      title={t.common.status.confirm}
      className={`inline-flex items-center gap-1.5 border border-signal/40 px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-signal uppercase ${className}`}
    >
      <CircleDashed className="h-3 w-3" aria-hidden />
      {t.common.status.confirmShort}
    </span>
  )
}

/** Clearly identifiable placeholder for company information still to be provided. */
export function Placeholder({ label }: { label?: string }) {
  const { t } = useI18n()
  return (
    <span className="inline-flex items-center gap-1.5 border border-dashed border-white/25 px-2 py-0.5 text-xs text-white/50">
      <PencilLine className="h-3 w-3" aria-hidden />
      {label ? `${label} — ` : ''}
      {t.common.contactInfo.placeholder}
    </span>
  )
}

export function ConfirmLegend({ className = '' }: { className?: string }) {
  const { t } = useI18n()
  return (
    <p className={`flex items-start gap-2 text-xs leading-relaxed text-white/50 ${className}`}>
      <CircleDashed className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal" aria-hidden />
      {t.common.status.confirmLegend}
    </p>
  )
}
