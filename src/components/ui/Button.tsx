import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'outline' | 'light' | 'link'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  className?: string
  icon?: boolean
}

type ButtonProps = BaseProps &
  (
    | { to: string; href?: never; onClick?: () => void; type?: never; disabled?: never }
    | { href: string; to?: never; onClick?: never; type?: never; disabled?: never }
    | { to?: never; href?: never; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean }
  )

const styles: Record<Variant, string> = {
  primary:
    'bg-accent text-ink before:bg-white hover:text-ink px-7 py-4 text-[13px] font-bold tracking-[0.14em] uppercase',
  outline:
    'border border-white/25 text-white before:bg-white hover:text-ink px-7 py-4 text-[13px] font-bold tracking-[0.14em] uppercase',
  light:
    'border border-navy/25 text-navy before:bg-navy hover:text-white px-7 py-4 text-[13px] font-bold tracking-[0.14em] uppercase',
  link: 'text-accent hover:text-white text-[13px] font-bold tracking-[0.14em] uppercase before:hidden',
}

/**
 * Premium button with a vertical fill sweep and arrow nudge on hover.
 * Renders a router Link, an anchor or a native button.
 */
export function Button(props: ButtonProps) {
  const { children, variant = 'primary', className = '', icon = true } = props
  const cls = `group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden transition-colors duration-500 ease-[cubic-bezier(.16,1,.3,1)]
    before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(.16,1,.3,1)] hover:before:scale-y-100
    focus-visible:outline-2 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-60 ${styles[variant]} ${className}`

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="relative flex h-4 w-4 overflow-hidden" aria-hidden>
          <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-5" />
          <ArrowRight className="absolute h-4 w-4 -translate-x-5 transition-transform duration-500 group-hover:translate-x-0" />
        </span>
      )}
    </>
  )

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={cls} onClick={props.onClick}>
        {content}
      </Link>
    )
  }
  if (props.href !== undefined) {
    return (
      <a href={props.href} className={cls}>
        {content}
      </a>
    )
  }
  return (
    <button type={props.type ?? 'button'} onClick={props.onClick} disabled={props.disabled} className={cls}>
      {content}
    </button>
  )
}
