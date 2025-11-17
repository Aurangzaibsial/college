import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Admin');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  function validate() {
    const nextErrors = {};
    if (!email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter a valid email';
    }
    if (!password) {
      nextErrors.password = 'Password is required';
    } else if (password.length < 6) {
      nextErrors.password = 'Minimum 6 characters';
    }
    return nextErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setIsSubmitting(true);
    try {
      // Demo auth: use selected role
      await new Promise(resolve => setTimeout(resolve, 500));
      const fakeToken = 'demo-token';
      login(fakeToken, { name: email.split('@')[0], email, role });
      // Redirect by role
      navigate('/dashboard', { replace: true });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>SchoolScape</h1>
          <p style={styles.subtitle}>Sign in to manage your school</p>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ ...styles.input, borderColor: errors.email ? '#ef4444' : '#e5e7eb' }}
              placeholder="you@example.com"
              autoComplete="email"
            />
            {errors.email ? <div style={styles.error}>{errors.email}</div> : null}
          </div>

          <div style={styles.field}>
            <label style={styles.label} htmlFor="password">Password</label>
            <div style={styles.passwordWrap}>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ ...styles.input, borderColor: errors.password ? '#ef4444' : '#e5e7eb', paddingRight: 88 }}
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(s => !s)}
                style={styles.toggle}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password ? <div style={styles.error}>{errors.password}</div> : null}
          </div>

          <div style={styles.field}>
            <label style={styles.label} htmlFor="role">Role</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ ...styles.input, borderColor: errors.role ? '#ef4444' : '#e5e7eb' }}
            >
              <option value="Admin">Admin</option>
              <option value="Teacher">Teacher</option>
              <option value="Student">Student</option>
              <option value="Parent">Parent</option>
            </select>
            {errors.role ? <div style={styles.error}>{errors.role}</div> : null}
          </div>

          <button type="submit" disabled={isSubmitting} style={{ ...styles.button, opacity: isSubmitting ? 0.8 : 1 }}>
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div style={styles.footer}>
          <a href="#" style={styles.link}>Forgot password?</a>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
    padding: 16
  },
  card: {
    width: '100%',
    maxWidth: 400,
    background: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    padding: 24,
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
  },
  header: {
    textAlign: 'center',
    marginBottom: 16
  },
  title: {
    margin: 0,
    fontSize: 24,
    color: '#111827',
    fontWeight: 700
  },
  subtitle: {
    margin: '8px 0 0',
    color: '#6b7280'
  },
  field: {
    marginTop: 16
  },
  label: {
    display: 'block',
    fontSize: 14,
    color: '#374151',
    marginBottom: 6
  },
  input: {
    width: '100%',
    height: 40,
    border: '1px solid #e5e7eb',
    borderRadius: 8,
    outline: 'none',
    padding: '0 12px',
    fontSize: 14
  },
  passwordWrap: {
    position: 'relative'
  },
  toggle: {
    position: 'absolute',
    right: 6,
    top: 6,
    height: 28,
    padding: '0 10px',
    borderRadius: 6,
    border: '1px solid #e5e7eb',
    background: '#f9fafb',
    cursor: 'pointer',
    fontSize: 12
  },
  error: {
    marginTop: 6,
    color: '#b91c1c',
    fontSize: 12
  },
  button: {
    marginTop: 20,
    width: '100%',
    height: 44,
    borderRadius: 8,
    background: '#4f46e5',
    color: '#ffffff',
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer'
  },
  footer: {
    marginTop: 16,
    textAlign: 'center'
  },
  link: {
    color: '#4f46e5',
    textDecoration: 'none',
    fontSize: 14
  }
};

export default Login;


