import React, { useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Login from './pages/Login'
import Attendance from './pages/Attendance'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'

export default function App(){
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const navigate = useNavigate()

  const handleLogout = ()=>{ setUser(null); setIsAdmin(false); navigate('/'); }

  return (
    <Routes>
      <Route path="/" element={<Login onLogin={(u)=>{ setUser(u); navigate('/attendance') }} />} />
      <Route path="/attendance" element={ user ? <Attendance user={user} onLogout={handleLogout} /> : <Login onLogin={(u)=>{ setUser(u); navigate('/attendance') }} /> } />
      <Route path="/admin" element={ isAdmin ? <AdminDashboard onLogout={handleLogout} /> : <AdminLogin onAdmin={(v)=>{ setIsAdmin(v); navigate('/admin') }} /> } />
    </Routes>
  )
}