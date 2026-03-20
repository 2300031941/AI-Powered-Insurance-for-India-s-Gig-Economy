import { createContext, useContext, useState, useCallback } from 'react'
import { mockUser, mockPlans, mockDisruptions, mockClaims } from '../services/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [onboardingData, setOnboardingData] = useState({
    persona: null,
    name: '',
    city: '',
    platform: '',
    weeklyIncome: 0,
    workHours: 0,
  })
  const [riskProfile, setRiskProfile] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [activePolicy, setActivePolicy] = useState(null)
  const [currentDisruption, setCurrentDisruption] = useState(null)
  const [currentClaim, setCurrentClaim] = useState(null)
  const [claims, setClaims] = useState([])
  const [notifications, setNotifications] = useState([])
  const [systemStatus, setSystemStatus] = useState('monitoring')

  const updateOnboardingData = useCallback((data) => {
    setOnboardingData(prev => ({ ...prev, ...data }))
  }, [])

  const completeOnboarding = useCallback((plan) => {
    const newPolicy = {
      id: `POL-${Date.now()}`,
      plan: plan,
      startDate: new Date().toISOString(),
      status: 'active',
      weeklyPremium: plan.weeklyPremium,
      coverageAmount: plan.coverage,
      user: onboardingData,
    }
    setActivePolicy(newPolicy)
    setSelectedPlan(plan)
    setUser({
      ...onboardingData,
      id: `USR-${Date.now()}`,
      policy: newPolicy,
    })
  }, [onboardingData])

  const triggerDisruption = useCallback((disruption) => {
    setCurrentDisruption(disruption)
    setSystemStatus('risk_detected')
    
    // Auto-trigger claim
    if (selectedPlan && activePolicy) {
      const claim = {
        id: `CLM-${Date.now()}`,
        policyId: activePolicy.id,
        disruption: disruption,
        status: 'processing',
        initiatedAt: new Date().toISOString(),
        estimatedPayout: calculatePayout(disruption, selectedPlan),
      }
      setCurrentClaim(claim)
    }
  }, [selectedPlan, activePolicy])

  const calculatePayout = (disruption, plan) => {
    const baseLoss = disruption.estimatedLoss || 0
    const coveragePercent = plan.riskCoverage / 100
    return Math.round(baseLoss * coveragePercent)
  }

  const processClaim = useCallback((claim) => {
    setClaims(prev => [...prev, claim])
    setCurrentClaim(claim)
  }, [])

  const completePayout = useCallback((claim) => {
    const completedClaim = {
      ...claim,
      status: 'completed',
      completedAt: new Date().toISOString(),
      actualPayout: claim.estimatedPayout,
    }
    setClaims(prev => prev.map(c => c.id === claim.id ? completedClaim : c))
    setCurrentClaim(completedClaim)
    setCurrentDisruption(null)
    setSystemStatus('monitoring')
  }, [])

  const addNotification = useCallback((notification) => {
    const id = Date.now()
    setNotifications(prev => [...prev, { ...notification, id }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 5000)
  }, [])

  const resetFlow = useCallback(() => {
    setUser(null)
    setOnboardingData({
      persona: null,
      name: '',
      city: '',
      platform: '',
      weeklyIncome: 0,
      workHours: 0,
    })
    setRiskProfile(null)
    setSelectedPlan(null)
    setActivePolicy(null)
    setCurrentDisruption(null)
    setCurrentClaim(null)
  }, [])

  const value = {
    user,
    setUser,
    onboardingData,
    updateOnboardingData,
    riskProfile,
    setRiskProfile,
    selectedPlan,
    setSelectedPlan,
    activePolicy,
    setActivePolicy,
    currentDisruption,
    setCurrentDisruption,
    currentClaim,
    setCurrentClaim,
    claims,
    processClaim,
    completePayout,
    notifications,
    addNotification,
    systemStatus,
    setSystemStatus,
    completeOnboarding,
    triggerDisruption,
    resetFlow,
    mockPlans,
    mockDisruptions,
    mockClaims,
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
