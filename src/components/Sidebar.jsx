import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaUserGraduate, FaChalkboardTeacher, FaClipboardList, FaBook, FaBullhorn, FaCog, FaUserShield } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

function Sidebar() {
  const { role } = useAuth();
  const allLinks = [
    { to: '/dashboard', icon: <FaHome />, label: 'Dashboard', roles: ['Admin', 'Teacher', 'Student', 'Parent'] },
    { to: '/students', icon: <FaUserGraduate />, label: 'Students', roles: ['Admin', 'Teacher'] },
    { to: '/teachers', icon: <FaChalkboardTeacher />, label: 'Teachers', roles: ['Admin'] },
    { to: '/classes', icon: <FaBook />, label: 'Classes', roles: ['Admin', 'Teacher'] },
    { to: '/attendance', icon: <FaClipboardList />, label: 'Attendance', roles: ['Admin', 'Teacher'] },
    { to: '/exams', icon: <FaBook />, label: 'Exams', roles: ['Admin', 'Teacher', 'Student'] },
    { to: '/announcements', icon: <FaBullhorn />, label: 'Announcements', roles: ['Admin', 'Teacher', 'Student', 'Parent'] },
    { to: '/admin', icon: <FaUserShield />, label: 'Admin Panel', roles: ['Admin'] },
    { to: '/settings', icon: <FaCog />, label: 'Settings', roles: ['Admin', 'Teacher', 'Student', 'Parent'] }
  ];
  const links = allLinks.filter(link => link.roles.includes(role));
  return (
    <div style={styles.sidebar}>
      <div style={styles.brand}>SchoolScape</div>
      <nav style={styles.nav}>
        {links.map(item => (
          <NavLink key={item.to} to={item.to} style={styles.link}>
            <span style={styles.icon}>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

const styles = {
  sidebar: {
    width: 180,
    background: '#0f172a',
    color: '#e2e8f0',
    height: '100vh',
    position: 'sticky',
    top: 0,
    left: 0,
    padding: 6
  },
  brand: {
    fontWeight: 800,
    fontSize: 18,
    padding: '8px 8px 12px'
  },
  nav: { display: 'flex', flexDirection: 'column', gap: 4, marginTop: 8 },
  link: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 8px',
    color: '#e2e8f0',
    textDecoration: 'none',
    borderRadius: 8
  },
  icon: { display: 'inline-flex', width: 18 }
};

export default Sidebar;


