import React from 'react';

function Settings() {
  return (
    <div style={{ padding: 16 }}>
      <h1 style={{ margin: 0, fontSize: 22 }}>Settings</h1>
      <div style={{ marginTop: 12, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 12 }}>
        <div style={{ display: 'grid', gap: 12 }}>
          <label>
            <div style={{ fontSize: 14, color: '#374151', marginBottom: 6 }}>Display Name</div>
            <input style={{ width: 280, height: 36, border: '1px solid #e5e7eb', borderRadius: 8, padding: '0 10px' }} />
          </label>
          <label>
            <div style={{ fontSize: 14, color: '#374151', marginBottom: 6 }}>Change Password</div>
            <input type="password" style={{ width: 280, height: 36, border: '1px solid #e5e7eb', borderRadius: 8, padding: '0 10px' }} />
          </label>
          <div>
            <button style={{ background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 12px', cursor: 'pointer' }}>Save</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;



