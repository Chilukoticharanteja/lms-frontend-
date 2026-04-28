
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('STUDENT');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    const rawName = email.split('@')[0];
    const name = rawName.charAt(0).toUpperCase() + rawName.slice(1).replace(/[._]/g, ' ');

    try {
      const response = await api.post('/users/login', {
        name,
        email,
        password,
        role
      });

      const user = response.data;
      login(user.id, user.role, user.name);
      navigate(`/${user.role.toLowerCase()}`);
    } catch (error) {
      console.error('Login failed', error);
      alert('Login failed. Please check your credentials and try again.');
    }
  };

  return (
    <div className="login-container animate-fade-in">
      <div className="login-card glass-panel animate-slide-up">
        
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 className="heading-gradient" style={{ fontSize: '2.75rem', marginBottom: '0.75rem' }}>
            LMS Portal
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Welcome back! Please enter your details.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Email */}
          <div className="login-input-group">
            <label style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Email Address</label>
            <div className="login-input-wrapper">
              <input 
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="name@company.com"
              />
              <Mail size={18} className="login-input-icon" />
            </div>
          </div>

          {/* Password */}
          <div className="login-input-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Password</label>
              <button type="button" onClick={() => alert("Password reset link has been sent to your inbox.")} style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>Forgot password?</button>
            </div>
            <div className="login-input-wrapper">
              <input 
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              <Lock size={18} className="login-input-icon" />
            </div>
          </div>

          {/* Role */}
          <div className="login-input-group">
            <label style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Sign In As</label>
            <div className="login-input-wrapper">
              <select value={role} onChange={e => setRole(e.target.value)}>
                <option value="STUDENT">Student Account</option>
                <option value="INSTRUCTOR">Instructor Portal</option>
                <option value="CONTENT_CREATOR">Course Creator</option>
                <option value="ADMIN">System Administrator</option>
              </select>
              <User size={18} className="login-input-icon" />
            </div>
          </div>

          {/* Remember Me - Specific Request: Black Text */}
          <div className="checkbox-container">
            <input 
              type="checkbox" 
              id="rememberMe" 
              checked={rememberMe} 
              onChange={e => setRememberMe(e.target.checked)}
              style={{ cursor: 'pointer', width: '16px', height: '16px' }}
            />
            <label htmlFor="rememberMe" className="checkbox-label-black">
              Remember me on this device
            </label>
          </div>

          {/* Button */}
          <button type="submit" className="login-button">
            Sign In to Dashboard
          </button>

        </form>

        <div className="login-footer">
          Don't have an account? <button type="button" onClick={() => alert("To create a new account, please contact your System Administrator for enrollment materials.")} style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600, padding: 0 }}>Create one now</button>
        </div>
      </div>
    </div>
  );
}
