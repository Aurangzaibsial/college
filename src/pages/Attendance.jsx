import React, { useState } from 'react';

function Attendance() {
  const [selectedClass, setSelectedClass] = useState('10-A');
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Johnson', present: true },
    { id: 2, name: 'Bob Smith', present: false },
    { id: 3, name: 'Cathy Brown', present: true }
  ]);
  function toggle(id) {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, present: !s.present } : s));
  }
  function submit() {
    alert('Attendance submitted (demo).');
  }
  return (
    <div style={{ padding: 16 }}>
      <h1 style={{ margin: 0, fontSize: 22 }}>Attendance</h1>
      <div style={{ marginTop: 12, display: 'flex', gap: 12 }}>
        <select value={selectedClass} onChange={(e)=>setSelectedClass(e.target.value)} style={styles.select}>
          <option value="10-A">Class 10-A</option>
          <option value="10-B">Class 10-B</option>
          <option value="9-A">Class 9-A</option>
        </select>
        <button style={styles.primary} onClick={submit}>Submit</button>
      </div>
      <div style={{ marginTop: 12, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12 }}>
        {students.map(s => (
          <label key={s.id} style={styles.row}>
            <input type="checkbox" checked={s.present} onChange={()=>toggle(s.id)} />
            <span>{s.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

const styles = {
  select: { height: 36, border: '1px solid #e5e7eb', borderRadius: 8, padding: '0 8px' },
  primary: { background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 12px', cursor: 'pointer' },
  row: { display: 'flex', alignItems: 'center', gap: 8, padding: 12, borderBottom: '1px solid #f3f4f6' }
};

export default Attendance;



