import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Check, 
  Shield, 
  ArrowRight,
  Sparkles,
  Zap,
  Clock,
  AlertTriangle,
  RefreshCw
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { mockPlans } from '../services/mockData'

export default function PlanSelection() {
  const navigate = useNavigate()
  const { onboardingData, completeOnboarding } = useApp()
  const [selectedPlanId, setSelectedPlanId] = useState('plan-smart')

  const selectedPlan = mockPlans.find(p => p.id === selectedPlanId)

  const handleSelectPlan = (plan) => {
    setSelectedPlanId(plan.id)
  }

  const handleGetStarted = () => {
    if (selectedPlan) {
      completeOnboarding(selectedPlan)
      navigate('/dashboard')
    }
  }

  // Calculate recommended plan based on risk
  const recommendedPlanId = 'plan-smart' // Default recommendation

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-xl border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-display font-bold gradient-text">GigShield</span>
          </div>
          <div className="text-dark-textMuted text-sm">
            Step 4 of 4
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-400 text-sm mb-4">
              <Zap className="w-4 h-4" />
              <span>Weekly Plans Only</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Choose Your Protection Plan
            </h1>
            <p className="text-xl text-dark-textMuted max-w-2xl mx-auto">
              Flexible weekly pricing. Cancel anytime. No long-term commitments.
            </p>
          </motion.div>

          {/* Plans Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {mockPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleSelectPlan(plan)}
                className={`relative cursor-pointer ${
                  selectedPlanId === plan.id ? 'transform scale-105' : ''
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <div className="flex items-center gap-1 px-4 py-1.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full text-white text-sm font-semibold">
                      <Sparkles className="w-4 h-4" />
                      Recommended
                    </div>
                  </div>
                )}

                <div className={`glass-card h-full p-6 transition-all duration-300 ${
                  selectedPlanId === plan.id
                    ? 'border-2 border-primary-500 shadow-glow'
                    : 'hover:border-primary-500/30'
                }`}>
                  {/* Plan Header */}
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-display font-bold mb-2">{plan.name}</h3>
                    <p className="text-dark-textMuted text-sm">{plan.description}</p>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-display font-bold gradient-text">
                        ₹{plan.weeklyPremium}
                      </span>
                      <span className="text-dark-textMuted">/week</span>
                    </div>
                  </div>

                  {/* Coverage */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 bg-dark-bg/50 rounded-xl">
                      <p className="text-2xl font-bold text-primary-400">₹{plan.coverage.toLocaleString()}</p>
                      <p className="text-dark-textMuted text-xs">Max Coverage</p>
                    </div>
                    <div className="text-center p-3 bg-dark-bg/50 rounded-xl">
                      <p className="text-2xl font-bold text-success">{plan.riskCoverage}%</p>
                      <p className="text-dark-textMuted text-xs">Risk Coverage</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-dark-textMuted text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Select Button */}
                  <button
                    className={`w-full py-3 rounded-xl font-semibold transition-all ${
                      selectedPlanId === plan.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-dark-bg border border-dark-border text-dark-textMuted hover:border-primary-500/50'
                    }`}
                  >
                    {selectedPlanId === plan.id ? 'Selected' : 'Select Plan'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Selected Plan Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6 mb-8"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold">{selectedPlan?.name}</h3>
                  <p className="text-dark-textMuted">
                    ₹{selectedPlan?.weeklyPremium}/week • Up to ₹{selectedPlan?.coverage.toLocaleString()} coverage
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-dark-textMuted text-sm">Based on your income of</p>
                  <p className="text-xl font-bold">₹{onboardingData.weeklyIncome?.toLocaleString()}/week</p>
                </div>
                <button onClick={handleGetStarted} className="btn-primary flex items-center gap-2">
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="glass-card p-4 flex items-center gap-3">
              <Clock className="w-8 h-8 text-primary-400" />
              <div>
                <h4 className="font-semibold text-sm">Weekly Payments</h4>
                <p className="text-dark-textMuted text-xs">Pay only ₹{selectedPlan?.weeklyPremium} per week</p>
              </div>
            </div>
            <div className="glass-card p-4 flex items-center gap-3">
              <RefreshCw className="w-8 h-8 text-primary-400" />
              <div>
                <h4 className="font-semibold text-sm">Cancel Anytime</h4>
                <p className="text-dark-textMuted text-xs">No lock-in period, no questions asked</p>
              </div>
            </div>
            <div className="glass-card p-4 flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-primary-400" />
              <div>
                <h4 className="font-semibold text-sm">Instant Claims</h4>
                <p className="text-dark-textMuted text-xs">Auto-triggered when disruptions hit your area</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
