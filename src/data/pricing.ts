import type { Plan } from '../types'

export const PLANS: Plan[] = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever free',
    desc: 'Perfect for freelancers just getting started.',
    features: ['Up to 3 users', '500 contacts', 'Basic pipeline', 'Email logging', 'Community support'],
    cta: 'Get started free',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '$29',
    period: 'per user / month',
    desc: 'For growing teams that need automation.',
    features: ['Unlimited users', '10,000 contacts', 'Visual pipelines', 'Workflow automation', 'Email sequences', 'Revenue forecasting', 'Priority support'],
    cta: 'Start free trial',
    highlight: true,
  },
  {
    name: 'Scale',
    price: '$69',
    period: 'per user / month',
    desc: 'For larger teams needing advanced analytics.',
    features: ['Everything in Growth', 'Unlimited contacts', 'Custom fields & views', 'Win/loss reporting', 'SSO & admin controls', 'SLA support'],
    cta: 'Talk to sales',
    highlight: false,
  },
]
