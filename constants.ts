import { Campaign } from './types';

export const BKASH_NUMBER = "+8801726859915";
export const APP_NAME = "Help Each Other";

export const CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    title: 'Feed Hungry Children',
    description: 'Provide nutritious meals to children in remote villages who suffer from malnutrition.',
    image: 'https://picsum.photos/seed/hungry/800/600',
    raised: 12500,
    goal: 50000,
    category: 'Food'
  },
  {
    id: '2',
    title: 'Emergency Medical Aid',
    description: 'Help poor families afford life-saving surgeries and medicines they critically need.',
    image: 'https://picsum.photos/seed/medical/800/600',
    raised: 8200,
    goal: 25000,
    category: 'Medical'
  },
  {
    id: '3',
    title: 'Education for All',
    description: 'Building schools and providing books for children who have never seen a classroom.',
    image: 'https://picsum.photos/seed/education/800/600',
    raised: 34000,
    goal: 40000,
    category: 'Education'
  },
  {
    id: '4',
    title: 'Winter Cloth Distribution',
    description: 'Providing warm clothes and blankets to the homeless during the harsh winter.',
    image: 'https://picsum.photos/seed/winter/800/600',
    raised: 5000,
    goal: 10000,
    category: 'Emergency'
  }
];

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Campaigns', href: '#campaigns' },
  { name: 'Impact', href: '#impact' },
  { name: 'Contact', href: '#contact' },
];