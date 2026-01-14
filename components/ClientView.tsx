
import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { Service, Booking, BookingStatus, User } from '../types';
import AIChat from './AIChat';

interface ClientViewProps {
  activeTab: string;
  bookings: Booking[];
  onBook: (service: Service) => void;
  user: User;
  onUpdateBooking: (booking: Booking) => void;
}

const ClientView: React.FC<ClientViewProps> = ({ activeTab, bookings, onBook, user, onUpdateBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Nails', 'Massage', 'Spa', 'Beauty'];

  const filteredServices = selectedCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedCategory);

  const handlePay = (booking: Booking) => {
    const card = prompt("Enter payment details:");
    if (card) {
      onUpdateBooking({ ...booking, paid: true });
      alert("Payment Secured.");
    }
  };

  if (activeTab === 'support') {
    return (
      <div className="animate-fade-in w-full pb-10">
        <h2 className="text-3xl font-serif text-plum font-bold mb-2">Concierge</h2>
        <div className="h-[70vh] bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-blush/10">
            <AIChat 
                isOpen={true} 
                setIsOpen={() => {}} 
                user={user} 
                inline={true}
                onBookingIntent={(serviceName) => {
                    const s = SERVICES.find(sv => sv.name.toLowerCase().includes(serviceName.toLowerCase())) || SERVICES[0];
                    onBook(s);
                }} 
            />
        </div>
      </div>
    );
  }

  if (activeTab === 'bookings') {
    return (
      <div className="animate-fade-in space-y-5 pb-10">
        <h2 className="text-3xl font-serif text-plum font-bold mb-6">Service History</h2>
        {bookings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[2rem] border border-blush/10">
            <p className="text-plum/30 italic text-sm">No reservations yet.</p>
          </div>
        ) : (
          bookings.map(b => (
            <div key={b.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-blush/5">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-plum text-lg">{b.serviceName}</h4>
                  <p className="text-[10px] text-plum/40 uppercase tracking-widest font-black mt-1">{b.date} • {b.time}</p>
                </div>
                <div className="text-[9px] font-black px-3 py-1.5 rounded-full bg-ivory text-plum/40 border border-blush/10 uppercase">
                  {b.status}
                </div>
              </div>
              <div className="mt-6 flex justify-between items-center">
                  <span className={`text-[10px] font-black uppercase ${b.paid ? 'text-green-500' : 'text-gold'}`}>{b.paid ? 'Paid' : 'Unpaid'}</span>
                  {!b.paid && <button onClick={() => handlePay(b)} className="bg-blush text-white px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest">Pay</button>}
              </div>
            </div>
          ))
        )}
      </div>
    );
  }

  if (activeTab === 'profile') {
      return (
          <div className="animate-fade-in pb-10">
              <h2 className="text-3xl font-serif text-plum font-bold mb-8">My Account</h2>
              <div className="bg-white p-10 rounded-[3rem] border border-blush/10 shadow-xl text-center">
                  <div className="w-24 h-24 bg-blush/20 rounded-full mx-auto mb-6 border-4 border-white shadow-lg overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${user.id}`} alt="User" />
                  </div>
                  <h3 className="text-2xl font-bold text-plum">{user.name}</h3>
                  <p className="text-sm text-plum/30 mb-8">{user.email}</p>
                  <div className="grid grid-cols-2 gap-4">
                      <div className="bg-ivory p-5 rounded-2xl border border-blush/5">
                          <p className="text-[9px] font-black text-plum/30 uppercase">Credits</p>
                          <p className="text-xl font-serif text-plum">1.2k</p>
                      </div>
                      <div className="bg-ivory p-5 rounded-2xl border border-blush/5">
                          <p className="text-[9px] font-black text-plum/30 uppercase">Tier</p>
                          <p className="text-xl font-serif text-gold">ELITE</p>
                      </div>
                  </div>
              </div>
          </div>
      )
  }

  return (
    <div className="animate-fade-in w-full pb-10">
      <div className="mb-10">
        <h2 className="text-4xl font-serif text-plum font-bold">Hi, {user.name.split(' ')[0]}</h2>
        <p className="text-[10px] text-plum/30 uppercase tracking-[0.3em] font-black mt-2">Welcome to your sanctuary</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-8 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              selectedCategory === cat ? 'bg-plum text-blush shadow-lg scale-105' : 'bg-white text-plum/30 border border-blush/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-10">
        {filteredServices.map(service => (
          <div key={service.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-blush/10">
            <div className="h-60 overflow-hidden relative">
              <img src={service.image} className="w-full h-full object-cover" alt={service.name} />
              <div className="absolute top-4 right-4 bg-white/95 px-4 py-2 rounded-full text-xs font-black text-plum shadow-md">${service.price}</div>
            </div>
            <div className="p-8">
              <h4 className="text-2xl font-serif font-bold text-plum mb-3">{service.name}</h4>
              <p className="text-xs text-plum/50 leading-relaxed mb-8">{service.description}</p>
              <button 
                onClick={() => onBook(service)}
                className="w-full bg-plum text-blush py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:opacity-90 transition"
              >
                Book Experience
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientView;
