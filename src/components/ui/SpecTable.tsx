import { CircleDashed } from 'lucide-react'
import type { SpecRow } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import { ConfirmBadge } from './Status'

/** Technical specification table: unconfirmed values are never invented. */
export function SpecTable({ rows, caption }: { rows: SpecRow[]; caption?: string }) {
  const { t } = useI18n()
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <caption className="caption-bottom pt-5 text-left text-xs text-white/45">{caption ?? t.common.specs.caption}</caption>
        <thead>
          <tr className="border-b border-white/20">
            <th scope="col" className="tech-label w-[38%] py-4 pr-6 font-medium">{t.common.specs.parameter}</th>
            <th scope="col" className="tech-label py-4 font-medium">{t.common.specs.value}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="group border-b border-white/10 transition-colors hover:bg-white/[0.025]">
              <th scope="row" className="py-5 pr-6 align-top text-sm font-semibold text-white/85">{row.label}</th>
              <td className="py-5 align-top text-sm">
                {row.value ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-white">{row.value}</span>
                    <ConfirmBadge status={row.status} />
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-2 text-white/45 italic">
                    <CircleDashed className="h-3.5 w-3.5 text-signal" aria-hidden />
                    {t.common.specs.pending}
                  </span>
                )}
                {row.note && <p className="mt-1.5 text-xs text-white/45">{row.note}</p>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
