import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
export default function Nav({ onLogout }){
  const navigate = useNavigate();
  return (
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
      <div><strong>نظام الحضور</strong></div>
      <div>
        <Link to="/attendance">الحضور</Link>
        <Link to="/admin" style={{marginLeft:12}}>لوحة التحكم</Link>
        <a style={{marginLeft:12, cursor:'pointer'}} onClick={()=>{ onLogout && onLogout(); navigate('/'); }}>خروج</a>
      </div>
    </div>
  )
}