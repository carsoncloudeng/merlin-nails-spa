
import { Service, Staff, UserRole } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Luxury Gel Manicure',
    description: 'A premium treatment including nail shaping, cuticle care, and long-lasting gel polish.',
    price: 45,
    duration: 45,
    category: 'Nails',
    image: 'https://images.pexels.com/photos/3997391/pexels-photo-3997391.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 's2',
    name: 'Merlin Royal Pedicure',
    description: 'Relaxing foot soak, sea salt exfoliation, and hot stone massage for ultimate rejuvenation.',
    price: 65,
    duration: 60,
    category: 'Nails',
    image: 'https://images.pexels.com/photos/3997389/pexels-photo-3997389.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 's3',
    name: 'Deep Tissue Massage',
    description: 'Therapeutic pressure targeting deeper layers of muscle to release chronic tension.',
    price: 120,
    duration: 90,
    category: 'Massage',
    image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 's4',
    name: 'Swedish Relaxation',
    description: 'Long, gliding strokes to improve circulation and promote total body relaxation.',
    price: 95,
    duration: 60,
    category: 'Massage',
    image: 'https://images.pexels.com/photos/3997981/pexels-photo-3997981.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 's5',
    name: 'Organic Hydrating Facial',
    description: 'Premium hydration treatment using botanical extracts for a glowing, youthful complexion.',
    price: 85,
    duration: 60,
    category: 'Beauty',
    image: 'https://images.pexels.com/photos/3762875/pexels-photo-3762875.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 's6',
    name: 'Signature Spa Ritual',
    description: 'A holistic experience combining exfoliation, body wrap, and aromatherapy.',
    price: 150,
    duration: 120,
    category: 'Spa',
    image: 'https://images.pexels.com/photos/6663571/pexels-photo-6663571.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export const STAFF: Staff[] = [
  {
    id: 'st1',
    name: 'Elena Rose',
    skills: ['Nails', 'Beauty'],
    rating: 4.9,
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
    available: true
  },
  {
    id: 'st2',
    name: 'Marcus Thorne',
    skills: ['Massage', 'Spa'],
    rating: 4.8,
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    available: true
  },
  {
    id: 'st3',
    name: 'Sophia Chen',
    skills: ['Beauty', 'Facials'],
    rating: 5.0,
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    available: true
  }
];

export const INITIAL_USER = null;
