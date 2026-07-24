import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'

// The admin dashboard is only reached by staff, so it is split out of the
// initial bundle rather than shipped to every landing-page visitor.
const Admin = lazy(() => import('./pages/Admin'))

/** Neutral placeholder while the admin chunk downloads. */
function RouteFallback() {
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <p className="text-sm text-ink-muted" role="status">
        Loading…
      </p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/admin"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Admin />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
