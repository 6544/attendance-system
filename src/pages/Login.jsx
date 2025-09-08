import React, { useState } from 'react'
import { apiPost } from '../api'
export default function Login({ onLogin }){
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')

  const submit = async (e)=>{
    e.preventDefault();
    try{
      const r = await apiPost('login', { phone, password });
      if(r && r.success){ onLogin({ phone, name: r.name }); }
      else alert('بيانات غير صحيحة');
    }catch(err){ console.error(err); alert('خطأ في الاتصال'); }
  }

  return (
    <div style={{display:'flex',height:'100vh',justifyContent:'center',alignItems:'center',background:'#f3f4f6'}}>
      <form onSubmit={submit} style={{background:'#fff',padding:24,borderRadius:12,width:320}} className="card">
        <h3 style={{textAlign:'center'}}>تسجيل دخول موظف</h3>
        <div style={{marginTop:12}}>
          <label>رقم الجوال</label>
          <input value={phone} onChange={e=>setPhone(e.target.value)} required />
        </div>
        <div style={{marginTop:12}}>
          <label>كلمة المرور</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        <div style={{marginTop:16, textAlign:'center'}}>
          <button className="btn" type="submit">دخول</button>
        </div>
      </form>
    </div>
  )
}