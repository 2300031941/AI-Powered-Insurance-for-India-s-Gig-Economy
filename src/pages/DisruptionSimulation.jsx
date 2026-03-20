import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  CloudRain, 
  Wind, 
  Waves,
  Clock,
  AlertTriangle,
  ArrowRight,
  Play,
  X,
  CheckCircle
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { mockDisruptions } from '../services/mockData'

const iconMap = {
  CloudRain,
  Wind,
  Waves,
  Clock,
}

export default function DisruptionSimulation() {
  const navigate = useNavigate()
  const { triggerDisruption, activePolicy } = useApp()
  const [selectedDisruption, setSelectedDisruption] = useState(null)
  const [simulating, setSimulating] = useState(false)
  const [triggered, setTriggered] = useState(false)

  const handleSimulate = (disruption) => {
    setSelectedDisruption(disruption)
    setSimulating(true)

    // Simulate detection delay
    setTimeout(() => {
      setSimulating(false)
      setTriggered(true)
      triggerDisruption(disruption)
    }, 2500)
  }

  const handleProceed = () => {
    navigate('/claim-trigger')
  }

  const handleCancel = () => {
    setSelectedDisruption(null)
    setTriggered(false)
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold mb-2">Disruption Simulator</h1>
        <p className="text-dark-textMuted">
          Test the system by simulating different disruption scenarios
        </p>
      </motion.div>

      {/* Info Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4 flex items-center gap-3"
      >
        <AlertTriangle className="w-5 h-5 text-warning" />
        <div>
          <p className="font-medium">Simulation Mode</p>
          <p className="text-dark-textMuted text-sm">
            This simulates real-time disruption detection. In production, this happens automatically via API.
          </p>
        </div>
      </motion.div>

      {/* Disruption Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {mockDisruptions.map((disruption, index) => {
          const Icon = iconMap[disruption.icon] || AlertTriangle
          return (
            <motion.div
              key={disruption.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-6 transition-all ${
                selectedDisruption?.id === disruption.id 
                  ? 'border-2' 
                  : 'hover:border-primary-500/30'
              }`}
              style={selectedDisruption?.id === disruption.id ? { borderColor: disruption.color } : {}}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${disruption.color}20` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: disruption.color }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-semibold">{disruption.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      disruption.severity === 'critical' ? 'bg-danger/20 text-danger' :
                      disruption.severity === 'high' ? 'bg-warning/20 text-warning' :
                      'bg-amber-500/20 text-amber-500'
                    }`}>
                      {disruption.severity.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-dark-textMuted text-sm mb-4">{disruption.description}</p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-dark-bg/50 rounded-lg p-3">
                  <p className="text-dark-textMuted text-xs mb-1">Impact Duration</p>
                  <p className="font-semibold">{disruption.impactDuration}</p>
                </div>
                <div className="bg-dark-bg/50 rounded-lg p-3">
                  <p className="text-dark-textMuted text-xs mb-1">Est. Income Loss</p>
                  <p className="font-semibold text-danger">₹{disruption.estimatedLoss}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleSimulate(disruption)}
                  disabled={simulating || triggered}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  {simulating ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Detecting...
                    </>
                  ) : triggered ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Triggered
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Simulate
                    </>
                  )}
                </button>
                {triggered && (
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 rounded-xl border border-dark-border hover:bg-dark-cardHover transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Active Simulation */}
      <AnimatePresence>
        {triggered && selectedDisruption && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="glass-card p-6 border-2 border-warning/50"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-warning/20 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-semibold">Disruption Detected!</h3>
                  <p className="text-dark-textMuted text-sm">
                    {selectedDisruption.name} in your area
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-dark-textMuted text-sm">Estimated Loss</p>
                <p className="text-2xl font-bold text-danger">₹{selectedDisruption.estimatedLoss}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-dark-bg/50 rounded-lg p-4 text-center">
                <p className="text-dark-textMuted text-sm mb-1">Weather Factor</p>
                <p className="text-xl font-bold text-blue-500">{selectedDisruption.factors.weather}%</p>
              </div>
              <div className="bg-dark-bg/50 rounded-lg p-4 text-center">
                <p className="text-dark-textMuted text-sm mb-1">Pollution Factor</p>
                <p className="text-xl font-bold text-amber-500">{selectedDisruption.factors.pollution}%</p>
              </div>
              <div className="bg-dark-bg/50 rounded-lg p-4 text-center">
                <p className="text-dark-textMuted text-sm mb-1">Area History</p>
                <p className="text-xl font-bold text-purple-500">{selectedDisruption.factors.areaHistory}%</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                <span className="text-success font-medium">Policy covers this event</span>
              </div>
              <button onClick={handleProceed} className="btn-primary flex items-center gap-2">
                Proceed to Claim
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Current Policy Info */}
      {activePolicy && !triggered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Active: {activePolicy.plan?.name}</p>
              <p className="text-dark-textMuted text-sm">
                {activePolicy.plan?.riskCoverage}% risk coverage • Up to ₹{activePolicy.coverageAmount?.toLocaleString()}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
