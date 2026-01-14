
import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { db } from '../db';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [role, setRole] = useState<UserRole>(UserRole.CLIENT);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const users = db.getUsers();

    if (isRegistering) {
      if (users.find(u => u.email === email)) {
        alert("Email already exists!");
        return;
      }
      const newUser: User = {
        id: `u-${Date.now()}`,
        name,
        email,
        password,
        role,
        isApproved: role === UserRole.CLIENT || role === UserRole.ADMIN
      };
      db.saveUser(newUser);
      alert(role === UserRole.STAFF ? "Success! Wait for Admin approval." : "Welcome! Please log in.");
      setIsRegistering(false);
    } else {
      if (email === 'admin@merlin.com' && password === 'admin') {
        onLogin({ id: 'admin-1', name: 'Merlin Admin', email: 'admin@merlin.com', role: UserRole.ADMIN, isApproved: true });
        return;
      }
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) { alert("Invalid login details."); return; }
      if (!user.isApproved) { alert("Account pending approval."); return; }
      onLogin(user);
    }
  };

  return (
    <div className="min-h-screen w-full bg-ivory flex flex-col items-center justify-center p-6">
      <div className="text-center mb-10">
        <div className="w-24 h-24 bg-plum rounded-[2rem] mx-auto flex items-center justify-center text-blush text-5xl shadow-2xl mb-6 transform -rotate-6 border-4 border-white">M</div>
        <h1 className="text-4xl font-serif text-plum mb-1 font-bold">Merlin</h1>
        <p className="text-gold font-bold tracking-[0.3em] text-[10px] uppercase">Bespoke Beauty Care</p>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 bg-white p-8 rounded-[2.5rem] shadow-xl border border-blush/10">
        <div className="flex bg-ivory p-1.5 rounded-2xl mb-2">
          <button 
            type="button"
            onClick={() => setRole(UserRole.CLIENT)}
            className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${role === UserRole.CLIENT ? 'bg-blush text-white shadow-sm' : 'text-plum/40'}`}
          >Client</button>
          <button 
            type="button"
            onClick={() => setRole(UserRole.STAFF)}
            className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${role === UserRole.STAFF ? 'bg-blush text-white shadow-sm' : 'text-plum/40'}`}
          >Staff</button>
        </div>

        {isRegistering && (
          <input 
            type="text" 
            placeholder="Name" 
            required 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-ivory border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-blush outline-none text-plum" 
          />
        )}
        <input 
          type="email" 
          placeholder="Email" 
          required 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-ivory border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-blush outline-none text-plum" 
        />
        <input 
          type="password" 
          placeholder="Password" 
          required 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-ivory border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-blush outline-none text-plum" 
        />

        <button 
          type="submit"
          className="w-full bg-plum text-blush py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:opacity-90 transition active:scale-[0.98] mt-4"
        >
          {isRegistering ? 'Register' : 'Log In'}
        </button>
        
        <button 
          type="button"
          onClick={() => setIsRegistering(!isRegistering)}
          className="w-full text-[10px] uppercase font-bold text-plum/30 tracking-widest hover:text-plum transition pt-2"
        >
          {isRegistering ? 'Have an account? Sign in' : "New client? Join us"}
        </button>
      </form>
    </div>
  );
};

export default Login;
