
import { Feature, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'Apps', href: '#apps' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

export interface PioneerApp extends Feature {
  url: string;
  badge: string;
}

export const APPS: PioneerApp[] = [
  {
    id: 1,
    title: 'Pioneer Coders Hiring Hub',
    description: 'End-to-end HRMS: recruitment, onboarding, timesheets and analytics for efficient hiring workflows.',
    icon: 'user-check',
    url: 'https://pioneercodershiringhub.com/',
    badge: 'HRMS'
  },
  {
    id: 2,
    title: 'Pioneer LnD Hub',
    description: 'Learning & development platform for courses, assessments, and skill tracking.',
    icon: 'book',
    url: 'https://pioneerlndhub.com',
    badge: 'Learning'
  },
  {
    id: 3,
    title: 'Pioneer Meetings',
    description: 'Scheduling, video meetings, and collaborative agendas for distributed teams.',
    icon: 'users',
    url: 'https://pioneermeetings.com/',
    badge: 'Collab'
  },
  {
    id: 4,
    title: 'Pioneer Promotions',
    description: 'Marketing automation and CRM tools to streamline campaigns and leads.',
    icon: 'trending-up',
    url: 'https://pioneerpromotionshub.com/login',
    badge: 'CRM'
  }
];

export const PRICING_PLANS = [
  {
    id: 1,
    name: 'Essential',
    price: '$299',
    description: 'Perfect for small startups.',
    features: ['Core Modules', 'Standard Support'],
    recommended: false,
  },
  {
    id: 2,
    name: 'Growth',
    price: '$699',
    description: 'Advanced features for scaling.',
    features: ['Advanced Analytics', 'Priority Support', 'Full API'],
    recommended: true,
  },
  {
    id: 3,
    name: 'Elite',
    price: 'Custom',
    description: 'Tailored for industry leaders.',
    features: ['Dedicated Cluster', 'SLA Guarantee', 'Custom Workflows'],
    recommended: false,
  },
];
