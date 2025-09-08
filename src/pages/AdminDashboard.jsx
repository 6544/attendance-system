import React, { useEffect, useState } from 'react'
import Nav from '../components/Nav'
import { readSheet } from '../api'

export default function AdminDashboard({ onLogout }){
  const [attendance, setAttendance] = useState([])
  const [employees, setEmployees] = useState([])
  const [absences, setAbsences] = useState([])
  const [q, setQ] = useState('')

  useEffect(()=>{
    (async ()=>{
      try{
        const [att, emps, abs] = await Promise.all([readSheet('Attendance'), readSheet('Employees'), readSheet('Absences')]);
        setAttendance(att || []);
        setEmployees(emps || []);
        setAbsences(abs || []);
      }catch(e){ console.error(e); alert('تعذر جلب البيانات'); }
    })();
  },[])

  const filtered = attendance.filter(r=>{
    if(!q) return true;
    return (r[5] && r[5].includes(q)) || (r[4] && r[4].includes(q));
  })

  return (
    <div className="container">
      <div className="card">
        <Nav onLogout={onLogout} />
        <h3>لوحة التحكم - التقارير</h3>
        <div style={{marginTop:12}}>
          <input placeholder="بحث بالاسم أو رقم الجوال" value={q} onChange={e=>setQ(e.target.value)} />
        </div>
        <h4 style={{marginTop:16}}>تقرير الحضور ({attendance.length})</h4>
        <div style={{overflowX:'auto'}}>
          <table><thead><tr><th>#</th><th>التاريخ</th><th>الوقت</th><th>فترة</th><th>نوع</th><th>الجوال</th><th>الاسم</th><th>الموقع</th></tr></thead>
          <tbody>
            {filtered.map((r,i)=>(<tr key={i}><td>{i+1}</td><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td><td>{r[5]}</td><td>{r[6]}</td></tr>))}
          </tbody></table>
        </div>

        <h4 style={{marginTop:16}}>تقرير الغياب ({absences.length})</h4>
        <div style={{overflowX:'auto'}}>
          <table><thead><tr><th>#</th><th>التاريخ</th><th>الجوال</th><th>الاسم</th><th>ملاحظة</th></tr></thead>
          <tbody>{absences.map((a,i)=>(<tr key={i}><td>{i+1}</td><td>{a[0]}</td><td>{a[1]}</td><td>{a[2]}</td><td>{a[3]}</td></tr>))}</tbody>
          </table>
        </div>

        <h4 style={{marginTop:16}}>قائمة الموظفين ({employees.length})</h4>
        <div style={{overflowX:'auto'}}>
          <table><thead><tr><th>#</th><th>الجوال</th><th>كلمة المرور</th><th>الاسم</th></tr></thead>
          <tbody>{employees.map((e,i)=>(<tr key={i}><td>{i+1}</td><td>{e[0]}</td><td>{e[1]}</td><td>{e[2]}</td></tr>))}</tbody>
          </table>
        </div>
      </div>
    </div>
  )
}