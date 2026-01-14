
import React, { useState } from 'react';
import { Service, Staff } from '../types';
import { STAFF } from '../constants';

interface BookingModalProps {
  service: Service;
  onClose: () => void;
  onConfirm: (service: Service, date: string, time: string, staff?: Staff, location?: { lat: number; lng: number }) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ service, onClose, onConfirm }) => {
  const [selectedStaff, setSelectedStaff] = useState<Staff | undefined>();
  const [date, setDate] = useState('2024-12-15');
  const [time, setTime] = useState('14:00');
  const [isLocating, setIsLocating] = useState(false);

  const handleBook = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = { lat: position.coords.latitude, lng: position.coords.longitude };
          setIsLocating(false);
          onConfirm(service, date, time, selectedStaff, loc);
          alert("Confirmed! Location shared.");
        },
        () => {
          setIsLocating(false);
          onConfirm(service, date, time, selectedStaff);
          alert("Confirmed!");
        }
      );
    } else {
      setIsLocating(false);
      onConfirm(service, date, time, selectedStaff);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-plum/30 backdrop-blur-md animate-fade-in">
      <div className="bg-white w-full max-w-[460px] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col border border-blush/10">
        <div className="relative h-44 overflow-hidden">
          <img src={service.image} className="w-full h-full object-cover" alt={service.name} />
          <button onClick={onClose} className="absolute top-5 right-5 bg-white/90 text-plum w-10 h-10 rounded-full flex items-center justify-center shadow-lg font-bold">✕</button>
        </div>
        
        <div className="p-8">
          <div className="mb-6">
            <h2 className="text-3xl font-serif text-plum font-bold">{service.name}</h2>
            <p className="text-[10px] text-plum/30 tracking-[0.2em] font-black uppercase mt-1">${service.price} • {service.duration} Mins</p>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-[9px] uppercase font-bold text-plum/40 mb-3">Choice of Specialist</p>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {STAFF.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStaff(s)}
                    className={`flex-shrink-0 flex flex-col items-center gap-2 transition-all ${selectedStaff?.id === s.id ? 'scale-110' : 'opacity-30'}`}
                  >
                    <img src={s.avatar} className={`w-14 h-14 rounded-2xl border-2 ${selectedStaff?.id === s.id ? 'border-blush shadow-md' : 'border-transparent'}`} alt={s.name} />
                    <span className="text-[9px] font-black text-plum uppercase">{s.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[9px] uppercase font-bold text-plum/40 mb-2">Arrival Date</p>
                <input 
                  type="date" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-ivory border-none rounded-2xl px-4 py-4 text-xs text-plum font-bold focus:ring-2 focus:ring-blush"
                />
              </div>
              <div>
                <p className="text-[9px] uppercase font-bold text-plum/40 mb-2">Arrival Time</p>
                <select 
                  value={time} 
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-ivory border-none rounded-2xl px-4 py-4 text-xs text-plum font-bold focus:ring-2 focus:ring-blush"
                >
                  <option value="10:00">10:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                </select>
              </div>
            </div>

            <button 
              onClick={handleBook}
              disabled={isLocating}
              className="w-full bg-plum text-blush py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:opacity-90 transition"
            >
              {isLocating ? 'Securing...' : 'Book Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
