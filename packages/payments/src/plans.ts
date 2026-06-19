export const PLANS = {
  STARTER: {
    id: 'starter',
    name: 'Starter',
    priceINR: 199900,        // ₹1,999 in paise
    interviewLimit: 50,
    finalCandidateCount: 3,
    features: ['1 active campaign', '50 AI interviews', 'Email support'],
  },
  GROWTH: {
    id: 'growth',
    name: 'Growth',
    priceINR: 499900,        // ₹4,999
    interviewLimit: 200,
    finalCandidateCount: 10,
    features: ['3 active campaigns', '200 AI interviews', 'Priority support'],
  },
  SCALE: {
    id: 'scale',
    name: 'Scale',
    priceINR: 1499900,       // ₹14,999
    interviewLimit: 1000,
    finalCandidateCount: 25,
    features: ['Unlimited campaigns', '1000 AI interviews', 'Dedicated support'],
  },
} as const
