import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import type { SolutionKey } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import { useScrolled } from '../../lib/hooks'
import { EASE } from '../../lib/motion'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'

const SOLUTION_LINKS: { key: SolutionKey; to: string }[] = [
  { key: 'fire', to: ROUTES.fire },
  { key: 'microwave', to: ROUTES.microwave },
  { key: 'leak', to: ROUTES.leak },
]

function navClass(active: boolean) {
  return `relative py-2 text-[13px] font-medium tracking-wide transition-colors ${active ? 'text-white' : 'text-white/65 hover:text-white'}`
}

function ActiveBar() {
  return <motion.span layoutId="nav-active" className="absolute -bottom-0.5 left-0 h-px w-full bg-accent" transition={{ duration: 0.5, ease: EASE }} />
}

export function Header() {
  const { t } = useI18n()
  const nav = t.common.nav
  const location = useLocation()
  const scrolled = useScrolled(24)
  const [dropdown, setDropdown] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)

  const inSolutions = location.pathname.startsWith(ROUTES.solutions)

  // Close menus on navigation
  useEffect(() => {
    setDropdown(false)
    setMobileOpen(false)
  }, [location.pathname])

  // Escape + outside click for dropdown
  useEffect(() => {
    if (!dropdown) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDropdown(false)
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdown(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [dropdown])

  // Lock scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    if (mobileOpen) document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const openDropdown = () => {
    window.clearTimeout(closeTimer.current)
    setDropdown(true)
  }
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setDropdown(false), 160)
  }

  const solid = scrolled || mobileOpen || dropdown

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? 'border-b border-white/10 bg-ink/85 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <Logo onClick={() => setMobileOpen(false)} />

        <nav aria-label={nav.mainNavigation} className="hidden items-center gap-9 lg:flex">
          <NavLink to={ROUTES.home} end className={({ isActive }) => navClass(isActive)}>
            {({ isActive }) => (
              <>
                {nav.home}
                {isActive && <ActiveBar />}
              </>
            )}
          </NavLink>

          <div ref={dropdownRef} className="relative" onMouseEnter={openDropdown} onMouseLeave={scheduleClose}>
            <button
              type="button"
              className={`${navClass(inSolutions)} flex items-center gap-1.5`}
              aria-expanded={dropdown}
              aria-controls="solutions-menu"
              onClick={() => setDropdown((v) => !v)}
            >
              {nav.solutions}
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${dropdown ? 'rotate-180' : ''}`} aria-hidden />
              {inSolutions && <ActiveBar />}
            </button>

            <AnimatePresence>
              {dropdown && (
                <motion.div
                  id="solutions-menu"
                  initial={{ opacity: 0, y: -8, clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.45, ease: EASE } }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}
                  className="absolute top-full left-1/2 mt-5 w-[min(720px,90vw)] -translate-x-1/2 border border-white/10 bg-navy/95 shadow-2xl shadow-black/40 backdrop-blur-xl"
                >
                  <div className="grid grid-cols-[1fr_1.6fr]">
                    <Link
                      to={ROUTES.solutions}
                      className="group flex flex-col justify-between border-r border-white/10 bg-grid p-6 transition-colors hover:bg-deep/40"
                    >
                      <span className="tech-label">00 / {nav.solutions}</span>
                      <span>
                        <span className="mt-10 block text-lg font-bold">{nav.solutionsOverview}</span>
                        <span className="mt-2 block text-sm text-white/60">{nav.solutionsOverviewText}</span>
                        <ArrowUpRight className="mt-5 h-5 w-5 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
                      </span>
                    </Link>
                    <ul className="divide-y divide-white/10">
                      {SOLUTION_LINKS.map((s, i) => (
                        <motion.li
                          key={s.key}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0, transition: { delay: 0.08 + i * 0.06, duration: 0.4, ease: EASE } }}
                        >
                          <NavLink
                            to={s.to}
                            className={({ isActive }) =>
                              `group flex items-start gap-5 p-5 transition-colors hover:bg-white/[0.04] ${isActive ? 'bg-white/[0.04]' : ''}`
                            }
                          >
                            <span className="tech-label pt-1">0{i + 1}</span>
                            <span className="flex-1">
                              <span className="block text-[15px] font-semibold">{t.common.solutions[s.key].name}</span>
                              <span className="mt-1 block text-[13px] text-white/55">{t.common.solutions[s.key].short}</span>
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-white/30 transition-all duration-300 group-hover:text-accent" aria-hidden />
                          </NavLink>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {(
            [
              [ROUTES.industries, nav.industries],
              [ROUTES.about, nav.about],
              [ROUTES.contact, nav.contact],
            ] as const
          ).map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => navClass(isActive)}>
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && <ActiveBar />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <LanguageSwitcher className="hidden sm:flex" />
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center border border-white/15 text-white lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? nav.close : nav.menu}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.6, ease: EASE } }}
            exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.4, ease: EASE } }}
            className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-ink bg-grid lg:hidden"
          >
            <nav aria-label={nav.mainNavigation} className="container-x flex min-h-full flex-col justify-between py-8">
              <ul className="space-y-1">
                {(
                  [
                    [ROUTES.home, nav.home],
                    [ROUTES.solutions, nav.solutionsOverview],
                    ...SOLUTION_LINKS.map((s) => [s.to, t.common.solutions[s.key].name] as const),
                    [ROUTES.industries, nav.industries],
                    [ROUTES.about, nav.about],
                    [ROUTES.contact, nav.contact],
                  ] as const
                ).map(([to, label], i) => {
                  const isSub = SOLUTION_LINKS.some((s) => s.to === to)
                  return (
                    <motion.li
                      key={to}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.05, duration: 0.5, ease: EASE } }}
                    >
                      <NavLink
                        to={to}
                        end={to === ROUTES.home || to === ROUTES.solutions}
                        className={({ isActive }) =>
                          `flex items-center justify-between border-b border-white/10 py-4 ${isSub ? 'pl-6 text-lg' : 'text-2xl font-bold'} ${
                            isActive ? 'text-accent' : 'text-white'
                          }`
                        }
                      >
                        {label}
                        <ArrowUpRight className="h-5 w-5 opacity-40" aria-hidden />
                      </NavLink>
                    </motion.li>
                  )
                })}
              </ul>
              <div className="mt-10 flex items-center justify-between">
                <LanguageSwitcher />
                <span className="tech-label">{t.common.brand.statement}</span>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
