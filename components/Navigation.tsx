
import React from 'react';
import { UserRole } from '../types';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  role: UserRole;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab, role }) => {
  const tabs = role === UserRole.CLIENT ? [
    { id: 'home', label: 'Explore', icon: '✨' },
    { id: 'bookings', label: 'Visits', icon: '📅' },
    { id: 'support', label: 'Help', icon: '💬' },
    { id: 'profile', label: 'Account', icon: '👤' },
  ] : role === UserRole.ADMIN ? [
    { id: 'admin', label: 'Desk', icon: '📊' },
    { id: 'staff', label: 'Team', icon: '👥' },
    { id: 'chats', label: 'Logs', icon: '👁️' },
  ] : [
    { id: 'staff', label: 'Earnings', icon: '💰' },
    { id: 'profile', label: 'Me', icon: '👤' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full max-w-[480px] mx-auto bg-white border-t border-plum/10 h-18 flex items-center justify-around px-4 z-40 glass-effect safe-bottom">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center justify-center space-y-0.5 py-3 transition-all ${activeTab === tab.id ? 'text-plum' : 'text-plum/20'}`}
        >
          <span className="text-xl">{tab.icon}</span>
          <span className={`text-[7px] font-black tracking-[0.15em] uppercase ${activeTab === tab.id ? 'text-plum opacity-100' : 'text-plum/30'}`}>{tab.label}</span>
          {activeTab === tab.id && <div className="w-1 h-1 bg-gold rounded-full mt-0.5"></div>}
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
