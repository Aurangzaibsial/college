import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FaBell, FaUserCircle } from 'react-icons/fa';

function Navbar() {
  const { user, logout } = useAuth();
  return (
    <div style={styles.nav}>
      <div style={styles.left}>
        <input placeholder="Search..." style={styles.search} />
      </div>
      <div style={styles.right}>
        <FaBell size={18} color="#374151" />
        <div style={styles.user}>
          <FaUserCircle size={22} color="#374151" />
          <span style={styles.username}>{user?.name || 'User'}</span>
        </div>
        <button onClick={logout} style={styles.logout}>Logout</button>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    height: 56,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid #e5e7eb',
    padding: '0 16px',
    // background: '#ffffff',
    position: 'sticky',
    top: 0,
    zIndex: 10
  },
  left: { display: 'flex', alignItems: 'center', gap: 12 },
  right: { display: 'flex', alignItems: 'center', gap: 14 },
  search: {
    width: 260,
    height: 36,
    border: '1px solid #e5e7eb',
    borderRadius: 8,
    padding: '0 12px'
  },
  user: { display: 'flex', alignItems: 'center', gap: 6 },
  username: { color: '#111827', fontWeight: 600 },
  logout: {
    height: 32,
    padding: '0 10px',
    borderRadius: 6,
    border: '1px solid #e5e7eb',
    // background: '#f9fafb',
    cursor: 'pointer'
  }
};

export default Navbar;



