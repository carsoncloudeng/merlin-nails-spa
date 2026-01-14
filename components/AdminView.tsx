
import React, { useState, useEffect } from 'react';
import { Booking, BookingStatus, User, UserRole } from '../types';
import { db } from '../db';

interface AdminViewProps {
  bookings: Booking[];
  onUpdateBooking: (booking: Booking) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ bookings, onUpdateBooking }) => {
  const [adminTab, setAdminTab] = useState<'requests' | 'staff' | 'chats'>('requests');
  const [users, setUsers] = useState<User[]>(db.getUsers());

  // Refresh users list periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setUsers(db.getUsers());
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const allStaff = users.filter(u => u.role === UserRole.STAFF);
  const pendingStaff = allStaff.filter(u => !u.isApproved);
  const approvedStaff = allStaff.filter(u => u.isApproved);
  const conversations = db.getChats();

  const handleApproveStaff = (staff: User) => {
    const updatedStaff = { ...staff, isApproved: true };
    db.saveUser(updatedStaff);
    setUsers(db.getUsers());
    alert(`${staff.name} is now officially enrolled!`);
  };

  const calculateEarnings = (staffId: string) => 
    bookings.filter(b => b.staffId === staffId && b.status === BookingStatus.COMPLETED)
            .reduce((sum, b) => sum + (b.price * 0.4), 0);

  const totalOwed = approvedStaff.reduce((sum, s) => sum + calculateEarnings(s.id), 0);

  return (
    <div className="animate-fade-in space-y-6 pb-12">
      {/* Earnings Overview */}
      <div className="bg-plum p-6 rounded-[2rem] shadow-xl text-blush border-2 border-white">
        <p className="label-text text-blush/60 mb-2">Payout Obligations (Staff 40%)</p>
        <div className="flex justify-between items-end">
            <h2 className="text-3xl font-serif text-white font-bold">${totalOwed.toFixed(2)}</h2>
            <div className="text-right">
                <p className="label-text text-blush/40">House Profit</p>
                <p className="text-lg font-bold text-white">${(totalOwed * 1.5).toFixed(2)}</p>
            </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex gap-1 bg-white p-1 rounded-2xl border border-plum/10 shadow-sm sticky top-[80px] z-20">
        {(['requests', 'staff', 'chats'] as const).map(t => (
          <button
            key={t}
            onClick={() => setAdminTab(t)}
            className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${adminTab === t ? 'bg-plum text-blush shadow-md' : 'text-plum/40'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {adminTab === 'requests' && (
        <div className="space-y-4">
          <h3 className="font-serif text-xl text-plum font-bold">New Booking Stream</h3>
          {bookings.map(b => (
            <div key={b.id} className="bg-white p-5 rounded-[1.5rem] shadow-sm border border-plum/5">
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <h4 className="font-bold text-plum text-md">{b.clientName}</h4>
                        <p className="label-text mt-1">{b.serviceName}</p>
                    </div>
                    <span className="text-[9px] font-black px-3 py-1 rounded-full bg-cream text-plum border border-plum/10 uppercase">{b.status}</span>
                </div>
                <div className="flex gap-2">
                    {b.status === BookingStatus.PENDING && (
                        <button onClick={() => onUpdateBooking({ ...b, status: BookingStatus.VERIFIED })} className="flex-1 bg-plum text-blush py-3 rounded-xl text-[10px] font-black uppercase tracking-widest">Verify Request</button>
                    )}
                    {b.status === BookingStatus.TAKEN && (
                        <button onClick={() => onUpdateBooking({ ...b, status: BookingStatus.ACCEPTED })} className="flex-1 bg-gold text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest">Approve {b.staffName}</button>
                    )}
                </div>
            </div>
          ))}
          {bookings.length === 0 && <p className="text-center py-10 text-plum/30 italic text-sm">No bookings found.</p>}
        </div>
      )}

      {adminTab === 'staff' && (
        <div className="space-y-6">
            {/* Enrollment Section */}
            <section>
              <h3 className="font-serif text-xl text-plum font-bold mb-4">Enroll New Staff</h3>
              {pendingStaff.length === 0 ? (
                <div className="bg-white/50 border border-dashed border-plum/20 p-6 rounded-[1.5rem] text-center">
                  <p className="text-plum/30 text-sm italic">No pending enrollments.</p>
                </div>
              ) : (
                pendingStaff.map(s => (
                  <div key={s.id} className="bg-white p-4 rounded-[1.5rem] shadow-md border-l-4 border-gold flex justify-between items-center mb-3">
                    <div>
                      <p className="font-bold text-plum">{s.name}</p>
                      <p className="text-[10px] text-plum/50">{s.email}</p>
                    </div>
                    <button 
                      onClick={() => handleApproveStaff(s)}
                      className="bg-plum text-blush px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest"
                    >
                      Admit
                    </button>
                  </div>
                ))
              )}
            </section>

            {/* Approved Team */}
            <section>
              <h3 className="font-serif text-xl text-plum font-bold mb-4">The Merlin Team</h3>
              <div className="grid gap-4">
                {approvedStaff.map(s => (
                  <div key={s.id} className="bg-white p-5 rounded-[1.5rem] shadow-sm border border-plum/5 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-plum rounded-xl flex items-center justify-center text-blush font-serif font-bold text-lg">{s.name.charAt(0)}</div>
                      <div>
                        <p className="font-bold text-plum">{s.name}</p>
                        <p className="text-[9px] font-black text-gold uppercase tracking-widest">40% Commission Active</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-serif font-bold text-plum">${calculateEarnings(s.id).toFixed(2)}</p>
                      <p className="label-text !opacity-30">Earned</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
        </div>
      )}

      {adminTab === 'chats' && (
        <div className="space-y-6">
          <h3 className="font-serif text-xl text-plum font-bold">AI Support Logs</h3>
          {conversations.map(conv => (
            <div key={conv.clientId} className="bg-white p-6 rounded-[2rem] shadow-sm border border-plum/10">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-cream rounded-full flex items-center justify-center text-plum font-bold border border-plum/10">{conv.clientName.charAt(0)}</div>
                    <span className="font-bold text-plum">{conv.clientName}</span>
                </div>
                <div className="max-h-48 overflow-y-auto space-y-3 mb-4 bg-cream/50 p-4 rounded-[1.5rem] border border-plum/5 scrollbar-hide">
                    {conv.messages.map(m => (
                    <div key={m.id} className="text-[11px] leading-relaxed">
                        <span className={`font-black uppercase tracking-widest mr-2 ${m.senderType === 'user' ? 'text-gold' : 'text-plum/30'}`}>{m.senderType}:</span>
                        <span className="text-plum">{m.text}</span>
                    </div>
                    ))}
                </div>
                <button onClick={() => alert("Connecting to client...")} className="w-full bg-plum text-blush py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg">Take Over Chat</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminView;
