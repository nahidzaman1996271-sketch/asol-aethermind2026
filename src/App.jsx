import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { LangProvider } from './lib/lang.jsx'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import AppShell from './components/AppShell.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Verify from './pages/Verify.jsx'
import Scan from './pages/Scan.jsx'
import Pricing from './pages/Pricing.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  // Braces matter: newer browsers return a Promise from scrollTo, which React would treat as a cleanup.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <LangProvider>
      {/* HashRouter: every screen works as a static file, no server rewrites needed */}
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/app" element={<AppShell />}>
            <Route index element={<Dashboard />} />
            <Route path="scan" element={<Scan />} />
            <Route path="verify" element={<Verify />} />
          </Route>
          <Route path="*" element={<Landing />} />
        </Routes>
      </HashRouter>
    </LangProvider>
  )
}
