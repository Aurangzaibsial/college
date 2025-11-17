import React from 'react';

function Announcements() {
  const items = [
    { id: 1, title: 'Parent-Teacher Meeting', date: '2025-11-15', pinned: true },
    { id: 2, title: 'Sports Day Registration', date: '2025-11-20', pinned: false }
  ];
  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Announcements</h1>
        <button style={styles.primary}>New Announcement</button>
      </div>
      <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
        {items.map(a => (
          <div key={a.id} style={styles.item}>
            <div>
              <div style={{ fontWeight: 700 }}>{a.title}</div>
              <div style={{ color: '#6b7280', fontSize: 13 }}>{a.date}</div>
            </div>
            {a.pinned ? <span style={styles.pill}>Pinned</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  primary: { background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 12px', cursor: 'pointer' },
  item: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 12 },
  pill: { background: '#fde68a', color: '#92400e', padding: '2px 8px', borderRadius: 999, fontSize: 12, fontWeight: 700 }
};

export default Announcements;



