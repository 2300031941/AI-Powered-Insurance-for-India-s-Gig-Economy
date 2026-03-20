import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Shield, 
  CloudRain, 
  Wind, 
  Clock, 
  Zap, 
  CheckCircle, 
  ArrowRight,
  Truck,
  Utensils,
  ShoppingBag,
  TrendingUp,
  Users,
  Award
} from 'lucide-react'

const features = [
  {
    icon: CloudRain,
    title: 'Weather Protection',
    description: 'Get compensated for income loss due to heavy rain, storms, and extreme weather conditions.',
    color: '#3b82f6',
  },
  {
    icon: Wind,
    title: 'Pollution Coverage',
    description: 'Air quality index alerts with automatic compensation during high pollution days.',
    color: '#f59e0b',
  },
  {
    icon: Clock,
    title: 'Curfew Protection',
    description: 'Night curfew or lockdown disruptions covered automatically - no manual claims needed.',
    color: '#ef4444',
  },
]

const stats = [
  { value: '50K+', label: 'Gig Workers Protected', icon: Users },
  { value: '₹12Cr+', label: 'Claims Paid', icon: TrendingUp },
  { value: '99.2%', label: 'Claim Success Rate', icon: Award },
  { value: '4.8/5', label: 'User Rating', icon: CheckCircle },
]

const platforms = [
  { name: 'Zomato', icon: Utensils },
  { name: 'Swiggy', icon: Utensils },
  { name: 'Amazon Flex', icon: Truck },
  { name: 'Flipkart', icon: ShoppingBag },
  { name: 'Zepto', icon: ShoppingBag },
]

export default function Landing() {
  const navigate = useNavigate()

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
          <button
            onClick={() => navigate('/persona')}
            className="btn-primary flex items-center gap-2"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-400 text-sm mb-8">
              <Zap className="w-4 h-4" />
              <span>AI-Powered Parametric Insurance</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
              Protect Your{' '}
              <span className="gradient-text">Gig Income</span>{' '}
              from Disruptions
            </h1>

            <p className="text-xl text-dark-textMuted mb-10 max-w-2xl mx-auto">
              Weather, pollution, and curfews can wipe out your earnings. 
              Get automated protection with instant payouts when disruptions hit your area.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate('/persona')}
                className="btn-primary text-lg px-8 py-4 flex items-center gap-3"
              >
                <Shield className="w-5 h-5" />
                Protect My Income
              </button>
              <button className="btn-secondary text-lg px-8 py-4">
                See How It Works
              </button>
            </div>
          </motion.div>

          {/* Platform Icons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 text-center"
          >
            <p className="text-dark-textMuted mb-6">Works with your favorite platforms</p>
            <div className="flex items-center justify-center gap-8 flex-wrap">
              {platforms.map((platform, index) => (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2 text-dark-textMuted"
                >
                  <platform.icon className="w-5 h-5" />
                  <span className="font-medium">{platform.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-dark-border bg-dark-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-primary-400" />
                </div>
                <p className="text-3xl font-display font-bold gradient-text mb-1">{stat.value}</p>
                <p className="text-dark-textMuted text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">
              The Problem We Solve
            </h2>
            <p className="text-xl text-dark-textMuted max-w-2xl mx-auto">
              Every day, thousands of gig workers lose their income due to factors completely out of their control.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card-hover p-8"
              >
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">{feature.title}</h3>
                <p className="text-dark-textMuted">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-dark-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">
              How GigShield Works
            </h2>
            <p className="text-xl text-dark-textMuted max-w-2xl mx-auto">
              From signup to payout - a completely automated experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Sign Up', desc: 'Choose your platform and tell us about your work' },
              { step: '02', title: 'AI Analysis', desc: 'We analyze your area risk using weather, pollution & more' },
              { step: '03', title: 'Choose Plan', desc: 'Pick a weekly plan that fits your income needs' },
              { step: '04', title: 'Get Protected', desc: 'We monitor 24/7 and auto-trigger payouts when needed' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white">
                  {item.step}
                </div>
                <h3 className="text-xl font-display font-semibold mb-2">{item.title}</h3>
                <p className="text-dark-textMuted text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card p-12 md:p-20 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10" />
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Start Protecting Your Income Today
              </h2>
              <p className="text-xl text-dark-textMuted mb-8 max-w-2xl mx-auto">
                Join 50,000+ gig workers who never have to worry about weather, pollution, or curfews affecting their earnings.
              </p>
              <button
                onClick={() => navigate('/persona')}
                className="btn-primary text-lg px-10 py-5 inline-flex items-center gap-3"
              >
                <Shield className="w-5 h-5" />
                Get Started Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <div className="mt-8 flex items-center justify-center gap-6 text-dark-textMuted">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>No documents required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Instant coverage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-display font-bold gradient-text">GigShield</span>
            </div>
            <p className="text-dark-textMuted text-sm">
              © 2024 GigShield. AI-Powered Parametric Insurance for India's Gig Economy.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
