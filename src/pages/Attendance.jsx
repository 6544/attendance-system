import React, { useState, useEffect } from 'react'
import Nav from '../components/Nav'
import { apiPost } from '../api'

export default function Attendance({ user, onLogout }){
  const [photo, setPhoto] = useState('')
  const [loc, setLoc] = useState('لم يتم التحديد')
  useEffect(()=>{
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition(p=>setLoc(p.coords.latitude + ',' + p.coords.longitude), err=>console.warn(err));
    }
  },[])

  const doMark = async (type, period)=>{
    try{
      const res = await apiPost('attendance', { phone: user.phone, name: user.name, period, type, location: loc, device: navigator.userAgent, photo });
      if(res.success) alert('تم التسجيل');
      else alert('فشل التسجيل');
    }catch(e){ console.error(e); alert('خطأ'); }
  }

  return (
    <div className="container">
      <div className="card">
        <Nav onLogout={onLogout} />
        <h3>مرحبًا {user.name}</h3>
        <p>الموقع: {loc}</p>
        <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
          <button className="btn" onClick={()=>doMark('دخول','صباحية')}>دخول صباحي</button>
          <button className="btn warn" onClick={()=>doMark('خروج','صباحية')}>خروج صباحي</button>
          <button className="btn" onClick={()=>doMark('دخول','مسائية')}>دخول مسائي</button>
          <button className="btn warn" onClick={()=>doMark('خروج','مسائية')}>خروج مسائي</button>
        </div>
      </div>
    </div>
  )
}