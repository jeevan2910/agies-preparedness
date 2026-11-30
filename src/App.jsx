import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Incidents from './pages/Incidents.jsx';
import Resources from './pages/Resources.jsx';
import Responses from './pages/Responses.jsx';
import AccessDenied from './pages/AccessDenied.jsx';
import Shell from './components/Shell.jsx';

function Protected({ roles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <AccessDenied />;
  return <Shell>{children}</Shell>;
}
function Home() {
  const { user } = useAuth();
  return <Navigate to={user ? (user.role === 'OFFICIAL' ? '/dashboard' : '/responses') : '/login'} replace />;
}
export default function App() {
  return <AuthProvider><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
    <Route path="/incidents" element={<Protected roles={['OFFICIAL']}><Incidents /></Protected>} />
    <Route path="/resources" element={<Protected roles={['OFFICIAL']}><Resources /></Protected>} />
    <Route path="/responses" element={<Protected><Responses /></Protected>} />
    <Route path="*" element={<Home />} />
  </Routes></AuthProvider>;
}