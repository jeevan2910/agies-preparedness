import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Activity, AlertTriangle, BarChart3, ChevronLeft, ClipboardList, LogOut, Menu, ShieldCheck, Truck, Waves } from 'lucide-react';
import { useAuth } from '../auth/AuthContext.jsx';
export default function Shell({ children }) {
  const { user, logout } = useAuth(); const [open, setOpen] = useState(false); const navigate = useNavigate();
  const official = user.role === 'OFFICIAL';
  const links = [
    ...(official ? [{ to: '/dashboard', label: 'Overview', icon: BarChart3 }, { to: '/incidents', label: 'Incidents', icon: AlertTriangle }, { to: '/resources', label: 'Resources', icon: Truck }] : []),
    { to: '/responses', label: official ? 'Response tracking' : 'My assignments', icon: ClipboardList }
  ];
  return <div className="app-shell">
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><ShieldCheck size={23}/></div><div><strong>AEGIS</strong><small>Emergency Operations</small></div><button className="mobile-close" onClick={() => setOpen(false)} aria-label="Close navigation"><ChevronLeft/></button></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{links.map(({to,label,icon:Icon})=><NavLink key={to} to={to} onClick={()=>setOpen(false)} className={({isActive})=>`nav-link ${isActive?'active':''}`}><Icon size={18}/><span>{label}</span></NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="live-pill"><span/> Operations system online</div><div className="profile"><div className="avatar">{user.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div><div className="profile-copy"><strong>{user.name}</strong><small>{official?'Emergency Official':'Field Responder'}</small></div><button className="icon-button" title="Log out" onClick={()=>{logout();navigate('/login');}}><LogOut size={17}/></button></div></div>
    </aside>
    {open && <button className="mobile-scrim" onClick={()=>setOpen(false)} aria-label="Close menu"/>}
    <main className="main-area"><header className="topbar"><button className="mobile-menu icon-button" onClick={()=>setOpen(true)} aria-label="Open navigation"><Menu/></button><div className="breadcrumb">Aegis <span>/</span> <b>{links.find(l=>location.pathname===l.to)?.label || 'Operations'}</b></div><div className="topbar-right"><span className="secure-label"><ShieldCheck size={15}/> {official?'Official access':'Responder access'}</span><span className="demo-tag">DEMO MODE</span></div></header><div className="page-content">{children}</div></main>
  </div>;
}