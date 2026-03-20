import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  ArrowRight, 
  ArrowLeft, 
  Check,
  User,
  MapPin,
  Briefcase,
  Wallet,
  Clock,
  Shield
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { cities, platforms } from '../services/mockData'

const steps = [
  { id: 'name', title: 'Your Name', icon: User },
  { id: 'city', title: 'City', icon: MapPin },
  { id: 'platform', title: 'Platform', icon: Briefcase },
  { id: 'income', title: 'Weekly Income', icon: Wallet },
  { id: 'hours', title: 'Work Hours', icon: Clock },
]

export default function Onboarding() {
  const navigate = useNavigate()
  const { onboardingData, updateOnboardingData } = useApp()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    name: onboardingData.name || '',
    city: onboardingData.city || '',
    platform: onboardingData.platform || '',
    weeklyIncome: onboardingData.weeklyIncome || '',
    workHours: onboardingData.workHours || '',
  })

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Complete onboarding
      updateOnboardingData({
        name: formData.name,
        city: formData.city,
        platform: formData.platform,
        weeklyIncome: parseInt(formData.weeklyIncome) || 0,
        workHours: parseInt(formData.workHours) || 0,
      })
      navigate('/risk-profiling')
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    } else {
      navigate('/persona')
    }
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0: return formData.name.length > 0
      case 1: return formData.city.length > 0
      case 2: return formData.platform.length > 0
      case 3: return formData.weeklyIncome > 0
      case 4: return formData.workHours > 0
      default: return true
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold mb-2">What's your name?</h2>
              <p className="text-dark-textMuted">We'll use this for your policy documents</p>
            </div>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter your full name"
              className="input-field text-lg py-4"
              autoFocus
            />
          </div>
        )

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold mb-2">Where do you work?</h2>
              <p className="text-dark-textMuted">Select your city to check local risk factors</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {cities.map((city) => (
                <button
                  key={city.id}
                  onClick={() => handleInputChange('city', city.name)}
                  className={`p-4 rounded-xl text-left transition-all ${
                    formData.city === city.name
                      ? 'bg-primary-500/20 border-2 border-primary-500'
                      : 'bg-dark-card border-2 border-dark-border hover:border-primary-500/50'
                  }`}
                >
                  <span className="font-medium">{city.name}</span>
                  <span className={`ml-2 text-xs ${
                    city.riskLevel === 'high' ? 'text-danger' :
                    city.riskLevel === 'medium' ? 'text-warning' : 'text-success'
                  }`}>
                    {city.riskLevel} risk
                  </span>
                </button>
              ))}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold mb-2">Which platform?</h2>
              <p className="text-dark-textMuted">Select your primary gig platform</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  onClick={() => handleInputChange('platform', platform.name)}
                  className={`p-4 rounded-xl text-left transition-all ${
                    formData.platform === platform.name
                      ? 'bg-primary-500/20 border-2 border-primary-500'
                      : 'bg-dark-card border-2 border-dark-border hover:border-primary-500/50'
                  }`}
                >
                  <span className="font-medium">{platform.name}</span>
                </button>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold mb-2">Weekly earnings</h2>
              <p className="text-dark-textMuted">Your average weekly income from gig work</p>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-dark-textMuted">₹</span>
              <input
                type="number"
                value={formData.weeklyIncome}
                onChange={(e) => handleInputChange('weeklyIncome', e.target.value)}
                placeholder="0"
                className="input-field text-4xl py-6 pl-12 pr-4 text-center font-bold"
                autoFocus
              />
            </div>
            <div className="flex gap-2 justify-center">
              {[5000, 7500, 10000, 15000].map((amount) => (
                <button
                  key={amount}
                  onClick={() => handleInputChange('weeklyIncome', amount.toString())}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    formData.weeklyIncome === amount.toString()
                      ? 'bg-primary-500 text-white'
                      : 'bg-dark-card border border-dark-border hover:border-primary-500/50'
                  }`}
                >
                  ₹{amount}
                </button>
              ))}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold mb-2">Weekly work hours</h2>
              <p className="text-dark-textMuted">Average hours you spend on gig work per week</p>
            </div>
            <div className="relative">
              <input
                type="number"
                value={formData.workHours}
                onChange={(e) => handleInputChange('workHours', e.target.value)}
                placeholder="0"
                className="input-field text-4xl py-6 text-center font-bold"
                autoFocus
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl text-dark-textMuted">hrs</span>
            </div>
            <div className="flex gap-2 justify-center">
              {[35, 45, 55, 60].map((hours) => (
                <button
                  key={hours}
                  onClick={() => handleInputChange('workHours', hours.toString())}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    formData.workHours === hours.toString()
                      ? 'bg-primary-500 text-white'
                      : 'bg-dark-card border border-dark-border hover:border-primary-500/50'
                  }`}
                >
                  {hours} hrs
                </button>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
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
          <div className="flex items-center gap-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-8 h-1 rounded-full transition-all ${
                  index <= currentStep ? 'bg-primary-500' : 'bg-dark-border'
                }`}
              />
            ))}
          </div>
        </div>
      </nav>

      {/* Progress Bar */}
      <div className="pt-20 bg-dark-bg border-b border-dark-border">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  index < currentStep
                    ? 'bg-success text-white'
                    : index === currentStep
                    ? 'bg-primary-500 text-white'
                    : 'bg-dark-card border border-dark-border text-dark-textMuted'
                }`}>
                  {index < currentStep ? <Check className="w-4 h-4" /> : <step.icon className="w-4 h-4" />}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 md:w-24 h-0.5 mx-2 ${
                    index < currentStep ? 'bg-success' : 'bg-dark-border'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center py-12">
        <div className="max-w-2xl mx-auto px-6 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-12">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-6 py-3 text-dark-textMuted hover:text-dark-text transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="btn-primary flex items-center gap-2"
            >
              {currentStep === steps.length - 1 ? 'Continue to Risk Analysis' : 'Continue'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
