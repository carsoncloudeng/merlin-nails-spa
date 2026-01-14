
import React from 'react';
import { Booking, BookingStatus, User } from '../types';

interface StaffViewProps {
  bookings: Booking[];
  currentUser: User;
  onUpdateBooking: (booking: Booking) => void;
}

const StaffView: React.FC<StaffViewProps> = ({ bookings, currentUser, onUpdateBooking }) => {
  const availableJobs = bookings.filter(b => b.status === BookingStatus.VERIFIED);
  const myJobs = bookings.filter(b => b.staffId === currentUser.id);
  const completedJobs = myJobs.filter(b => b.status === BookingStatus.COMPLETED);
  const totalEarned = completedJobs.reduce((sum, b) => sum + (b.price * 0.4), 0);
  const pendingPayout = myJobs.filter(b => b.status === BookingStatus.ACCEPTED || b.status === BookingStatus.IN_PROGRESS)
                        .reduce((sum, b) => sum + (b.price * 0.4), 0);

  const openInMaps = (lat?: number, lng?: number) => {
    if (lat && lng) window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
    else alert("Location not shared yet.");
  };

  return (
    <div className="animate-fade-in space-y-8 pb-12 w-full">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif text-plum font-bold">My Earnings</h2>
          <p className="label-text mt-1">Specialist: {currentUser.name}</p>
        </div>
        <div className="text-right">
          <p className="label-text !opacity-30">40% Share Total</p>
          <p className="text-3xl font-serif text-plum font-bold">${totalEarned.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-plum text-blush p-6 rounded-[2rem] shadow-lg border-2 border-white">
          <p className="label-text text-blush/40 mb-1">Cleared</p>
          <h4 className="text-2xl font-serif font-bold text-white">${totalEarned.toFixed(2)}</h4>
        </div>
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-plum/10">
          <p className="label-text mb-1">Reserved</p>
          <h4 className="text-2xl font-serif font-bold text-plum">${pendingPayout.toFixed(2)}</h4>
        </div>
      </div>

      <div>
        <h3 className="font-serif text-xl text-plum font-bold mb-4 flex items-center gap-2">
          New Pool
          {availableJobs.length > 0 && <span className="bg-blush text-plum text-[10px] px-2 py-0.5 rounded-full font-black animate-pulse">{availableJobs.length}</span>}
        </h3>
        <div className="space-y-4">
          {availableJobs.map(b => (
            <div key={b.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-plum/5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-plum">{b.serviceName}</h4>
                  <p className="label-text !opacity-40 mt-1">{b.date} @ {b.time}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-plum text-lg">${(b.price * 0.4).toFixed(2)}</p>
                  <p className="label-text !opacity-30">Your Share</p>
                </div>
              </div>
              <button 
                onClick={() => onUpdateBooking({ ...b, status: BookingStatus.TAKEN, staffId: currentUser.id, staffName: currentUser.name })}
                className="w-full bg-plum text-blush py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md"
              >
                Claim This Job
              </button>
            </div>
          ))}
          {availableJobs.length === 0 && (
            <div className="text-center py-10 bg-white/50 rounded-[2rem] border border-dashed border-plum/10">
              <p className="text-plum/30 text-sm">No new jobs in the pool.</p>
            </div>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-serif text-xl text-plum font-bold mb-4">Current Work</h3>
        <div className="space-y-4">
          {myJobs.filter(j => j.status === BookingStatus.ACCEPTED || j.status === BookingStatus.IN_PROGRESS).map(b => (
            <div key={b.id} className="bg-white p-6 rounded-[2rem] shadow-md border-l-4 border-blush">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-bold text-plum">{b.clientName}</h4>
                  <p className="label-text mt-1">{b.serviceName}</p>
                </div>
                <button onClick={() => openInMaps(b.location?.lat, b.location?.lng)} className="bg-cream text-plum p-2 rounded-xl border border-plum/10">📍</button>
              </div>
              <div className="flex gap-2">
                {b.status === BookingStatus.ACCEPTED ? (
                  <button onClick={() => onUpdateBooking({...b, status: BookingStatus.IN_PROGRESS})} className="flex-1 bg-plum text-blush py-3 rounded-xl text-[10px] font-black uppercase tracking-widest">Start Service</button>
                ) : (
                  <button onClick={() => onUpdateBooking({...b, status: BookingStatus.COMPLETED})} className="flex-1 bg-gold text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest">Complete & Close</button>
                )}
              </div>
            </div>
          ))}
          {myJobs.filter(j => j.status === BookingStatus.ACCEPTED || j.status === BookingStatus.IN_PROGRESS).length === 0 && (
            <p className="text-center py-6 text-plum/30 text-sm italic">No active sessions.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffView;
