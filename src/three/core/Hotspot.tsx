import { Html } from '@react-three/drei'
import type { HotspotContext } from './hotspots'

/** Numbered, clickable 3D annotation rendered as accessible HTML. */
export function Hotspot({ ctx, id, position }: { ctx: HotspotContext; id: string; position: [number, number, number] }) {
  const item = ctx.items[id]
  if (!ctx.visible || !item) return null
  const active = ctx.activeId === id
  return (
    <Html position={position} center zIndexRange={[30, 0]} style={{ pointerEvents: 'auto' }}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          ctx.onSelect(id)
        }}
        aria-pressed={active}
        aria-label={`${item.n}. ${item.label}`}
        className="group relative flex items-center"
      >
        <span
          className={`relative flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-bold tabular-nums backdrop-blur transition-all duration-300 ${
            active ? 'scale-110 border-accent bg-accent text-ink' : 'border-white/60 bg-ink/70 text-white hover:border-accent hover:text-accent'
          }`}
        >
          {item.n}
          {!active && <span className="absolute inset-0 animate-ping rounded-full border border-accent/50 [animation-duration:2.4s]" aria-hidden />}
        </span>
        <span
          className={`pointer-events-none absolute left-9 whitespace-nowrap border border-white/15 bg-ink/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur transition-all duration-300 ${
            active ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
          }`}
        >
          {item.label}
        </span>
      </button>
    </Html>
  )
}
