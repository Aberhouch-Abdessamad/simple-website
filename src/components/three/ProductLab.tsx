import { AnimatePresence, motion } from 'framer-motion'
import { Droplets, Layers, Minus, Plus, Power, RotateCcw } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import type { Hotspot as HotspotData } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import { useIsTouch, usePrefersReducedMotion } from '../../lib/hooks'
import { EASE } from '../../lib/motion'
import type { HotspotContext } from '../../three/core/hotspots'
import { VIEW_DIRS, type LabModel, type ViewPreset } from '../../three/labConfig'
import { ConfirmBadge } from '../ui/Status'
import { BlueprintFallback } from './BlueprintFallback'
import { SceneMount } from './SceneMount'
import { LabScene } from './scenes'

const VIEWS: ViewPreset[] = ['front', 'side', 'top', 'iso']

function ToolButton({ label, onClick, active, children }: { label: string; onClick: () => void; active?: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={`flex h-10 min-w-10 items-center justify-center gap-2 border px-3 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors ${
        active ? 'border-accent bg-accent text-ink' : 'border-white/15 bg-ink/70 text-white/80 backdrop-blur hover:border-accent hover:text-white'
      }`}
    >
      {children}
    </button>
  )
}

/**
 * Interactive 3D inspection: rotate, zoom, viewing angles, exploded view and hotspots.
 * With several models, tabs switch between dedicated scenes.
 */
export function ProductLab({ models, idPrefix = 'lab' }: { models: LabModel[]; idPrefix?: string }) {
  const { t } = useI18n()
  const c = t.common
  const touch = useIsTouch()
  const reduced = usePrefersReducedMotion()

  const [model, setModel] = useState<LabModel>(models[0])
  const [explode, setExplode] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [view, setView] = useState({ dir: VIEW_DIRS.iso, nonce: 0, preset: 'iso' as ViewPreset })
  const [zoom, setZoom] = useState({ factor: 1, nonce: 0 })
  const [interacted, setInteracted] = useState(false)
  const [leak, setLeak] = useState(true)
  const [valveClosed, setValveClosed] = useState(false)

  const hotspotsData: Record<LabModel, HotspotData[]> = {
    fire: t.fire.architecture.hotspots,
    microwave: t.microwave.lab.hotspots,
    leak: t.leak.architecture.hotspots,
  }
  const list = hotspotsData[model]
  const current = list.find((h) => h.id === selected) ?? null

  const ctx: HotspotContext = useMemo(
    () => ({
      items: Object.fromEntries(list.map((h, i) => [h.id, { n: i + 1, label: h.title }])),
      activeId: selected,
      onSelect: (id: string) => {
        setInteracted(true)
        setSelected((s) => (s === id ? null : id))
      },
      visible: true,
    }),
    [list, selected],
  )

  const switchModel = (m: LabModel) => {
    setModel(m)
    setSelected(null)
    setExplode(false)
    setView({ dir: VIEW_DIRS.iso, nonce: 0, preset: 'iso' })
    setZoom({ factor: 1, nonce: 0 })
  }

  const act = (fn: () => void) => () => {
    setInteracted(true)
    fn()
  }

  const tabId = (m: LabModel) => `${idPrefix}-tab-${m}`
  const panelId = `${idPrefix}-panel`

  return (
    <div>
      {models.length > 1 && (
        <div role="tablist" aria-label={c.lab.components} className="mb-6 flex flex-wrap gap-x-8 gap-y-3 border-b border-white/10">
          {models.map((m, i) => (
            <button
              key={m}
              id={tabId(m)}
              role="tab"
              type="button"
              aria-selected={model === m}
              aria-controls={panelId}
              onClick={() => switchModel(m)}
              className={`relative -mb-px flex items-center gap-3 pb-4 text-sm font-semibold transition-colors ${model === m ? 'text-white' : 'text-white/50 hover:text-white'}`}
            >
              <span className="tech-label">0{i + 1}</span>
              {c.solutions[m].name}
              {model === m && <motion.span layoutId={`${idPrefix}-tab-bar`} className="absolute inset-x-0 bottom-0 h-px bg-accent" />}
            </button>
          ))}
        </div>
      )}

      <div id={panelId} role={models.length > 1 ? 'tabpanel' : undefined} aria-labelledby={models.length > 1 ? tabId(model) : undefined} className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* Canvas */}
        <div className="corner-marks relative border border-white/10 bg-[radial-gradient(ellipse_at_50%_40%,#183f5b_0%,#091725_70%)]" onPointerDown={() => setInteracted(true)}>
          <SceneMount keepMounted className="h-[56vh] min-h-[380px] w-full lg:h-[640px]" fallback={<BlueprintFallback model={model} note />}>
            <LabScene
              key={model}
              model={model}
              explode={explode}
              hotspots={ctx}
              view={view}
              zoom={zoom}
              autoRotate={!interacted && !reduced}
              leak={leak}
              valveClosed={valveClosed}
            />
          </SceneMount>

          <div className="pointer-events-none absolute top-4 left-4 flex flex-col gap-1">
            <span className="tech-label">{c.solutions[model].name}</span>
            <span className="text-[11px] text-white/50">{touch ? c.lab.touchInstructions : c.lab.instructions}</span>
          </div>

          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={c.lab.views.label}>
              {VIEWS.map((v) => (
                <ToolButton key={v} label={c.lab.views[v]} active={view.preset === v} onClick={act(() => setView((s) => ({ dir: VIEW_DIRS[v], nonce: s.nonce + 1, preset: v })))}>
                  {c.lab.views[v]}
                </ToolButton>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <ToolButton label={c.lab.zoomIn} onClick={act(() => setZoom((z) => ({ factor: 0.78, nonce: z.nonce + 1 })))}>
                <Plus className="h-4 w-4" aria-hidden />
              </ToolButton>
              <ToolButton label={c.lab.zoomOut} onClick={act(() => setZoom((z) => ({ factor: 1.28, nonce: z.nonce + 1 })))}>
                <Minus className="h-4 w-4" aria-hidden />
              </ToolButton>
              <ToolButton
                label={c.lab.reset}
                onClick={act(() => {
                  setSelected(null)
                  setExplode(false)
                  setView((s) => ({ dir: VIEW_DIRS.iso, nonce: s.nonce + 1, preset: 'iso' }))
                })}
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
              </ToolButton>
              {model !== 'leak' ? (
                <ToolButton label={explode ? c.lab.assemble : c.lab.explode} active={explode} onClick={act(() => setExplode((e) => !e))}>
                  <Layers className="h-4 w-4" aria-hidden />
                  <span className="hidden sm:inline">{explode ? c.lab.assemble : c.lab.explode}</span>
                </ToolButton>
              ) : (
                <>
                  <ToolButton label={leak ? c.lab.stopLeak : c.lab.simulateLeak} active={leak} onClick={act(() => setLeak((l) => !l))}>
                    <Droplets className="h-4 w-4" aria-hidden />
                    <span className="hidden sm:inline">{leak ? c.lab.stopLeak : c.lab.simulateLeak}</span>
                  </ToolButton>
                  <ToolButton label={valveClosed ? c.lab.openValve : c.lab.closeValve} active={valveClosed} onClick={act(() => setValveClosed((v) => !v))}>
                    <Power className="h-4 w-4" aria-hidden />
                    <span className="hidden sm:inline">{valveClosed ? c.lab.openValve : c.lab.closeValve}</span>
                  </ToolButton>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Component list & description */}
        <div className="flex flex-col">
          <h3 className="tech-label mb-4">{c.lab.components}</h3>
          <ol className="border-t border-white/10">
            {list.map((h, i) => (
              <li key={h.id} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => ctx.onSelect(h.id)}
                  aria-pressed={selected === h.id}
                  className={`group flex w-full items-center gap-4 py-3.5 text-left text-sm transition-colors ${selected === h.id ? 'text-accent' : 'text-white/75 hover:text-white'}`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold tabular-nums ${
                      selected === h.id ? 'border-accent bg-accent text-ink' : 'border-white/30'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1 font-medium">{h.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="relative mt-6 min-h-[170px] border border-white/10 bg-white/[0.02] p-5" aria-live="polite">
            <AnimatePresence mode="wait">
              {current ? (
                <motion.div key={current.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } }} exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}>
                  <span className="tech-label">
                    {c.lab.hotspotLabel} {String(list.indexOf(current) + 1).padStart(2, '0')}
                  </span>
                  <h4 className="mt-2 text-lg font-bold">{current.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{current.text}</p>
                  <ConfirmBadge status={current.status} className="mt-4" />
                </motion.div>
              ) : (
                <motion.p key="prompt" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm leading-relaxed text-white/50">
                  {c.lab.selectPrompt}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <p className="mt-4 text-[11px] text-white/40">{c.status.illustrative}</p>
        </div>
      </div>
    </div>
  )
}
