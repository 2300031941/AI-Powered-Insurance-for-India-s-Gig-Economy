import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  FileCheck, 
  CheckCircle, 
  ArrowRight,
  Shield,
  Zap,
  Clock,
  AlertTriangle
} from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function ClaimTrigger() {
  const navigate = useNavigate()
  const { currentDisruption, currentClaim, activePolicy, processClaim, setSystemStatus } = useApp()
  const [step, setStep] = useState(1)
  const [processing, setProcessing] = useState(true)

  useEffect(() => {
    // Simulate claim processing
    const timers = [
      setTimeout(() => setStep(2), 1500),
      setTimeout(() => setStep(3), 3000),
      setTimeout(() => setStep(4), 4500),
      setTimeout(() => {
        setProcessing(false)
        if (currentClaim) {
          processClaim({ ...currentClaim, status: 'processing' })
        }
      }, 5500),
    ]

    return () => timers.forEach(clearTimeout)
  }, [])

  const estimatedPayout = currentClaim?.estimatedPayout || currentDisruption?.estimatedLoss * 0.75 || 0

  const handleProceedToFraud = () => {
    setSystemStatus('claim_processing')
    navigate('/fraud-detection')
  }

  const handleProceedToPayout = () => {
    navigate('/payout')
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold mb-2">Parametric Claim Trigger</h1>
        <p className="text-dark-textMuted">
          Automated claim initiation based on real-time data
        </p>
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-8"
      >
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-dark-border">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-display font-bold">Claim Auto-Initiated</h2>
            <p className="text-dark-textMuted">Your protection has been triggered automatically</p>
          </div>
          <div className="text-right">
            <p className="text-dark-textMuted text-sm">Policy</p>
            <p className="font-semibold">{activePolicy?.plan?.name || 'Smart Shield'}</p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-6 mb-8">
          {/* Step 1: Event Detected */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: step >= 1 ? 1 : 0.3, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              step > 1 ? 'bg-success' : step === 1 ? 'bg-primary-500 animate-pulse' : 'bg-dark-border'
            }`}>
              {step > 1 ? <CheckCircle className="w-5 h-5 text-white" /> : <Zap className="w-5 h-5 text-white" />}
            </div>
            <div className="flex-1">
              <p className="font-medium">Event Detected</p>
              <p className="text-dark-textMuted text-sm">
                {currentDisruption?.name || 'Weather disruption'} detected via API
              </p>
            </div>
            {step > 1 && <CheckCircle className="w-5 h-5 text-success" />}
          </motion.div>

          {/* Connector */}
          <div className="ml-5 w-0.5 h-6 bg-dark-border" />

          {/* Step 2: Policy Match */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: step >= 2 ? 1 : 0.3, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              step > 2 ? 'bg-success' : step === 2 ? 'bg-primary-500 animate-pulse' : 'bg-dark-border'
            }`}>
              {step > 2 ? <CheckCircle className="w-5 h-5 text-white" /> : <Shield className="w-5 h-5 text-white" />}
            </div>
            <div className="flex-1">
              <p className="font-medium">Policy Matched</p>
              <p className="text-dark-textMuted text-sm">
                Your {activePolicy?.plan?.name} covers {currentDisruption?.type?.replace('_', ' ')} events
              </p>
            </div>
            {step > 2 && <CheckCircle className="w-5 h-5 text-success" />}
          </motion.div>

          {/* Connector */}
          <div className="ml-5 w-0.5 h-6 bg-dark-border" />

          {/* Step 3: Claim Initiated */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: step >= 3 ? 1 : 0.3, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              step > 3 ? 'bg-success' : step === 3 ? 'bg-primary-500 animate-pulse' : 'bg-dark-border'
            }`}>
              {step > 3 ? <CheckCircle className="w-5 h-5 text-white" /> : <FileCheck className="w-5 h-5 text-white" />}
            </div>
            <div className="flex-1">
              <p className="font-medium">Claim Initiated</p>
              <p className="text-dark-textMuted text-sm">
                Claim ID: {currentClaim?.id || `CLM-${Date.now()}`}
              </p>
            </div>
            {step > 3 && <CheckCircle className="w-5 h-5 text-success" />}
          </motion.div>

          {/* Connector */}
          <div className="ml-5 w-0.5 h-6 bg-dark-border" />

          {/* Step 4: Verification */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: step >= 4 ? 1 : 0.3, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              step > 4 ? 'bg-success' : step === 4 ? 'bg-primary-500 animate-pulse' : 'bg-dark-border'
            }`}>
              {step > 4 ? <CheckCircle className="w-5 h-5 text-white" /> : <Clock className="w-5 h-5 text-white" />}
            </div>
            <div className="flex-1">
              <p className="font-medium">AI Verification</p>
              <p className="text-dark-textMuted text-sm">
                Fraud detection & claim validation in progress
              </p>
            </div>
            {step > 4 ? (
              <CheckCircle className="w-5 h-5 text-success" />
            ) : step === 4 ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full"
              />
            ) : null}
          </motion.div>
        </div>

        {/* Claim Summary */}
        <AnimatePresence>
          {step >= 4 && !processing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-dark-bg/50 rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-4">Claim Summary</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-dark-textMuted">Event</span>
                    <span className="font-medium">{currentDisruption?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-textMuted">Severity</span>
                    <span className="font-medium capitalize">{currentDisruption?.severity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-textMuted">Duration</span>
                    <span className="font-medium">{currentDisruption?.impactDuration}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-dark-textMuted">Est. Income Loss</span>
                    <span className="font-medium text-danger">₹{currentDisruption?.estimatedLoss}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-textMuted">Coverage</span>
                    <span className="font-medium">{activePolicy?.plan?.riskCoverage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-textMuted">Estimated Payout</span>
                    <span className="font-bold text-success text-lg">₹{estimatedPayout}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className="flex justify-end mt-8">
          {!processing ? (
            <button onClick={handleProceedToFraud} className="btn-primary flex items-center gap-2">
              Proceed to AI Verification
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <div className="flex items-center gap-2 text-dark-textMuted">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full"
              />
              Processing...
            </div>
          )}
        </div>
      </motion.div>

      {/* Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-4 flex items-start gap-3"
      >
        <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-medium">How Parametric Claims Work</p>
          <p className="text-dark-textMuted text-sm">
            Our system automatically detects disruptions via weather APIs, pollution sensors, and government data. 
            When a threshold is met, your claim is instantly initiated - no manual filing needed.
          </p>
        </div>
      </motion.div>
    </div>
  )
}
