import { useI18n } from '../../i18n/useI18n'

type Model = 'fire' | 'microwave' | 'leak' | 'generic'

/**
 * Static technical drawing displayed when WebGL is unavailable.
 * It is explicitly labelled as a drawing, never presented as an interactive model.
 */
export function BlueprintFallback({ model = 'generic', note = false }: { model?: Model; note?: boolean }) {
  const { t } = useI18n()
  const stroke = 'var(--color-accent)'
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-grid p-6">
      <svg viewBox="0 0 400 260" className="h-auto w-full max-w-md" fill="none" stroke={stroke} strokeWidth="1.2" aria-hidden>
        {model === 'fire' && (
          <>
            <line x1="20" y1="120" x2="380" y2="120" strokeDasharray="4 4" opacity=".5" />
            <path d="M290 120V60c0-14 12-22 22-22s22 8 22 22v60" />
            <rect x="282" y="112" width="60" height="8" />
            <path d="M282 80h-14M342 80h14M312 92v12" />
            <rect x="80" y="124" width="140" height="100" strokeDasharray="6 3" />
            <path d="M20 200h292v-80" strokeWidth="6" opacity=".55" />
            <rect x="130" y="186" width="44" height="28" />
            <rect x="140" y="160" width="24" height="26" />
            <rect x="92" y="150" width="28" height="22" />
            <path d="M196 140v-12" />
          </>
        )}
        {model === 'microwave' && (
          <>
            <rect x="40" y="105" width="320" height="50" />
            <rect x="48" y="113" width="304" height="34" opacity=".5" />
            {[110, 200, 290].map((x) => (
              <rect key={x} x={x - 6} y="70" width="12" height="120" />
            ))}
            <path d="M70 105V80h20v25" />
            <path d="M330 105l30 25-30 25" />
            <path d="M40 220h320M40 214v12M360 214v12" opacity=".6" />
          </>
        )}
        {model === 'leak' && (
          <>
            <rect x="20" y="110" width="360" height="40" rx="20" />
            <circle cx="110" cy="130" r="28" />
            <path d="M110 102V80h40v-20h40" />
            <rect x="190" y="40" width="40" height="50" />
            <circle cx="250" cy="130" r="24" />
            <rect x="236" y="76" width="28" height="22" />
            <path d="M320 150v20m-8 0v18m16-18v24" strokeDasharray="3 4" />
          </>
        )}
        {model === 'generic' && (
          <>
            <circle cx="200" cy="130" r="90" strokeDasharray="4 6" />
            <circle cx="200" cy="130" r="56" />
            <circle cx="200" cy="130" r="18" />
            <path d="M200 20v220M90 130h220" opacity=".5" />
          </>
        )}
      </svg>
      {note && <p className="max-w-md text-center text-xs leading-relaxed text-white/55">{t.common.lab.webglFallback}</p>}
    </div>
  )
}
