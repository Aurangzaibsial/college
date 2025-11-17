import React, { useMemo, useState } from 'react';

function Students() {
  const [query, setQuery] = useState('');
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Johnson', roll: 'S101', class: '10', section: 'A', contact: '555-123' },
    { id: 2, name: 'Bob Smith', roll: 'S102', class: '9', section: 'B', contact: '555-234' }
  ]);
  const filtered = useMemo(() => students.filter(s => s.name.toLowerCase().includes(query.toLowerCase())), [query, students]);
  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Students</h1>
        <button style={styles.primary}>Add Student</button>
      </div>
      <div style={{ marginTop: 12 }}>
        <input placeholder="Search by name" value={query} onChange={(e)=>setQuery(e.target.value)} style={styles.input} />
      </div>
      <div style={{ marginTop: 12, overflowX: 'auto' }}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Name</th><th>Roll No</th><th>Class</th><th>Section</th><th>Contact</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.roll}</td>
                <td>{s.class}</td>
                <td>{s.section}</td>
                <td>{s.contact}</td>
                <td>
                  <button style={styles.ghost}>View</button>
                  <button style={styles.ghost}>Edit</button>
                  <button style={styles.danger}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  primary: { background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 12px', cursor: 'pointer' },
  ghost: { background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 6, padding: '6px 10px', marginRight: 6, cursor: 'pointer' },
  danger: { background: '#ef4444', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 10px', cursor: 'pointer' },
  input: { width: 260, height: 36, border: '1px solid #e5e7eb', borderRadius: 8, padding: '0 12px' },
  table: { width: '100%', borderCollapse: 'collapse' }
};

export default Students;



