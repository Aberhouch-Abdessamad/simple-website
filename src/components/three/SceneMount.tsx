import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { useI18n } from '../../i18n/useI18n'
import { useNearViewport } from '../../lib/hooks'
import { hasWebGL } from '../../lib/webgl'

function SceneLoader({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center" role="status">
      <div className="flex flex-col items-center gap-4">
        <span className="relative h-10 w-10">
          <span className="absolute inset-0 animate-spin rounded-full border border-white/10 border-t-accent" />
        </span>
        <span className="tech-label">{label}</span>
      </div>
    </div>
  )
}

/**
 * Mounts a WebGL scene only when its container is near the viewport and
 * unmounts it when it leaves (unless `keepMounted`), limiting the number of
 * live WebGL contexts. Shows `fallback` when WebGL is unavailable.
 */
export function SceneMount({
  children,
  fallback,
  className = '',
  keepMounted = false,
  label,
}: {
  children: ReactNode
  fallback: ReactNode
  className?: string
  keepMounted?: boolean
  /** Accessible description for decorative (non-interactive) scenes. */
  label?: string
}) {
  const { t } = useI18n()
  const [ref, near] = useNearViewport<HTMLDivElement>('300px')
  const [mounted, setMounted] = useState(false)
  const [supported] = useState(() => hasWebGL())

  useEffect(() => {
    if (near) setMounted(true)
    else if (!keepMounted) setMounted(false)
  }, [near, keepMounted])

  return (
    <div ref={ref} className={`relative ${className}`} {...(label ? { role: 'img', 'aria-label': label } : {})}>
      {!supported ? (
        fallback
      ) : mounted ? (
        <Suspense fallback={<SceneLoader label={t.common.lab.loading} />}>{children}</Suspense>
      ) : (
        <SceneLoader label={t.common.lab.loading} />
      )}
    </div>
  )
}
