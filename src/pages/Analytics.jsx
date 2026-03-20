import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  DollarSign, 
  Shield, 
  Calendar,
  CheckCircle,
  Clock,
  AlertTriangle,
  ArrowUp,
  ArrowDown
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts'
import { mockClaims, mockEarningsData, mockDisruptionFrequency } from '../services/mockData'

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6']

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-dark-card border border-dark-border rounded-lg p-3 shadow-lg">
        <p className="text-dark-textMuted text-sm mb-1">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm font-semibold" style={{ color: entry.color }}>
            {entry.name}: {typeof entry.value === 'number' ? `₹${entry.value.toLocaleString()}` : entry.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Analytics() {
  // Calculate stats
  const totalPayouts = mockClaims
    .filter(c => c.status === 'completed')
    .reduce((sum, c) => sum + (c.actualPayout || 0), 0)
  
  const totalClaims = mockClaims.length
  const successfulClaims = mockClaims.filter(c => c.status === 'completed').length
  const avgFraudScore = mockClaims
    .filter(c => c.fraudScore)
    .reduce((sum, c) => sum + (c.fraudScore || 0), 0) / mockClaims.length

  const protectionData = [
    { name: 'Protected', value: 85, color: '#10b981' },
    { name: 'Unprotected', value: 15, color: '#ef4444' },
  ]

  const claimStatusData = [
    { name: 'Completed', value: successfulClaims, color: '#10b981' },
    { name: 'Processing', value: totalClaims - successfulClaims, color: '#f59e0b' },
  ]

  const monthlyData = [
    { month: 'Aug', payouts: 1200, claims: 2 },
    { month: 'Sep', payouts: 2400, claims: 4 },
    { month: 'Oct', payouts: 1800, claims: 3 },
    { month: 'Nov', payouts: 800, claims: 1 },
    { month: 'Dec', payouts: 3200, claims: 5 },
    { month: 'Jan', payouts: 2100, claims: 3 },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-dark-textMuted">
          Your protection and claims history at a glance
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { 
            label: 'Total Payouts', 
            value: `₹${totalPayouts.toLocaleString()}`, 
            icon: DollarSign, 
            color: 'text-success',
            bg: 'bg-success/10',
            change: '+12%',
            positive: true
          },
          { 
            label: 'Total Claims', 
            value: totalClaims, 
            icon: Shield, 
            color: 'text-primary-400',
            bg: 'bg-primary-500/10',
            change: '+3',
            positive: true
          },
          { 
            label: 'Success Rate', 
            value: `${Math.round((successfulClaims / totalClaims) * 100)}%`, 
            icon: CheckCircle, 
            color: 'text-accent-400',
            bg: 'bg-accent-500/10',
            change: '+5%',
            positive: true
          },
          { 
            label: 'Avg Fraud Score', 
            value: `${Math.round(avgFraudScore)}%`, 
            icon: TrendingUp, 
            color: 'text-warning',
            bg: 'bg-warning/10',
            change: '98%',
            positive: true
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
            <p className="text-2xl font-display font-bold mb-1">{stat.value}</p>
            <div className="flex items-center gap-1 text-sm">
              {stat.positive ? (
                <ArrowUp className="w-4 h-4 text-success" />
              ) : (
                <ArrowDown className="w-4 h-4 text-danger" />
              )}
              <span className="text-success">{stat.change}</span>
              <span className="text-dark-textMuted">vs last month</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Monthly Payouts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-display font-semibold mb-6">Monthly Payouts</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3a" />
              <XAxis dataKey="month" stroke="#8888a0" fontSize={12} />
              <YAxis stroke="#8888a0" fontSize={12} tickFormatter={(v) => `₹${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="payouts" fill="#10b981" radius={[4, 4, 0, 0]} name="Payouts" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Protection Coverage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-display font-semibold mb-6">Income Protection</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={protectionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {protectionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {protectionData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-dark-textMuted">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Claims History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-display font-semibold mb-6">Recent Claims</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left py-3 px-4 text-dark-textMuted font-medium">Claim ID</th>
                <th className="text-left py-3 px-4 text-dark-textMuted font-medium">Event</th>
                <th className="text-left py-3 px-4 text-dark-textMuted font-medium">Date</th>
                <th className="text-left py-3 px-4 text-dark-textMuted font-medium">Amount</th>
                <th className="text-left py-3 px-4 text-dark-textMuted font-medium">Status</th>
                <th className="text-left py-3 px-4 text-dark-textMuted font-medium">Fraud Score</th>
              </tr>
            </thead>
            <tbody>
              {mockClaims.map((claim) => (
                <tr key={claim.id} className="border-b border-dark-border/50 hover:bg-dark-cardHover/50">
                  <td className="py-3 px-4 font-medium">{claim.id}</td>
                  <td className="py-3 px-4">{claim.disruption?.name}</td>
                  <td className="py-3 px-4 text-dark-textMuted">
                    {new Date(claim.initiatedAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 font-semibold">
                    ₹{claim.actualPayout || claim.estimatedPayout}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      claim.status === 'completed' 
                        ? 'bg-success/20 text-success' 
                        : 'bg-warning/20 text-warning'
                    }`}>
                      {claim.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {claim.fraudScore ? (
                      <span className="text-success">{claim.fraudScore}%</span>
                    ) : (
                      <span className="text-dark-textMuted">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Weekly Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-display font-semibold mb-6">Weekly Protection Summary</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={mockEarningsData}>
            <defs>
              <linearGradient id="colorProtected2" x1="0" y1="0" x2="0" y2="1">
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
              dataKey="protected" 
              stroke="#10b981" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorProtected2)" 
              name="Protected Amount"
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  )
}
