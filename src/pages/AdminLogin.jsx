import React, { useState } from 'react'
export default function AdminLogin({ onAdmin }){
  const [password, setPassword] = useState('')
  const submit = (e)=>{ e.preventDefault(); if(password==='2530948'){ onAdmin(true); } else alert('كلمة مرور المدير غير صحيحة'); }
  return (
    <div style={{display:'flex',height:'100vh',justifyContent:'center',alignItems:'center',background:'#f3f4f6'}}>
      <form onSubmit={submit} style={{background:'#fff',padding:24,borderRadius:12,width:320}} className="card">
        <h3 style={{textAlign:'center'}}>دخول المدير</h3>
        <div style={{marginTop:12}}>
          <label>كلمة مرور المدير</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        <div style={{marginTop:16, textAlign:'center'}}>
          <button className="btn" type="submit">دخول كمدير</button>
        </div>
      </form>
    </div>
  )
}