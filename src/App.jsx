import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import TopBar from './components/layout/TopBar'
import Dock from './components/layout/Dock'
import Footer from './components/layout/Footer'
import ChunkErrorBoundary from './components/layout/ChunkErrorBoundary'
import Home from './pages/Home'

const Work = lazy(() => import('./pages/Work'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const About = lazy(() => import('./pages/About'))
const Stack = lazy(() => import('./pages/Stack'))
const Experience = lazy(() => import('./pages/Experience'))
const Wins = lazy(() => import('./pages/Wins'))
const Lab = lazy(() => import('./pages/Lab'))
const Contact = lazy(() => import('./pages/Contact'))

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  // A successful render means we are not stuck in a chunk-load failure.
  useEffect(() => {
    sessionStorage.removeItem('chunk-reload-attempted')
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <main className="flex-1">
        <ChunkErrorBoundary>
          <Suspense fallback={<div className="wrap mono py-24 text-sm text-[var(--muted)]">Loading…</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Work />} />
              <Route path="/work/classence-prep" element={<Navigate to="/work/classence" replace />} />
              <Route path="/work/:slug" element={<ProjectDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/about/stack" element={<Stack />} />
              <Route path="/about/experience" element={<Experience />} />
              <Route path="/about/wins" element={<Wins />} />
              <Route path="/lab" element={<Lab />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </ChunkErrorBoundary>
      </main>
      <Footer />
      <Dock />
    </div>
  )
}
