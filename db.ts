
import { User, Booking, Conversation } from './types';

const KEYS = {
  USERS: 'merlin_users',
  BOOKINGS: 'merlin_bookings',
  CHATS: 'merlin_chats'
};

export const db = {
  getUsers: (): User[] => JSON.parse(localStorage.getItem(KEYS.USERS) || '[]'),
  saveUser: (user: User) => {
    const users = db.getUsers();
    localStorage.setItem(KEYS.USERS, JSON.stringify([...users.filter(u => u.id !== user.id), user]));
  },
  
  getBookings: (): Booking[] => JSON.parse(localStorage.getItem(KEYS.BOOKINGS) || '[]'),
  saveBooking: (booking: Booking) => {
    const bookings = db.getBookings();
    localStorage.setItem(KEYS.BOOKINGS, JSON.stringify([...bookings.filter(b => b.id !== booking.id), booking]));
  },

  getChats: (): Conversation[] => JSON.parse(localStorage.getItem(KEYS.CHATS) || '[]'),
  saveChat: (chat: Conversation) => {
    const chats = db.getChats();
    localStorage.setItem(KEYS.CHATS, JSON.stringify([...chats.filter(c => c.clientId !== chat.clientId), chat]));
  }
};
