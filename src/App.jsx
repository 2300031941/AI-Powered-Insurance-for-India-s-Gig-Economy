import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Landing from './pages/Landing'
import PersonaSelection from './pages/PersonaSelection'
import Onboarding from './pages/Onboarding'
import RiskProfiling from './pages/RiskProfiling'
import PlanSelection from './pages/PlanSelection'
import Dashboard from './pages/Dashboard'
import DisruptionSimulation from './pages/DisruptionSimulation'
import ClaimTrigger from './pages/ClaimTrigger'
import Payout from './pages/Payout'
import FraudDetection from './pages/FraudDetection'
import Analytics from './pages/Analytics'
import Layout from './layouts/Layout'

function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/persona" element={<PersonaSelection />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/risk-profiling" element={<RiskProfiling />} />
        <Route path="/plans" element={<PlanSelection />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/disruption" element={<DisruptionSimulation />} />
          <Route path="/claim-trigger" element={<ClaimTrigger />} />
          <Route path="/payout" element={<Payout />} />
          <Route path="/fraud-detection" element={<FraudDetection />} />
          <Route path="/analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}

export default App
