import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Utensils, ShoppingCart, Package, ArrowRight, Shield } from 'lucide-react'
import { personas } from '../services/mockData'
import { useApp } from '../context/AppContext'

const iconMap = {
  utensils: Utensils,
  'shopping-cart': ShoppingCart,
  package: Package,
}

export default function PersonaSelection() {
  const navigate = useNavigate()
  const { updateOnboardingData } = useApp()

  const handleSelect = (persona) => {
    updateOnboardingData({ persona: persona.id })
    navigate('/onboarding')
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
            Step 1 of 4
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-1 pt-24 pb-12 flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              What Do You Do?
            </h1>
            <p className="text-xl text-dark-textMuted">
              Select your gig work type to help us personalize your protection
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {personas.map((persona, index) => {
              const Icon = iconMap[persona.icon]
              return (
                <motion.button
                  key={persona.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onClick={() => handleSelect(persona)}
                  className="group glass-card-hover p-8 text-left relative overflow-hidden"
                >
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ 
                      background: `linear-gradient(135deg, ${persona.color}20 0%, transparent 100%)` 
                    }}
                  />
                  <div className="relative">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${persona.color}20` }}
                    >
                      <Icon className="w-8 h-8" style={{ color: persona.color }} />
                    </div>
                    <h3 className="text-xl font-display font-semibold mb-2">{persona.name}</h3>
                    <p className="text-dark-textMuted text-sm mb-4">{persona.description}</p>
                    <div className="flex items-center text-primary-400 font-medium text-sm group-hover:gap-3 gap-2 transition-all">
                      Select <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 text-center"
          >
            <p className="text-dark-textMuted text-sm">
              Don't worry - you can change this later in settings
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
