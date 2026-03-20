// Mock Data Services for GigShield

export const mockUser = {
  id: 'USR-001',
  name: 'Rahul Sharma',
  city: 'Bangalore',
  platform: 'Zomato',
  persona: 'food_delivery',
  weeklyIncome: 8500,
  workHours: 45,
  policy: null,
}

export const mockPlans = [
  {
    id: 'plan-basic',
    name: 'Basic Shield',
    description: 'Essential protection for gig workers',
    weeklyPremium: 49,
    coverage: 3500,
    riskCoverage: 50,
    features: [
      'Weather disruption coverage',
      'Basic AI risk monitoring',
      'Email support',
      'Weekly payouts',
    ],
    popular: false,
  },
  {
    id: 'plan-smart',
    name: 'Smart Shield',
    description: 'Comprehensive protection with AI insights',
    weeklyPremium: 99,
    coverage: 7000,
    riskCoverage: 75,
    features: [
      'Weather & pollution coverage',
      'Advanced AI risk monitoring',
      'Priority support',
      'Instant claim processing',
      'Disruption predictions',
    ],
    popular: true,
  },
  {
    id: 'plan-pro',
    name: 'Pro Shield',
    description: 'Maximum protection for high earners',
    weeklyPremium: 199,
    coverage: 15000,
    riskCoverage: 90,
    features: [
      'Full income protection',
      'Premium AI risk monitoring',
      '24/7 priority support',
      'Instant claim processing',
      'Real-time alerts',
      'Curfew & lockdown coverage',
      'Festival disruption protection',
    ],
    popular: false,
  },
]

export const mockDisruptions = [
  {
    id: 'dis-001',
    type: 'heavy_rain',
    name: 'Heavy Rain Alert',
    severity: 'high',
    description: 'Monsoon rains expected in your area',
    impactDuration: '4-6 hours',
    estimatedLoss: 1200,
    icon: 'CloudRain',
    color: '#3b82f6',
    factors: {
      weather: 85,
      pollution: 20,
      areaHistory: 45,
    },
  },
  {
    id: 'dis-002',
    type: 'high_pollution',
    name: 'High Pollution Level',
    severity: 'medium',
    description: 'Air quality index - Very Poor',
    impactDuration: '24-48 hours',
    estimatedLoss: 800,
    icon: 'Wind',
    color: '#f59e0b',
    factors: {
      weather: 15,
      pollution: 95,
      areaHistory: 30,
    },
  },
  {
    id: 'dis-003',
    type: 'curfew',
    name: 'Night Curfew',
    severity: 'high',
    description: 'District administration imposed night curfew',
    impactDuration: '12 hours',
    estimatedLoss: 1500,
    icon: 'Clock',
    color: '#ef4444',
    factors: {
      weather: 10,
      pollution: 10,
      areaHistory: 80,
    },
  },
  {
    id: 'dis-004',
    type: 'flood',
    name: 'Flood Warning',
    severity: 'critical',
    description: 'Low-lying areas may experience flooding',
    impactDuration: '24-72 hours',
    estimatedLoss: 2500,
    icon: 'Waves',
    color: '#dc2626',
    factors: {
      weather: 98,
      pollution: 25,
      areaHistory: 90,
    },
  },
]

export const mockClaims = [
  {
    id: 'CLM-001',
    policyId: 'POL-001',
    disruption: mockDisruptions[0],
    status: 'completed',
    initiatedAt: '2024-01-15T10:30:00Z',
    completedAt: '2024-01-15T14:45:00Z',
    estimatedPayout: 600,
    actualPayout: 600,
    fraudScore: 98,
  },
  {
    id: 'CLM-002',
    policyId: 'POL-001',
    disruption: mockDisruptions[1],
    status: 'completed',
    initiatedAt: '2024-01-22T08:15:00Z',
    completedAt: '2024-01-22T12:30:00Z',
    estimatedPayout: 400,
    actualPayout: 400,
    fraudScore: 95,
  },
  {
    id: 'CLM-003',
    policyId: 'POL-001',
    disruption: mockDisruptions[2],
    status: 'processing',
    initiatedAt: '2024-02-01T16:00:00Z',
    completedAt: null,
    estimatedPayout: 750,
    actualPayout: null,
    fraudScore: null,
  },
]

export const mockEarningsData = [
  { week: 'Week 1', earnings: 8200, protected: 8000 },
  { week: 'Week 2', earnings: 7800, protected: 7500 },
  { week: 'Week 3', earnings: 9100, protected: 8500 },
  { week: 'Week 4', earnings: 8500, protected: 8200 },
  { week: 'Week 5', earnings: 7200, protected: 7000 },
  { week: 'Week 6', earnings: 8800, protected: 8500 },
  { week: 'Week 7', earnings: 8100, protected: 7800 },
  { week: 'Week 8', earnings: 8900, protected: 8600 },
]

export const mockRiskTrendData = [
  { date: 'Jan 1', riskScore: 25 },
  { date: 'Jan 8', riskScore: 35 },
  { date: 'Jan 15', riskScore: 65 },
  { date: 'Jan 22', riskScore: 45 },
  { date: 'Jan 29', riskScore: 30 },
  { date: 'Feb 5', riskScore: 55 },
  { date: 'Feb 12', riskScore: 40 },
  { date: 'Feb 19', riskScore: 28 },
]

export const mockDisruptionFrequency = [
  { month: 'Aug', count: 2 },
  { month: 'Sep', count: 4 },
  { month: 'Oct', count: 3 },
  { month: 'Nov', count: 1 },
  { month: 'Dec', count: 5 },
  { month: 'Jan', count: 3 },
  { month: 'Feb', count: 2 },
]

export const cities = [
  { id: 'bangalore', name: 'Bangalore', riskLevel: 'medium' },
  { id: 'delhi', name: 'Delhi NCR', riskLevel: 'high' },
  { id: 'mumbai', name: 'Mumbai', riskLevel: 'medium' },
  { id: 'hyderabad', name: 'Hyderabad', riskLevel: 'low' },
  { id: 'chennai', name: 'Chennai', riskLevel: 'medium' },
  { id: 'kolkata', name: 'Kolkata', riskLevel: 'high' },
  { id: 'pune', name: 'Pune', riskLevel: 'low' },
  { id: 'gurgaon', name: 'Gurgaon', riskLevel: 'medium' },
]

export const platforms = [
  { id: 'zomato', name: 'Zomato', icon: 'utensils' },
  { id: 'swiggy', name: 'Swiggy', icon: 'utensils' },
  { id: 'amazon', name: 'Amazon Flex', icon: 'package' },
  { id: 'flipkart', name: 'Flipkart', icon: 'shopping-bag' },
  { id: 'zepto', name: 'Zepto', icon: 'shopping-cart' },
  { id: 'blinkit', name: 'Blinkit', icon: 'shopping-cart' },
  { id: 'dunzo', name: 'Dunzo', icon: 'truck' },
]

export const personas = [
  {
    id: 'food_delivery',
    name: 'Food Delivery',
    description: 'Partner with Zomato, Swiggy, or other food delivery platforms',
    icon: 'utensils',
    color: '#f59e0b',
  },
  {
    id: 'grocery',
    name: 'Grocery Delivery',
    description: 'Deliver groceries with Zepto, Blinkit, or Dunzo',
    icon: 'shopping-cart',
    color: '#10b981',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    description: 'Deliver packages with Amazon Flex, Flipkart, or others',
    icon: 'package',
    color: '#3b82f6',
  },
]

export const calculateRiskScore = (factors) => {
  const { weather, pollution, areaHistory } = factors
  return Math.round((weather * 0.4) + (pollution * 0.3) + (areaHistory * 0.3))
}

export const getRiskLevel = (score) => {
  if (score <= 30) return { level: 'Low', color: '#10b981', bg: 'bg-success/10' }
  if (score <= 60) return { level: 'Medium', color: '#f59e0b', bg: 'bg-warning/10' }
  return { level: 'High', color: '#ef4444', bg: 'bg-danger/10' }
}
