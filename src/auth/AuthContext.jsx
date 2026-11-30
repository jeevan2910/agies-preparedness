import React, { createContext, useContext, useEffect, useState } from 'react';
import { readStore, writeStore } from '../data/demo.js';
const Auth = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('aegis-user')); } catch { return null; }
  });
  useEffect(() => { user ? sessionStorage.setItem('aegis-user', JSON.stringify(user)) : sessionStorage.removeItem('aegis-user'); }, [user]);
  const login = (email, password) => {
    const found = readStore().users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return { error: 'Email or password is incorrect.' };
    const safe = { id: found.id, name: found.name, email: found.email, role: found.role, team: found.team };
    setUser(safe); return { user: safe };
  };
  const register = ({ name, email, password, role }) => {
    const data = readStore();
    if (data.users.some(u => u.email.toLowerCase() === email.toLowerCase())) return { error: 'An account with this email already exists.' };
    const created = { id: `u-${Date.now()}`, name, email, password, role, team: role === 'RESPONDER' ? 'New Response Team' : 'Operations Command' };
    data.users.push(created); writeStore(data);
    const safe = { id: created.id, name, email, role, team: created.team }; setUser(safe); return { user: safe };
  };
  return <Auth.Provider value={{ user, login, register, logout: () => setUser(null) }}>{children}</Auth.Provider>;
}
export const useAuth = () => useContext(Auth);