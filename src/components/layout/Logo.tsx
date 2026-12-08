import { Link } from 'react-router-dom'
import { ROUTES } from '../../config/routes'

export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path d="M20 3 34 10v10.5C34 29 28 34.6 20 37 12 34.6 6 29 6 20.5V10z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M20 8.5 29.5 13v7.6c0 5.8-4 9.8-9.5 11.6-5.5-1.8-9.5-5.8-9.5-11.6V13z" fill="none" stroke="var(--color-accent)" strokeWidth="1" opacity=".7" />
      <circle cx="20" cy="20" r="4.2" fill="var(--color-steel)" />
      <path d="M20 12v3.2M20 24.8V28M12 20h3.2M24.8 20H28" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to={ROUTES.home} onClick={onClick} className="group flex items-center gap-3 text-white" aria-label="SAFECORE — Home">
      <LogoMark className="h-9 w-9 transition-transform duration-700 ease-out group-hover:rotate-[30deg]" />
      <span className="text-[15px] font-extrabold tracking-[0.32em]">SAFECORE</span>
    </Link>
  )
}
