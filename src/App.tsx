import { MotionConfig } from 'framer-motion'
import { BrowserRouter } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { I18nProvider } from './i18n/I18nProvider'

export default function App() {
  return (
    <I18nProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Layout />
        </BrowserRouter>
      </MotionConfig>
    </I18nProvider>
  )
}
