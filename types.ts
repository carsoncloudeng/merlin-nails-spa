
export enum UserRole {
  CLIENT = 'CLIENT',
  ADMIN = 'ADMIN',
  STAFF = 'STAFF'
}

export enum BookingStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED', // Admin checked the request
  TAKEN = 'TAKEN',       // Staff claimed the request
  ACCEPTED = 'ACCEPTED', // Admin approved the specific staff
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  password?: string;
  avatar?: string;
  isApproved: boolean; // For staff verification
  location?: { lat: number; lng: number };
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  category: 'Nails' | 'Spa' | 'Massage' | 'Beauty';
  image: string;
}

export interface Staff {
  id: string;
  name: string;
  skills: string[];
  rating: number;
  avatar: string;
  available: boolean;
}

export interface Booking {
  id: string;
  clientId: string;
  clientName: string;
  serviceId: string;
  serviceName: string;
  staffId?: string;
  staffName?: string;
  date: string;
  time: string;
  status: BookingStatus;
  price: number;
  location?: { lat: number; lng: number };
  paid: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderType: 'user' | 'ai' | 'admin';
  text: string;
  timestamp: string;
}

export interface Conversation {
  clientId: string;
  clientName: string;
  messages: ChatMessage[];
  lastUpdated: string;
}
