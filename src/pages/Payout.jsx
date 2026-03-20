import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  CheckCircle, 
  ArrowRight,
  DollarSign,
  Clock,
  Shield,
  Home,
  RefreshCw
} from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Payout() {
  const navigate = useNavigate()
  const { currentClaim, currentDisruption, completePayout, activePolicy } = useApp()
  const [step, setStep] = useState(1)
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(2), 2000),
      setTimeout(() => setStep(3), 4000),
      setTimeout(() => {
        setStep(4)
        setCompleted(true)
        if (currentClaim) {
          completePayout({ ...currentClaim, status: 'completed' })
        }
      }, 6000),
    ]

    return () => timers.forEach(clearTimeout)
  }, [])

  const payoutAmount = currentClaim?.estimatedPayout || 
    Math.round((currentDisruption?.estimatedLoss || 1000) * (activePolicy?.plan?.riskCoverage || 75) / 100)

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold mb-2">Payout Processing</h1>
        <p className="text-dark-textMuted">
          Your claim is being processed for disbursement
        </p>
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-8"
      >
        {/* Success Animation */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: completed ? 1 : 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-success/20 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: completed ? 1 : 0 }}
              transition={{ delay: 0.2 }}
            >
              <CheckCircle className="w-12 h-12 text-success" />
            </motion.div>
          </motion.div>

          <AnimatePresence>
            {completed ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-3xl font-display font-bold text-success mb-2">
                  Payout Completed!
                </h2>
                <p className="text-dark-textMuted">
                  Your payout has been initiated successfully
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <h2 className="text-2xl font-display font-bold mb-2">
                  Processing Your Payout
                </h2>
                <p className="text-dark-textMuted">
                  Please wait while we process your claim
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Payout Amount */}
        <div className="bg-gradient-to-r from-success/10 to-accent-10 rounded-2xl p-6 mb-8 text-center">
          <p className="text-dark-textMuted mb-2">Amount to be disbursed</p>
          <motion.p
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-5xl font-display font-bold gradient-text"
          >
            ₹{payoutAmount.toLocaleString()}
          </motion.p>
        </div>

        {/* Processing Steps */}
        {!completed && (
          <div className="space-y-4 mb-8">
            {[
              { step: 1, label: 'Claim Verified', desc: 'All documentation validated' },
              { step: 2, label: 'Fraud Check Passed', desc: 'AI verification complete' },
              { step: 3, label: 'Bank Processing', desc: 'Initiating UPI transfer' },
              { step: 4, label: 'Disbursement Complete', desc: 'Funds sent to your account' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: step >= item.step ? 1 : 0.3, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step > item.step 
                    ? 'bg-success' 
                    : step === item.step 
                    ? 'bg-primary-500 animate-pulse' 
                    : 'bg-dark-border'
                }`}>
                  {step > item.step ? (
                    <CheckCircle className="w-4 h-4 text-white" />
                  ) : step === item.step ? (
                    <RefreshCw className="w-4 h-4 text-white animate-spin" />
                  ) : (
                    <span className="text-dark-textMuted text-sm">{item.step}</span>
                  )}
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${step >= item.step ? '' : 'text-dark-textMuted'}`}>
                    {item.label}
                  </p>
                  <p className="text-dark-textMuted text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Completed State */}
        {completed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-dark-bg/50 rounded-xl p-4">
                <p className="text-dark-textMuted text-sm mb-1">Disruption Event</p>
                <p className="font-semibold">{currentDisruption?.name || 'Weather Disruption'}</p>
              </div>
              <div className="bg-dark-bg/50 rounded-xl p-4">
                <p className="text-dark-textMuted text-sm mb-1">Claim ID</p>
                <p className="font-semibold">{currentClaim?.id || 'CLM-001'}</p>
              </div>
              <div className="bg-dark-bg/50 rounded-xl p-4">
                <p className="text-dark-textMuted text-sm mb-1">Disbursement Method</p>
                <p className="font-semibold">UPI / Bank Transfer</p>
              </div>
              <div className="bg-dark-bg/50 rounded-xl p-4">
                <p className="text-dark-textMuted text-sm mb-1">Processing Time</p>
                <p className="font-semibold">Instant</p>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => navigate('/dashboard')}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <Home className="w-5 h-5" />
                Back to Dashboard
              </button>
              <button
                onClick={() => navigate('/analytics')}
                className="btn-secondary flex-1 flex items-center justify-center gap-2"
              >
                <DollarSign className="w-5 h-5" />
                View Analytics
              </button>
            </div>
          </motion.div>
        )}

        {/* Loading State */}
        {!completed && (
          <div className="flex justify-center">
            <div className="flex items-center gap-2 text-dark-textMuted">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full"
              />
              Processing... {Math.round((step / 4) * 100)}%
            </div>
          </div>
        )}
      </motion.div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-primary-400" />
            <div>
              <p className="font-medium">Instant Payouts</p>
              <p className="text-dark-textMuted text-sm">UPI within seconds, bank within minutes</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-success" />
            <div>
              <p className="font-medium">Fully Protected</p>
              <p className="text-dark-textMuted text-sm">Your claim is secure & verified</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
