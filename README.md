# GigShield - AI-Powered Parametric Insurance for India's Gig Economy

<p align="center">
  <img src="public/shield.svg" alt="GigShield Logo" width="120" />
</p>

---

## 🎯 Problem Statement

**"AI-Powered Insurance for India's Gig Economy"**

Gig workers in India (Zomato, Swiggy, Amazon delivery partners, etc.) lose significant income due to external disruptions completely beyond their control:
- **Weather disruptions**: Heavy rains, monsoons, storms
- **Air pollution**: High AQI days affecting outdoor work
- **Curfews & lockdowns**: Government-imposed restrictions
- **Area disruptions**: Local festivals, protests, road closures

Traditional insurance requires manual claims, extensive documentation, and lengthy processing times - not suitable for gig workers who need instant support.

---

## 💡 Solution

**GigShield** provides AI-powered parametric insurance that:
1. **Automatically detects disruptions** via weather APIs, pollution sensors, and government data
2. **Instantly triggers claims** when predefined thresholds are met - no manual filing needed
3. **Processes payouts within seconds** via UPI/bank transfer
4. **Uses AI fraud detection** to ensure only legitimate claims are approved
5. **Offers flexible weekly pricing** - pay only ₹49-199/week based on coverage needs

---

## ✨ Features

### Core Features
- **Risk Prediction**: AI analyzes weather, pollution, and area history to calculate risk scores
- **Weekly Pricing**: Only weekly plans (no monthly/yearly lock-ins)
- **Auto Claim Trigger**: System automatically detects and initiates claims
- **Fraud Detection AI**: 50+ data point analysis for claim verification
- **Instant Payouts**: UPI within seconds, bank within minutes
- **Real-time Monitoring**: 24/7 system monitoring for disruptions

### User Flow
```
Landing Page → Persona Selection → Onboarding → AI Risk Profiling 
→ Plan Selection → Dashboard → Disruption Simulation → Claim Trigger 
→ Fraud Detection → Payout → Analytics
```

### Dashboard Features
- Weekly earnings & protected amount charts
- Risk trend visualization
- Disruption frequency tracking
- Active policy status
- Claims history
- System monitoring status

---

## 🛠 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom dark theme
- **Routing**: React Router v6
- **State Management**: React Context API
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios (for mock APIs)

---

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/               # Page components
│   ├── Landing.jsx      # Landing page with hero
│   ├── PersonaSelection.jsx  # Persona selection
│   ├── Onboarding.jsx   # Multi-step onboarding
│   ├── RiskProfiling.jsx # AI risk analysis with gauge
│   ├── PlanSelection.jsx # Weekly plan selection
│   ├── Dashboard.jsx   # Main dashboard with charts
│   ├── DisruptionSimulation.jsx # Simulate disruptions
│   ├── ClaimTrigger.jsx # Auto claim trigger
│   ├── Payout.jsx       # Payout processing
│   ├── FraudDetection.jsx # AI fraud verification
│   └── Analytics.jsx   # Analytics dashboard
├── layouts/
│   └── Layout.jsx       # Main layout with sidebar
├── context/
│   └── AppContext.jsx   # Global state management
├── services/
│   └── mockData.js      # Mock data & APIs
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── assets/              # Static assets
├── App.jsx              # Main app with routing
├── main.jsx             # Entry point
└── index.css            # Global styles
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gig-shield
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

---

## 📱 User Flow Walkthrough

### 1. Landing Page
- Beautiful hero section with problem/solution
- Platform icons (Zomato, Swiggy, Amazon, etc.)
- Stats showing 50K+ workers protected
- CTA: "Protect My Income"

### 2. Persona Selection
- Choose from: Food Delivery, Grocery, E-commerce
- Each with custom icons and descriptions

### 3. Onboarding (Stepper)
- Step 1: Name input
- Step 2: City selection (with risk level indicators)
- Step 3: Platform selection
- Step 4: Weekly income
- Step 5: Work hours

### 4. AI Risk Profiling
- Animated loading screen "Analyzing..."
- Circular gauge showing risk score (0-100)
- Three factor breakdowns:
  - Weather risk
  - Pollution index
  - Area disruption history

### 5. Plan Selection (Weekly Only)
- 3 plans: Basic (₹49), Smart (₹99), Pro (₹199)
- Only weekly pricing - no monthly/yearly
- Coverage amounts and risk percentages
- Recommended plan highlighted

### 6. Dashboard
- Welcome card with user info
- Active policy card
- Earnings chart (Recharts)
- Risk trend chart
- Disruption frequency chart
- Live system status

### 7. Disruption Simulation
- 4 disruption types to simulate:
  - Heavy Rain
  - High Pollution
  - Night Curfew
  - Flood Warning
- Click to simulate and trigger claim flow

### 8. Claim Trigger (Parametric)
- Auto-triggered UI
- Step-by-step animation:
  - Event Detected
  - Policy Matched
  - Claim Initiated
  - AI Verification
- Claim summary with estimated payout

### 9. Fraud Detection AI
- 4 verification checks:
  - Location Verification
  - Platform Integration
  - Behavioral Analysis
  - Anomaly Detection
- Confidence score display
- No anomalies detected badge

### 10. Payout Screen
- Success animation
- Processing steps:
  - Claim Verified
  - Fraud Check Passed
  - Bank Processing
  - Disbursement Complete
- Final payout amount

### 11. Analytics Dashboard
- Total payouts stat
- Claims history table
- Monthly payouts chart
- Protection coverage pie chart
- Weekly summary area chart

---

## 🎨 Design System

### Colors
- **Primary**: Cyan/Blue (#0ea5e9)
- **Accent**: Pink/Purple (#d946ef)
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)
- **Background**: Dark (#0a0a0f)
- **Card**: Dark Gray (#12121a)

### Typography
- **Headings**: Poppins (display font)
- **Body**: Inter (sans-serif)

### UI Elements
- Glassmorphism cards
- Gradient accents
- Glow effects
- Smooth animations
- Responsive design (mobile-first)

---

## 📋 Mock Data

The app includes comprehensive mock data:
- User profiles
- Weekly income
- Risk scores
- Disruption events (weather, pollution, curfew)
- Claims & payouts
- Earnings history
- Risk trends

---

## 🔒 Constraints

**Only Income Loss Protection:**
- ✅ Weather disruption coverage
- ✅ Pollution impact coverage  
- ✅ Curfew/lockdown coverage
- ✅ Weekly pricing model
- ✅ Auto-claim trigger
- ✅ AI fraud detection

**NOT Included:**
- ❌ Health insurance
- ❌ Life insurance
- ❌ Vehicle repair
- ❌ Accident claims
- ❌ Monthly/yearly plans

---

## 📄 License

MIT License - Feel free to use this project for learning and demonstration purposes.

---

## 🙏 Acknowledgments

Inspired by modern fintech products like:
- Razorpay
- Zerodha
- Cred
- Paytm

Built with ❤️ for India's gig economy workers.
