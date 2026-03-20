import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Shield, 
  TrendingUp, 
  Clock, 
  AlertTriangle,
  Activity,
  CheckCircle,
  ArrowRight,
  DollarSign,
  Zap
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar
} from 'recharts'
import { useApp } from '../context/AppContext'
import { mockEarningsData, mockRiskTrendData, mockDisruptionFrequency, getRiskLevel } from '../services/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-dark-card border border-dark-border rounded-lg p-3 shadow-lg">
        <p className="text-dark-textMuted text-sm mb-1">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm font-semibold" style={{ color: entry.color }}>
            {entry.name}: ₹{entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { user, activePolicy, systemStatus } = useApp()

  const getStatusBadge = () => {
    switch (systemStatus) {
      case 'monitoring':
        return { color: 'bg-success', text: 'No disruption detected', icon: CheckCircle }
      case 'risk_detected':
        return { color: 'bg-warning', text: 'Risk detected in area', icon: AlertTriangle }
      case 'claim_processing':
        return { color: 'bg-primary-500', text: 'Claim processing', icon: Activity }
      default:
        return { color: 'bg-success', text: 'System active', icon: CheckCircle }
    }
  }

  const status = getStatusBadge()
  const StatusIcon = status.icon

  // Calculate totals
  const totalEarnings = mockEarningsData.reduce((sum, d) => sum + d.earnings, 0)
  const protectedAmount = mockEarningsData.reduce((sum, d) => sum + d.protected, 0)
  const avgRiskScore = Math.round(mockRiskTrendData.reduce((sum, d) => sum + d.riskScore, 0) / mockRiskTrendData.length)
  const riskInfo = getRiskLevel(avgRiskScore)

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-display font-bold mb-1">
            Welcome back, {user?.name || 'Partner'}! 👋
          </h1>
          <p className="text-dark-textMuted">
            Your income is protected. Here's your weekly summary.
          </p>
        </div>
        <div className={`flex items-center gap-3 px-4 py-2 rounded-full ${status.color}/10 border ${status.color}/30`}>
          <div className={`w-3 h-3 rounded-full ${status.color} animate-pulse`} />
          <StatusIcon className={`w-5 h-5 ${status.color.replace('bg-', 'text-')}`} />
          <span className={`font-medium ${status.color.replace('bg-', 'text-')}`}>{status.text}</span>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { 
            label: 'Weekly Premium', 
            value: `₹${activePolicy?.weeklyPremium || 0}`, 
            icon: DollarSign, 
            color: 'text-success',
            bg: 'bg-success/10'
          },
          { 
            label: 'Coverage Amount', 
            value: `₹${activePolicy?.coverageAmount?.toLocaleString() || 0}`, 
            icon: Shield, 
            color: 'text-primary-400',
            bg: 'bg-primary-500/10'
          },
          { 
            label: 'Avg Risk Score', 
            value: avgRiskScore, 
            icon: Activity, 
            color: riskInfo.color,
            bg: riskInfo.bg
          },
          { 
            label: 'This Month Payouts', 
            value: '₹2,400', 
            icon: TrendingUp, 
            color: 'text-accent-400',
            bg: 'bg-accent-500/10'
          },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-dark-textMuted text-sm">{stat.label}</span>
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
            <p className="text-2xl font-display font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Earnings Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-display font-semibold">Weekly Earnings</h3>
              <p className="text-dark-textMuted text-sm">Last 8 weeks</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary-500" />
                <span className="text-dark-textMuted">Total</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-success" />
                <span className="text-dark-textMuted">Protected</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={mockEarningsData}>
              <defs>
                <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorProtected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3a" />
              <XAxis dataKey="week" stroke="#8888a0" fontSize={12} />
              <YAxis stroke="#8888a0" fontSize={12} tickFormatter={(v) => `₹${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="earnings" 
                stroke="#0ea5e9" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorEarnings)" 
                name="Total Earnings"
              />
              <Area 
                type="monotone" 
                dataKey="protected" 
                stroke="#10b981" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorProtected)" 
                name="Protected"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Risk Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-display font-semibold">Risk Trend</h3>
              <p className="text-dark-textMuted text-sm">AI-predicted risk levels</p>
            </div>
            <div className={`px-3 py-1 rounded-full ${riskInfo.bg}`}>
              <span className="text-sm font-medium" style={{ color: riskInfo.color }}>
                {riskInfo.level} Risk
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockRiskTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3a" />
              <XAxis dataKey="date" stroke="#8888a0" fontSize={12} />
              <YAxis stroke="#8888a0" fontSize={12} domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#12121a', 
                  border: '1px solid #2a2a3a',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="riskScore" 
                stroke="#f59e0b" 
                strokeWidth={3}
                dot={{ fill: '#f59e0b', strokeWidth: 2 }}
                name="Risk Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Disruption Frequency & Policy */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Active Policy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-display font-semibold mb-4">Active Policy</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-dark-textMuted">Plan</span>
              <span className="font-semibold">{activePolicy?.plan?.name || 'Smart Shield'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-textMuted">Status</span>
              <span className="px-2 py-1 rounded-full bg-success/10 text-success text-sm">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-textMuted">Weekly Premium</span>
              <span className="font-semibold text-success">₹{activePolicy?.weeklyPremium || 99}/week</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-textMuted">Coverage</span>
              <span className="font-semibold">₹{activePolicy?.coverageAmount?.toLocaleString() || '7,000'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-textMuted">Risk Coverage</span>
              <span className="font-semibold">{activePolicy?.plan?.riskCoverage || 75}%</span>
            </div>
          </div>
        </motion.div>

        {/* Disruption Frequency */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-display font-semibold mb-4">Disruption Frequency</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockDisruptionFrequency}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3a" />
              <XAxis dataKey="month" stroke="#8888a0" fontSize={12} />
              <YAxis stroke="#8888a0" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#12121a', 
                  border: '1px solid #2a2a3a',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="count" fill="#d946ef" radius={[4, 4, 0, 0]} name="Events" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-display font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/disruption')}
              className="w-full flex items-center gap-3 p-3 rounded-xl bg-dark-bg hover:bg-dark-cardHover transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="font-medium">Simulate Disruption</p>
                <p className="text-dark-textMuted text-sm">Test the claim system</p>
              </div>
              <ArrowRight className="w-5 h-5 ml-auto text-dark-textMuted" />
            </button>
            <button
              onClick={() => navigate('/analytics')}
              className="w-full flex items-center gap-3 p-3 rounded-xl bg-dark-bg hover:bg-dark-cardHover transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-400" />
              </div>
              <div>
                <p className="font-medium">View Analytics</p>
                <p className="text-dark-textMuted text-sm">Your protection stats</p>
              </div>
              <ArrowRight className="w-5 h-5 ml-auto text-dark-textMuted" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Live Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card p-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary-400" />
            <span className="font-medium">System Monitoring Active</span>
          </div>
          <span className="text-dark-textMuted">|</span>
          <span className="text-dark-textMuted">Real-time weather, pollution & curfew data</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-success text-sm">Connected</span>
        </div>
      </motion.div>
    </div>
  )
}
