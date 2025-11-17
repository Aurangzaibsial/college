import React from 'react';

function Teachers() {
  const teachers = [
    { id: 1, name: 'Mr. Adams', subject: 'Mathematics' },
    { id: 2, name: 'Ms. Clark', subject: 'Science' }
  ];
  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Teachers</h1>
        <button style={styles.primary}>Add Teacher</button>
      </div>
      <div style={{ marginTop: 12, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 12 }}>
        {teachers.map(t => (
          <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f3f4f6' }}>
            <div>
              <div style={{ fontWeight: 600 }}>{t.name}</div>
              <div style={{ color: '#6b7280', fontSize: 14 }}>{t.subject}</div>
            </div>
            <div>
              <button style={styles.ghost}>Assign</button>
              <button style={styles.ghost}>Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  primary: { background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 12px', cursor: 'pointer' },
  ghost: { background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 6, padding: '6px 10px', marginRight: 6, cursor: 'pointer' }
};

export default Teachers;



