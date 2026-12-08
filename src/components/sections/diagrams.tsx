import type { LucideIcon } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import type { IndustryKey } from '../../content/types'
import { gsap, reducedMotion } from '../../lib/gsap'

/* ------------------------------------------------------------------ flow diagram */

/**
 * Technical flow diagram used next to scroll-driven processes.
 * Nodes light up as the corresponding step becomes active.
 */
export function FlowDiagram({ nodes, active }: { nodes: { icon: LucideIcon; label: string }[]; active: number }) {
  const W = 440
  const rowH = 96
  const H = nodes.length * rowH + 40
  const pos = nodes.map((_, i) => ({ x: i % 2 === 0 ? 120 : 320, y: 60 + i * rowH }))

  return (
    <figure className="corner-marks border border-white/10 bg-ink/40 p-6">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={nodes.map((n) => n.label).join(' → ')}>
        <defs>
          <pattern id="flow-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgb(88 184 210 / .06)" />
          </pattern>
        </defs>
        <rect width={W} height={H} fill="url(#flow-grid)" />
        {pos.slice(0, -1).map((p, i) => {
          const q = pos[i + 1]
          const done = active > i
          return (
            <g key={`l${i}`}>
              <path d={`M${p.x} ${p.y} C ${p.x} ${p.y + 50}, ${q.x} ${q.y - 50}, ${q.x} ${q.y}`} fill="none" stroke="rgb(255 255 255 / .14)" strokeWidth="1.2" />
              <path
                d={`M${p.x} ${p.y} C ${p.x} ${p.y + 50}, ${q.x} ${q.y - 50}, ${q.x} ${q.y}`}
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="1.6"
                strokeDasharray="6 6"
                style={{ opacity: done ? 1 : 0, transition: 'opacity .6s' }}
              >
                {done && <animate attributeName="stroke-dashoffset" from="24" to="0" dur="1s" repeatCount="indefinite" />}
              </path>
            </g>
          )
        })}
        {nodes.map((n, i) => {
          const p = pos[i]
          const on = active >= i
          const current = active === i
          const Icon = n.icon
          return (
            <g key={n.label} style={{ transition: 'opacity .5s', opacity: on ? 1 : 0.45 }}>
              {current && (
                <circle cx={p.x} cy={p.y} r="34" fill="none" stroke="var(--color-accent)" strokeOpacity=".4">
                  <animate attributeName="r" from="30" to="44" dur="1.8s" repeatCount="indefinite" />
                  <animate attributeName="stroke-opacity" from=".5" to="0" dur="1.8s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx={p.x} cy={p.y} r="28" fill={on ? '#183f5b' : '#10283f'} stroke={on ? 'var(--color-accent)' : 'rgb(255 255 255 / .25)'} />
              <Icon x={p.x - 11} y={p.y - 11} width={22} height={22} color={on ? '#58b8d2' : '#9fb0bd'} strokeWidth={1.5} aria-hidden />
              <text
                x={i % 2 === 0 ? p.x + 44 : p.x - 44}
                y={p.y + 4}
                textAnchor={i % 2 === 0 ? 'start' : 'end'}
                fill={current ? '#fff' : 'rgb(255 255 255 / .6)'}
                fontSize="13"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {n.label}
              </text>
              <text x={i % 2 === 0 ? p.x + 44 : p.x - 44} y={p.y - 14} textAnchor={i % 2 === 0 ? 'start' : 'end'} fill="#58b8d2" fontSize="9" letterSpacing="2" fontFamily="var(--font-sans)">
                {String(i + 1).padStart(2, '0')}
              </text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

/* ------------------------------------------------------------------ waveguide TE10 */

export function WaveguideDiagram({ labels }: { labels: { crossSection: string; field: string; broadWall: string; narrowWall: string; propagation: string; cutoff: string } }) {
  const arrows = Array.from({ length: 11 }, (_, i) => {
    const x = 60 + (i + 0.5) * (280 / 11)
    const amp = Math.sin(((i + 0.5) / 11) * Math.PI)
    return { x, amp }
  })
  return (
    <figure className="corner-marks border border-white/10 bg-ink/40 p-6">
      <svg viewBox="0 0 400 420" className="h-auto w-full" role="img" aria-label={`${labels.crossSection}. ${labels.cutoff}`}>
        <text x="20" y="28" fill="#58b8d2" fontSize="10" letterSpacing="2" fontFamily="var(--font-sans)">
          {labels.crossSection.toUpperCase()}
        </text>
        {/* cross-section */}
        <rect x="60" y="60" width="280" height="130" fill="rgb(24 63 91 / .35)" stroke="#e5edf1" strokeWidth="2" />
        {arrows.map((a, i) => (
          <g key={i} opacity={0.25 + a.amp * 0.75}>
            <line x1={a.x} y1={182} x2={a.x} y2={70} stroke="#58b8d2" strokeWidth={0.8 + a.amp * 2.2} />
            <path d={`M${a.x - 4} ${76}L${a.x} ${68}L${a.x + 4} ${76}`} fill="none" stroke="#58b8d2" strokeWidth="1.4" />
          </g>
        ))}
        {/* amplitude curve */}
        <path d={`M60 230 ${arrows.map((a) => `L${a.x} ${230 - a.amp * 26}`).join(' ')} L340 230`} fill="none" stroke="#f2a541" strokeWidth="1.4" />
        <text x="60" y="252" fill="rgb(255 255 255 / .55)" fontSize="11" fontFamily="var(--font-sans)">
          {labels.field}
        </text>
        {/* dimensions */}
        <path d="M60 44H340M60 38v12M340 38v12" stroke="rgb(255 255 255 / .5)" />
        <text x="200" y="36" textAnchor="middle" fill="#fff" fontSize="11" fontFamily="var(--font-sans)">
          {labels.broadWall}
        </text>
        <path d="M356 60V190M350 60h12M350 190h12" stroke="rgb(255 255 255 / .5)" />
        <text x="372" y="130" fill="#fff" fontSize="11" fontFamily="var(--font-sans)" transform="rotate(90 372 130)" textAnchor="middle">
          {labels.narrowWall}
        </text>
        {/* propagation side view */}
        <line x1="40" y1="330" x2="360" y2="330" stroke="rgb(255 255 255 / .2)" />
        <path
          d={`M40 330 ${Array.from({ length: 65 }, (_, i) => {
            const x = 40 + i * 5
            return `L${x} ${330 - Math.sin(i * 0.39) * 22}`
          }).join(' ')}`}
          fill="none"
          stroke="#58b8d2"
          strokeWidth="1.6"
        >
          <animateTransform attributeName="transform" type="translate" from="0 0" to="16 0" dur="1.2s" repeatCount="indefinite" />
        </path>
        <path d="M300 372h50M342 366l8 6-8 6" fill="none" stroke="#fff" strokeWidth="1.2" />
        <text x="290" y="376" textAnchor="end" fill="rgb(255 255 255 / .6)" fontSize="11" fontFamily="var(--font-sans)">
          {labels.propagation}
        </text>
        <text x="40" y="408" fill="#58b8d2" fontSize="15" fontWeight="700" fontFamily="var(--font-sans)">
          {labels.cutoff}
        </text>
      </svg>
    </figure>
  )
}

/* ------------------------------------------------------------------ philosophy drawing */

/** Technical drawing whose strokes are drawn as the section scrolls into view. */
export function TechnicalDrawing({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)

  useLayoutEffect(() => {
    const svg = ref.current
    if (!svg || reducedMotion()) return
    const ctx = gsap.context(() => {
      const paths = svg.querySelectorAll<SVGGeometryElement>('[data-draw]')
      paths.forEach((p) => {
        const len = p.getTotalLength()
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
      })
      gsap.to(paths, {
        strokeDashoffset: 0,
        ease: 'none',
        stagger: 0.05,
        scrollTrigger: { trigger: svg, start: 'top 85%', end: 'bottom 40%', scrub: 0.8 },
      })
      gsap.to(svg.querySelector('[data-spin]'), { rotate: 360, transformOrigin: '50% 50%', duration: 60, ease: 'none', repeat: -1 })
    }, svg)
    return () => ctx.revert()
  }, [])

  return (
    <svg ref={ref} viewBox="0 0 500 500" className={className} fill="none" aria-hidden>
      <g stroke="rgb(88 184 210 / .9)" strokeWidth="1">
        <circle data-draw cx="250" cy="250" r="200" />
        <circle data-draw cx="250" cy="250" r="150" strokeDasharray="2 6" />
        <circle data-draw cx="250" cy="250" r="90" />
        <circle data-draw cx="250" cy="250" r="34" />
        <path data-draw d="M250 20V480M20 250H480" stroke="rgb(229 237 241 / .35)" />
        <path data-draw d="M108 108L392 392M392 108L108 392" stroke="rgb(229 237 241 / .15)" />
        <rect data-draw x="160" y="210" width="180" height="80" />
        <rect data-draw x="176" y="226" width="148" height="48" stroke="rgb(229 237 241 / .5)" />
        <path data-draw d="M160 320H340M160 314v12M340 314v12" stroke="rgb(229 237 241 / .6)" />
        <path data-draw d="M370 210V290M364 210h12M364 290h12" stroke="rgb(229 237 241 / .6)" />
        <path data-draw d="M250 50a200 200 0 0 1 173 100" stroke="#f2a541" strokeWidth="1.5" />
      </g>
      <g data-spin>
        {Array.from({ length: 72 }, (_, i) => {
          const a = (i / 72) * Math.PI * 2
          const r1 = 200
          const r2 = i % 6 === 0 ? 186 : 194
          return (
            <line
              key={i}
              x1={250 + Math.cos(a) * r1}
              y1={250 + Math.sin(a) * r1}
              x2={250 + Math.cos(a) * r2}
              y2={250 + Math.sin(a) * r2}
              stroke="rgb(229 237 241 / .4)"
            />
          )
        })}
      </g>
      <text x="350" y="304" fill="rgb(229 237 241 / .6)" fontSize="10" fontFamily="var(--font-sans)">
        Ø 0.02
      </text>
      <text x="380" y="254" fill="rgb(229 237 241 / .6)" fontSize="10" fontFamily="var(--font-sans)">
        b
      </text>
      <text x="246" y="338" fill="rgb(229 237 241 / .6)" fontSize="10" fontFamily="var(--font-sans)">
        a
      </text>
    </svg>
  )
}

/* ------------------------------------------------------------------ industry glyphs */

/** Distinct line-art composition per industry. */
export function IndustryGlyph({ industry, className = '' }: { industry: IndustryKey; className?: string }) {
  const s = { stroke: 'currentColor', strokeWidth: 1.2, fill: 'none' } as const
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden>
      <g {...s}>
        {industry === 'water' && (
          <>
            <path d="M20 150h200M20 170h200" />
            <path d="M60 150V90h50v-30M180 150V110h-40" />
            <circle cx="110" cy="52" r="10" />
            <circle cx="60" cy="150" r="6" />
            <circle cx="180" cy="150" r="6" />
            <path d="M120 200c0-10 10-18 10-24 0 6 10 14 10 24a10 10 0 0 1-20 0z" stroke="var(--color-accent)" />
            {[40, 80, 120, 160, 200].map((x) => (
              <path key={x} d={`M${x} 170v14`} opacity=".5" />
            ))}
          </>
        )}
        {industry === 'fireSafety' && (
          <>
            <path d="M100 190V110c0-14 10-22 20-22s20 8 20 22v80" />
            <rect x="92" y="186" width="56" height="10" />
            <path d="M100 140H82M140 140h18M120 150v18" />
            <circle cx="120" cy="80" r="6" />
            <path d="M40 210h160" />
            <path d="M120 40c10 12 18 20 18 32a18 18 0 0 1-36 0c0-8 6-14 10-20 2 6 4 8 8 10 0-8-2-14 0-22z" stroke="var(--color-signal)" />
            <circle cx="120" cy="140" r="78" strokeDasharray="3 6" opacity=".5" />
          </>
        )}
        {industry === 'industrial' && (
          <>
            <path d="M30 200V120l40 24V120l40 24V120l40 24V80h20v-30h20v150z" />
            <path d="M20 200h200" />
            <rect x="50" y="160" width="20" height="20" />
            <rect x="100" y="160" width="20" height="20" />
            <rect x="150" y="160" width="20" height="20" />
            <path d="M180 50c10-12 24-12 30-4" opacity=".6" />
            <circle cx="200" cy="200" r="10" stroke="var(--color-accent)" />
          </>
        )}
        {industry === 'telecom' && (
          <>
            <path d="M120 210L90 90h60z" />
            <path d="M100 130h40M96 160h48M93 185h54" opacity=".6" />
            <path d="M120 90V60" />
            <circle cx="120" cy="54" r="6" stroke="var(--color-accent)" />
            {[22, 40, 58].map((r) => (
              <path key={r} d={`M${120 - r} ${54 - r * 0.2}a${r} ${r} 0 0 1 ${r * 2} 0`} stroke="var(--color-accent)" opacity={1 - r / 80} />
            ))}
            <path d="M30 210h180" />
          </>
        )}
        {industry === 'engineering' && (
          <>
            <circle cx="120" cy="120" r="50" />
            <circle cx="120" cy="120" r="18" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i / 12) * Math.PI * 2
              return <path key={i} d={`M${120 + Math.cos(a) * 50} ${120 + Math.sin(a) * 50}L${120 + Math.cos(a) * 62} ${120 + Math.sin(a) * 62}`} />
            })}
            <path d="M40 200h160M40 194v12M200 194v12" stroke="var(--color-accent)" />
            <path d="M20 120h30M190 120h30M120 20v30M120 190v30" opacity=".5" />
          </>
        )}
      </g>
    </svg>
  )
}
