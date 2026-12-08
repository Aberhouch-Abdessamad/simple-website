import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { useI18n } from '../../i18n/useI18n'
import { ScrollTrigger } from '../../lib/gsap'
import { EASE } from '../../lib/motion'
import { Footer } from './Footer'
import { Header } from './Header'

const HomePage = lazy(() => import('../../pages/HomePage'))
const SolutionsPage = lazy(() => import('../../pages/SolutionsPage'))
const FireHydrantPage = lazy(() => import('../../pages/FireHydrantPage'))
const MicrowavePage = lazy(() => import('../../pages/MicrowavePage'))
const LeakDetectionPage = lazy(() => import('../../pages/LeakDetectionPage'))
const IndustriesPage = lazy(() => import('../../pages/IndustriesPage'))
const AboutPage = lazy(() => import('../../pages/AboutPage'))
const ContactPage = lazy(() => import('../../pages/ContactPage'))
const NotFoundPage = lazy(() => import('../../pages/NotFoundPage'))


function PageLoader() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center" role="status" aria-live="polite">
      <span className="h-px w-24 overflow-hidden bg-white/10">
        <span className="animate-scroll-line block h-full w-full bg-accent" />
      </span>
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  // Scroll to an anchor (e.g. /#lab) once the new page has rendered.
  useEffect(() => {
    if (!location.hash) return
    const id = decodeURIComponent(location.hash.slice(1))
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 900)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash])

  return (
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.5, ease: EASE } }}
        exit={{ opacity: 0, transition: { duration: 0.35, ease: EASE } }}
        onAnimationComplete={() => ScrollTrigger.refresh()}
      >
        {/* Curtain transition */}
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] origin-top bg-navy"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0, transition: { duration: 0.8, ease: EASE, delay: 0.05 } }}
          exit={{ scaleY: 1, transition: { duration: 0.35, ease: EASE } }}
        />
        <Suspense fallback={<PageLoader />}>
          <Routes location={location}>
            <Route path={ROUTES.home} element={<HomePage />} />
            <Route path={ROUTES.solutions} element={<SolutionsPage />} />
            <Route path={ROUTES.fire} element={<FireHydrantPage />} />
            <Route path={ROUTES.microwave} element={<MicrowavePage />} />
            <Route path={ROUTES.leak} element={<LeakDetectionPage />} />
            <Route path={ROUTES.industries} element={<IndustriesPage />} />
            <Route path={ROUTES.about} element={<AboutPage />} />
            <Route path={ROUTES.contact} element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )
}

export function Layout() {
  const { t } = useI18n()
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] rounded-sm bg-accent px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t.common.nav.skipToContent}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <AnimatedRoutes />
      </main>
      <Footer />
    </>
  )
}
