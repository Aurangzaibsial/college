import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUsers, FaCog, FaTrash, FaEdit, FaUserShield, FaUserGraduate, FaChalkboardTeacher, FaUserFriends } from 'react-icons/fa';

function AdminPanel() {
  const { role } = useAuth();
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([
    { id: 1, name: 'John Admin', email: 'admin@school.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Sarah Teacher', email: 'teacher@school.com', role: 'Teacher', status: 'Active' },
    { id: 3, name: 'Mike Student', email: 'student@school.com', role: 'Student', status: 'Active' },
    { id: 4, name: 'Lisa Parent', email: 'parent@school.com', role: 'Parent', status: 'Active' }
  ]);
  const [showAddUser, setShowAddUser] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'Student', password: '' });

  if (role !== 'Admin') {
    return (
      <div style={{ padding: 16, textAlign: 'center' }}>
        <h2>Access Denied</h2>
        <p>Only administrators can access this panel.</p>
      </div>
    );
  }

  const handleAddUser = () => {
    if (!formData.name || !formData.email || !formData.password) {
      alert('Please fill all fields');
      return;
    }
    const newUser = {
      id: users.length + 1,
      ...formData,
      status: 'Active'
    };
    setUsers([...users, newUser]);
    setFormData({ name: '', email: '', role: 'Student', password: '' });
    setShowAddUser(false);
    alert('User added successfully!');
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email, role: user.role, password: '' });
    setShowAddUser(true);
  };

  const handleUpdateUser = () => {
    setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...formData } : u));
    setFormData({ name: '', email: '', role: 'Student', password: '' });
    setEditingUser(null);
    setShowAddUser(false);
    alert('User updated successfully!');
  };

  const handleDeleteUser = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
      alert('User deleted successfully!');
    }
  };

  const getRoleIcon = (userRole) => {
    switch (userRole) {
      case 'Admin': return <FaUserShield style={{ color: '#ef4444' }} />;
      case 'Teacher': return <FaChalkboardTeacher style={{ color: '#3b82f6' }} />;
      case 'Student': return <FaUserGraduate style={{ color: '#10b981' }} />;
      case 'Parent': return <FaUserFriends style={{ color: '#f59e0b' }} />;
      default: return <FaUsers />;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Admin Panel</h1>
        <p style={styles.subtitle}>Manage users, roles, and system settings</p>
      </div>

      <div style={styles.tabs}>
        <button
          style={{ ...styles.tab, ...(activeTab === 'users' ? styles.tabActive : {}) }}
          onClick={() => setActiveTab('users')}
        >
          <FaUsers style={{ marginRight: 8 }} />
          User Management
        </button>
        <button
          style={{ ...styles.tab, ...(activeTab === 'settings' ? styles.tabActive : {}) }}
          onClick={() => setActiveTab('settings')}
        >
          <FaCog style={{ marginRight: 8 }} />
          System Settings
        </button>
      </div>

      {activeTab === 'users' && (
        <div style={styles.content}>
          <div style={styles.actionBar}>
            <h2 style={{ margin: 0 }}>All Users ({users.length})</h2>
            <button style={styles.addButton} onClick={() => { setShowAddUser(true); setEditingUser(null); setFormData({ name: '', email: '', role: 'Student', password: '' }); }}>
              + Add New User
            </button>
          </div>

          {showAddUser && (
            <div style={styles.modal}>
              <div style={styles.modalContent}>
                <h3>{editingUser ? 'Edit User' : 'Add New User'}</h3>
                <div style={styles.form}>
                  <div style={styles.formGroup}>
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter full name"
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label>Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter email"
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label>Role</label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      style={styles.input}
                    >
                      <option value="Admin">Admin</option>
                      <option value="Teacher">Teacher</option>
                      <option value="Student">Student</option>
                      <option value="Parent">Parent</option>
                    </select>
                  </div>
                  <div style={styles.formGroup}>
                    <label>{editingUser ? 'New Password (leave blank to keep current)' : 'Password'}</label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="Enter password"
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.formActions}>
                    <button style={styles.saveButton} onClick={editingUser ? handleUpdateUser : handleAddUser}>
                      {editingUser ? 'Update User' : 'Add User'}
                    </button>
                    <button style={styles.cancelButton} onClick={() => { setShowAddUser(false); setEditingUser(null); }}>
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        {getRoleIcon(user.role)}
                        <span style={{ fontWeight: 500 }}>{user.name}</span>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: 12,
                        fontSize: 12,
                        fontWeight: 600,
                        background: user.role === 'Admin' ? '#fee2e2' : user.role === 'Teacher' ? '#dbeafe' : user.role === 'Student' ? '#d1fae5' : '#fef3c7',
                        color: user.role === 'Admin' ? '#991b1b' : user.role === 'Teacher' ? '#1e40af' : user.role === 'Student' ? '#065f46' : '#92400e'
                      }}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: 12,
                        fontSize: 12,
                        fontWeight: 600,
                        background: '#d1fae5',
                        color: '#065f46'
                      }}>
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          style={styles.editButton}
                          onClick={() => handleEditUser(user)}
                          title="Edit User"
                        >
                          <FaEdit />
                        </button>
                        <button
                          style={styles.deleteButton}
                          onClick={() => handleDeleteUser(user.id)}
                          title="Delete User"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div style={styles.content}>
          <h2>System Settings</h2>
          <div style={styles.settingsGrid}>
            <div style={styles.settingCard}>
              <h3>School Information</h3>
              <p>Manage school name, address, and contact details</p>
              <button style={styles.primaryButton}>Configure</button>
            </div>
            <div style={styles.settingCard}>
              <h3>Academic Settings</h3>
              <p>Set academic year, terms, and grading system</p>
              <button style={styles.primaryButton}>Configure</button>
            </div>
            <div style={styles.settingCard}>
              <h3>Backup & Restore</h3>
              <p>Backup database and restore from backup</p>
              <button style={styles.primaryButton}>Backup Now</button>
            </div>
            <div style={styles.settingCard}>
              <h3>System Logs</h3>
              <p>View system activity and audit logs</p>
              <button style={styles.primaryButton}>View Logs</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: 24,
    background: '#f9fafb',
    minHeight: 'calc(100vh - 60px)'
  },
  header: {
    marginBottom: 24
  },
  title: {
    margin: 0,
    fontSize: 28,
    fontWeight: 700,
    color: '#111827'
  },
  subtitle: {
    margin: '8px 0 0',
    color: '#6b7280',
    fontSize: 14
  },
  tabs: {
    display: 'flex',
    gap: 8,
    borderBottom: '2px solid #e5e7eb',
    marginBottom: 24
  },
  tab: {
    padding: '12px 24px',
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
    color: '#6b7280',
    display: 'flex',
    alignItems: 'center',
    marginBottom: -2
  },
  tabActive: {
    color: '#4f46e5',
    borderBottomColor: '#4f46e5'
  },
  content: {
    background: '#fff',
    borderRadius: 12,
    padding: 24,
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  actionBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  addButton: {
    background: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: '10px 20px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 14
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modalContent: {
    background: '#fff',
    borderRadius: 12,
    padding: 24,
    width: '90%',
    maxWidth: 500,
    maxHeight: '90vh',
    overflow: 'auto'
  },
  form: {
    marginTop: 16
  },
  formGroup: {
    marginBottom: 16
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #e5e7eb',
    borderRadius: 8,
    fontSize: 14,
    marginTop: 6
  },
  formActions: {
    display: 'flex',
    gap: 12,
    marginTop: 20
  },
  saveButton: {
    flex: 1,
    background: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: '12px',
    cursor: 'pointer',
    fontWeight: 600
  },
  cancelButton: {
    flex: 1,
    background: '#f3f4f6',
    color: '#374151',
    border: '1px solid #e5e7eb',
    borderRadius: 8,
    padding: '12px',
    cursor: 'pointer',
    fontWeight: 600
  },
  tableContainer: {
    marginTop: 20,
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  editButton: {
    background: '#f3f4f6',
    border: '1px solid #e5e7eb',
    borderRadius: 6,
    padding: '6px 10px',
    cursor: 'pointer',
    color: '#4f46e5'
  },
  deleteButton: {
    background: '#fee2e2',
    border: '1px solid #fecaca',
    borderRadius: 6,
    padding: '6px 10px',
    cursor: 'pointer',
    color: '#dc2626'
  },
  settingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: 16,
    marginTop: 20
  },
  settingCard: {
    padding: 20,
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    background: '#f9fafb'
  },
  primaryButton: {
    background: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: '8px 16px',
    cursor: 'pointer',
    marginTop: 12,
    fontWeight: 600
  }
};

export default AdminPanel;


