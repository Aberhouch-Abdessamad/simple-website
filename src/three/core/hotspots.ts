/** Hotspot state shared by procedural models (passed as props across the Canvas boundary). */
export interface HotspotContext {
  /** Hotspot id → number and short label. Ids missing from the map are not rendered. */
  items: Record<string, { n: number; label: string }>
  activeId: string | null
  onSelect: (id: string) => void
  visible: boolean
}

export const NO_HOTSPOTS: HotspotContext = { items: {}, activeId: null, onSelect: () => {}, visible: false }
