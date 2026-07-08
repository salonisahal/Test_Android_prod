import { CompanyValue, Feature, PricingPlan, ResourceItem, Testimonial } from '../types';

export const features: Feature[] = [
  {
    id: 'feature-1',
    title: 'Analytics',
    description: 'Reporting and engagement metrics with real-time clarity.',
    icon: 'analytics',
  },
  {
    id: 'feature-2',
    title: 'Community',
    description: 'Stronger customer relationships with guided journeys.',
    icon: 'groups',
  },
  {
    id: 'feature-3',
    title: 'Automation',
    description: 'Workflow automation that scales without complexity.',
    icon: 'bolt',
  },
  {
    id: 'feature-4',
    title: 'Security',
    description: 'Enterprise-grade controls, compliance, and audit trails.',
    icon: 'security',
  },
  {
    id: 'feature-5',
    title: 'AI Insights',
    description: 'Predictive insights that surface growth opportunities.',
    icon: 'psychology',
  },
  {
    id: 'feature-6',
    title: 'Integrations',
    description: 'Connect with your stack in minutes, not weeks.',
    icon: 'hub',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Ava Mitchell',
    company: 'Vertex Capital',
    review: 'Circle gave us instant clarity on customer engagement. The dashboards are fast, precise, and beautiful.',
    rating: 5,
  },
  {
    id: 'testimonial-2',
    name: 'Noah Patel',
    company: 'Brightline AI',
    review: 'The automation flows saved our team hours every week while improving response times.',
    rating: 5,
  },
  {
    id: 'testimonial-3',
    name: 'Sophia Lee',
    company: 'Northwind SaaS',
    review: 'Premium design, premium results. The onboarding is smooth and the support is unmatched.',
    rating: 4,
  },
  {
    id: 'testimonial-4',
    name: 'Ethan Wright',
    company: 'Helios Ventures',
    review: 'We replaced three tools with Circle and gained a unified engagement view instantly.',
    rating: 5,
  },
  {
    id: 'testimonial-5',
    name: 'Anuradha',
    company: 'Bluewave Labs',
    review: 'Circle has been a fantastic upgrade for our team. The insights are clear, the UI is delightful, and onboarding felt effortless.',
    rating: 5,
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'plan-starter',
    name: 'Starter',
    price: 'Free',
    highlighted: false,
    features: ['Core analytics', 'Basic automations', 'Community hub', 'Email support'],
  },
  {
    id: 'plan-pro',
    name: 'Professional',
    price: '$29/month',
    highlighted: true,
    features: ['Advanced reports', 'Unlimited workflows', 'Priority support', 'Custom branding'],
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise',
    price: 'Custom',
    highlighted: false,
    features: ['Dedicated success team', 'Security reviews', 'Custom SLAs', 'On-prem options'],
  },
];

export const resources: ResourceItem[] = [
  {
    id: 'resource-1',
    title: 'Product Tour',
    description: 'Discover how Circle drives growth with unified analytics.',
  },
  {
    id: 'resource-2',
    title: 'Integration Playbook',
    description: 'Connect your CRM, email, and data tools quickly.',
  },
  {
    id: 'resource-3',
    title: 'AI Insights Guide',
    description: 'Turn engagement trends into actionable automation.',
  },
  {
    id: 'resource-4',
    title: 'Security Brief',
    description: 'Enterprise-grade governance with detailed audit trails.',
  },
];

export const companyValues: CompanyValue[] = [
  {
    id: 'value-1',
    title: 'Trust at scale',
    description: 'Compliance-first workflows that meet global standards.',
  },
  {
    id: 'value-2',
    title: 'Customer obsession',
    description: 'Dedicated support and proactive success insights.',
  },
  {
    id: 'value-3',
    title: 'Speed to impact',
    description: 'Launch fast, iterate faster, and scale confidently.',
  },
  {
    id: 'value-4',
    title: 'Modern architecture',
    description: 'Cloud-ready foundations for every growth stage.',
  },
];
