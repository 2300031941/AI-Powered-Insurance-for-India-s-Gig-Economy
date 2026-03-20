import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  CloudRain, 
  Wind, 
  MapPin, 
  Shield, 
  ArrowRight,
  CheckCircle,
  Zap
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { calculateRiskScore, getRiskLevel } from '../services/mockData'

export default function RiskProfiling() {
  const navigate = useNavigate()
  const { onboardingData, setRiskProfile } = useApp()
  const [analyzing, setAnalyzing] = useState(true)
  const [riskScore, setRiskScore] = useState(0)
  const [factors, setFactors] = useState({
    weather: 0,
    pollution: 0,
    areaHistory: 0,
  })

  // Simulate AI analysis
  useEffect(() => {
    const analysisTimer = setTimeout(() => {
      setAnalyzing(false)
      
      // Calculate risk based on city and other factors
      const cityRisk = {
        'Delhi NCR': { weather: 65, pollution: 95, areaHistory: 70 },
        'Bangalore': { weather: 75, pollution: 45, areaHistory: 35 },
        'Mumbai': { weather: 85, pollution: 55, areaHistory: 50 },
        'Kolkata': { weather: 70, pollution: 80, areaHistory: 60 },
        'Hyderabad': { weather: 45, pollution: 50, areaHistory: 25 },
        'Chennai': { weather: 55, pollution: 60, areaHistory: 40 },
        'Pune': { weather: 35, pollution: 40, areaHistory: 20 },
        'Gurgaon': { weather: 60, pollution: 90, areaHistory: 65 },
      }

      const cityFactor = cityRisk[onboardingData.city] || cityRisk['Bangalore']
      setFactors(cityFactor)

      // Animate score
      const score = calculateRiskScore(cityFactor)
      const duration = 2000
      const steps = 60
      const increment = score / steps
      let current = 0

      const interval = setInterval(() => {
        current += increment
        if (current >= score) {
          setRiskScore(score)
          clearInterval(interval)
        } else {
          setRiskScore(Math.round(current))
        }
      }, duration / steps)

      // Set final risk profile
      setTimeout(() => {
        setRiskProfile({
          score,
          level: getRiskLevel(score),
          factors: cityFactor,
        })
      }, 2500)

    }, 2000)

    return () => clearTimeout(analysisTimer)
  }, [])

  const riskInfo = getRiskLevel(riskScore)

  const handleContinue = () => {
    navigate('/plans')
  }

  if (analyzing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="relative w-32 h-32 mx-auto mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary-500"
            />
            <div className="absolute inset-4 rounded-full bg-dark-card flex items-center justify-center">
              <Zap className="w-8 h-8 text-primary-400" />
            </div>
          </div>
          <h2 className="text-2xl font-display font-bold mb-2">Analyzing Your Risk Profile</h2>
          <p className="text-dark-textMuted">
            Our AI is analyzing weather, pollution, and area data...
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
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
            Step 3 of 4
          </div>
        </div>
      </nav>

      <div className="flex-1 pt-24 pb-12 flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Your Risk Analysis
            </h1>
            <p className="text-xl text-dark-textMuted">
              Based on your location in {onboardingData.city}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Risk Score Gauge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 text-center"
            >
              <h3 className="text-lg font-semibold mb-6">Risk Score</h3>
              <div className="relative w-48 h-48 mx-auto mb-6">
                {/* Background circle */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="80"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="12"
                    className="text-dark-border"
                  />
                  {/* Progress circle */}
                  <motion.circle
                    cx="96"
                    cy="96"
                    r="80"
                    fill="none"
                    stroke={riskInfo.color}
                    strokeWidth="12"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: riskScore / 100 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    style={{
                      filter: `drop-shadow(0 0 8px ${riskInfo.color})`,
                    }}
                  />
                </svg>
                {/* Score text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 }}
                    className="text-5xl font-display font-bold"
                    style={{ color: riskInfo.color }}
                  >
                    {riskScore}
                  </motion.span>
                  <span className="text-dark-textMuted text-sm">out of 100</span>
                </div>
              </div>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${riskInfo.bg}`}>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: riskInfo.color }} />
                <span className="font-semibold" style={{ color: riskInfo.color }}>
                  {riskInfo.level} Risk
                </span>
              </div>
            </motion.div>

            {/* Risk Factors */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              {/* Weather Risk */}
              <div className="glass-card p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <CloudRain className="w-6 h-6 text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Weather Risk</h4>
                    <p className="text-dark-textMuted text-sm">Monsoon & storm exposure</p>
                  </div>
                  <span className="text-2xl font-bold text-blue-500">{factors.weather}%</span>
                </div>
                <div className="h-2 bg-dark-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${factors.weather}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-blue-500 rounded-full"
                  />
                </div>
              </div>

              {/* Pollution Risk */}
              <div className="glass-card p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <Wind className="w-6 h-6 text-amber-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Pollution Index</h4>
                    <p className="text-dark-textMuted text-sm">Air quality impact</p>
                  </div>
                  <span className="text-2xl font-bold text-amber-500">{factors.pollution}%</span>
                </div>
                <div className="h-2 bg-dark-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${factors.pollution}%` }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="h-full bg-amber-500 rounded-full"
                  />
                </div>
              </div>

              {/* Area History */}
              <div className="glass-card p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-purple-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Area Disruption History</h4>
                    <p className="text-dark-textMuted text-sm">Past disruption frequency</p>
                  </div>
                  <span className="text-2xl font-bold text-purple-500">{factors.areaHistory}%</span>
                </div>
                <div className="h-2 bg-dark-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${factors.areaHistory}%` }}
                    transition={{ duration: 1, delay: 0.9 }}
                    className="h-full bg-purple-500 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Info Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 glass-card p-6 flex items-start gap-4"
          >
            <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold mb-1">AI Analysis Complete</h4>
              <p className="text-dark-textMuted text-sm">
                We've analyzed historical weather data, pollution index, and disruption patterns for your area. 
                This helps us recommend the right coverage plan for your specific needs.
              </p>
            </div>
          </motion.div>

          {/* Continue Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex justify-center mt-8"
          >
            <button onClick={handleContinue} className="btn-primary flex items-center gap-2">
              View Recommended Plans
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
