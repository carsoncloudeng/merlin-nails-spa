
import React, { useState, useEffect } from 'react';
import { 
  User, 
  UserRole, 
  Booking, 
  BookingStatus, 
  Service, 
  Staff 
} from './types';
import { SERVICES } from './constants';
import { db } from './db';
import ClientView from './components/ClientView';
import AdminView from './components/AdminView';
import StaffView from './components/StaffView';
import AIChat from './components/AIChat';
import Navigation from './components/Navigation';
import Login from './components/Login';
import BookingModal from './components/BookingModal';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>(db.getBookings());
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'bookings' | 'profile' | 'admin' | 'staff' | 'support'>('home');
  const [bookingInProgress, setBookingInProgress] = useState<Service | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setBookings(db.getBookings());
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    if (authenticatedUser.role === UserRole.ADMIN) setActiveTab('admin');
    else if (authenticatedUser.role === UserRole.STAFF) setActiveTab('staff');
    else setActiveTab('home');
  };

  const handleBookingCreate = (service: Service, date: string, time: string, staff?: Staff, location?: { lat: number; lng: number }) => {
    const newBooking: Booking = {
      id: `b-${Date.now()}`,
      clientId: user!.id,
      clientName: user!.name,
      serviceId: service.id,
      serviceName: service.name,
      staffId: staff?.id,
      staffName: staff?.name || 'Any Available',
      date,
      time,
      status: BookingStatus.PENDING,
      price: service.price,
      location,
      paid: false
    };
    db.saveBooking(newBooking);
    setBookings(db.getBookings());
    setBookingInProgress(null);
  };

  const updateBooking = (updated: Booking) => {
    db.saveBooking(updated);
    setBookings(db.getBookings());
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('home');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container flex flex-col pb-24">
      <header className="pt-10 px-5 flex justify-between items-center glass-effect sticky top-0 z-30 pb-5 border-b border-blush/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-plum rounded-xl flex items-center justify-center text-blush text-xl font-bold shadow-md">M</div>
          <div>
            <h1 className="text-xl font-serif font-bold text-plum tracking-tight leading-none">Merlin</h1>
            <p className="text-[8px] uppercase tracking-[0.2em] text-gold font-bold">Nails & Spa</p>
          </div>
        </div>
        <button 
          onClick={handleLogout} 
          className="bg-blush/20 text-plum px-4 py-2 rounded-full text-[9px] uppercase font-bold tracking-widest hover:bg-blush hover:text-white transition-all"
        >
          Logout
        </button>
      </header>

      <main className="flex-1 px-4 pt-6">
        {user.role === UserRole.CLIENT && (
          <ClientView 
            activeTab={activeTab} 
            bookings={bookings.filter(b => b.clientId === user.id)}
            onBook={(s) => setBookingInProgress(s)}
            user={user}
            onUpdateBooking={updateBooking}
          />
        )}
        {user.role === UserRole.ADMIN && (
          <AdminView 
            bookings={bookings} 
            onUpdateBooking={updateBooking}
          />
        )}
        {user.role === UserRole.STAFF && (
          <StaffView 
            bookings={bookings}
            currentUser={user}
            onUpdateBooking={updateBooking}
          />
        )}
      </main>

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} role={user.role} />

      {user.role === UserRole.CLIENT && activeTab !== 'support' && (
        <AIChat 
          isOpen={isChatOpen} 
          setIsOpen={setIsChatOpen} 
          user={user}
          onBookingIntent={(serviceName) => {
            const s = SERVICES.find(sv => sv.name.toLowerCase().includes(serviceName.toLowerCase())) || SERVICES[0];
            setBookingInProgress(s);
          }}
        />
      )}

      {bookingInProgress && (
        <BookingModal 
          service={bookingInProgress} 
          onClose={() => setBookingInProgress(null)}
          onConfirm={handleBookingCreate}
        />
      )}
    </div>
  );
};

export default App;
