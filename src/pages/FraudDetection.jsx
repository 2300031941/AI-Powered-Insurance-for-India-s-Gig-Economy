import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  ShieldCheck, 
  CheckCircle, 
  XCircle,
  ArrowRight,
  Brain,
  Eye,
  Lock,
  FileCheck,
  Zap
} from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function FraudDetection() {
  const navigate = useNavigate()
  const { currentClaim, currentDisruption, activePolicy } = useApp()
  const [step, setStep] = useState(1)
  const [analyzing, setAnalyzing] = useState(true)
  const [fraudScore, setFraudScore] = useState(0)
  const [anomalies, setAnomalies] = useState([])

  useEffect(() => {
    // Simulate AI fraud detection
    const steps = [
      setTimeout(() => setStep(2), 1500),
      setTimeout(() => setStep(3), 3000),
      setTimeout(() => setStep(4), 4500),
      setTimeout(() => {
        setStep(5)
        setAnalyzing(false)
        setFraudScore(98)
        setAnomalies([])
      }, 6000),
    ]

    return () => steps.forEach(clearTimeout)
  }, [])

  const checks = [
    { 
      id: 1, 
      label: 'Location Verification', 
      desc: 'Confirming GPS data matches declared area',
      icon: Eye,
    },
    { 
      id: 2, 
      label: 'Platform Integration', 
      desc: 'Validating with delivery platform APIs',
      icon: FileCheck,
    },
    { 
      id: 3, 
      label: 'Behavioral Analysis', 
      desc: 'Checking historical patterns',
      icon: Brain,
    },
    { 
      id: 4, 
      label: 'Anomaly Detection', 
      desc: 'Scanning for suspicious indicators',
      icon: ShieldCheck,
    },
  ]

  const handleProceed = () => {
    navigate('/payout')
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold mb-2">AI Fraud Detection</h1>
        <p className="text-dark-textMuted">
          Advanced AI verification to ensure legitimate claims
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
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-display font-bold">Claim Verification</h2>
            <p className="text-dark-textMuted">AI-powered fraud detection system</p>
          </div>
        </div>

        {/* Checks */}
        <div className="space-y-4 mb-8">
          {checks.map((check, index) => (
            <motion.div
              key={check.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: step >= check.id ? 1 : 0.3, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-4 bg-dark-bg/50 rounded-xl"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                step > check.id 
                  ? 'bg-success/20' 
                  : step === check.id 
                  ? 'bg-primary-500/20 animate-pulse' 
                  : 'bg-dark-border'
              }`}>
                {step > check.id ? (
                  <CheckCircle className="w-6 h-6 text-success" />
                ) : step === check.id ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full"
                  />
                ) : (
                  <check.icon className="w-6 h-6 text-dark-textMuted" />
                )}
              </div>
              <div className="flex-1">
                <p className={`font-medium ${step >= check.id ? '' : 'text-dark-textMuted'}`}>
                  {check.label}
                </p>
                <p className="text-dark-textMuted text-sm">{check.desc}</p>
              </div>
              {step > check.id && (
                <span className="text-success text-sm font-medium">Passed</span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Results */}
        {!analyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Score */}
            <div className="text-center">
              <div className="relative inline-block">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-dark-border"
                  />
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="8"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: fraudScore / 100 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{
                      filter: 'drop-shadow(0 0 8px #10b981)',
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-4xl font-bold text-success"
                  >
                    {fraudScore}%
                  </motion.span>
                  <span className="text-dark-textMuted text-xs">Confidence</span>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center justify-center gap-3">
              <CheckCircle className="w-6 h-6 text-success" />
              <span className="text-xl font-semibold text-success">No Anomalies Detected</span>
            </div>

            <p className="text-center text-dark-textMuted">
              Your claim has passed all verification checks. The AI system is {fraudScore}% confident 
              this is a legitimate claim.
            </p>

            {/* Anomalies (empty for clean case) */}
            {anomalies.length === 0 && (
              <div className="bg-success/10 border border-success/30 rounded-xl p-4 flex items-center gap-3">
                <Lock className="w-5 h-5 text-success" />
                <div>
                  <p className="font-medium text-success">Verified & Secure</p>
                  <p className="text-dark-textMuted text-sm">All fraud checks passed successfully</p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-center pt-4">
              <button onClick={handleProceed} className="btn-primary flex items-center gap-2">
                Proceed to Payout
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Loading */}
        {analyzing && (
          <div className="text-center py-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full"
              />
              <span className="text-lg">Analyzing Claim...</span>
            </div>
            <p className="text-dark-textMuted">
              Running multiple fraud detection models
            </p>
          </div>
        )}
      </motion.div>

      {/* Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-4 flex items-start gap-3"
      >
        <ShieldCheck className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-medium">Advanced Fraud Protection</p>
          <p className="text-dark-textMuted text-sm">
            Our AI system analyzes 50+ data points including GPS location, delivery history, 
            weather correlation, and behavioral patterns to ensure only legitimate claims are approved.
          </p>
        </div>
      </motion.div>
    </div>
  )
}
