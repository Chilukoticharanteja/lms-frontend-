import React, { useState } from 'react';
import { useLMS } from '../context/LMSContext';
import { useLocation } from 'react-router-dom';
import { 
  Users, Activity, ShieldCheck, Settings, 
  Trash2, UserPlus, Search, Filter, MoreVertical,
  BookOpen, CheckSquare, Globe, BellRing, BarChart3,
  AlertTriangle, Eye, Home, Database, Lock, Clock,
  TrendingUp, AlertCircle, Download
} from 'lucide-react';

export default function AdminDashboard() {
  const { users, courses, deleteUser, deleteCourse, updateUserRole, provisionUser, approveCourse } = useLMS();
  const location = useLocation();
  const path = location.pathname;

  const [activeTab, setActiveTab] = useState('overview');
  const [isProvisioning, setIsProvisioning] = useState(false);
  const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
  const [provisionForm, setProvisionForm] = useState({ name: '', email: '', role: 'STUDENT' });
  const [searchQuery, setSearchQuery] = useState('');

  const pendingCourses = courses.filter(c => c.status === 'PENDING_REVIEW');
  const usersByRole = {
    STUDENT: users.filter(u => u.role === 'STUDENT').length,
    INSTRUCTOR: users.filter(u => u.role === 'INSTRUCTOR').length,
    CONTENT_CREATOR: users.filter(u => u.role === 'CONTENT_CREATOR').length,
    ADMIN: users.filter(u => u.role === 'ADMIN').length,
  };

  const handleProvision = async () => {
    if(!provisionForm.name || !provisionForm.email) {
      alert("Please fill all fields");
      return;
    }
    await provisionUser(provisionForm.name, provisionForm.email, provisionForm.role);
    setProvisionForm({ name: '', email: '', role: 'STUDENT' });
    setIsProvisioning(false);
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* ==================== HEADER ==================== */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="heading-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
            System Administrator
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Platform oversight, user management, and security controls
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => alert("Public portal opening...")} className="action-button action-button-ghost" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <Globe size={18} /> Public View
          </button>
          <button onClick={() => setIsProvisioning(true)} className="action-button action-button-primary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <UserPlus size={18} /> New User
          </button>
        </div>
      </header>

      {/* ==================== STATISTICS OVERVIEW ==================== */}
      <div className="dashboard-grid">
        <div className="stat-card glass-panel">
          <Users className="stat-card-icon" size={40} style={{ color: 'var(--primary)' }} />
          <span className="stat-card-label">Total Users</span>
          <span className="stat-card-value">{users.length}</span>
        </div>
        <div className="stat-card glass-panel">
          <BookOpen className="stat-card-icon" size={40} style={{ color: '#10b981' }} />
          <span className="stat-card-label">Active Courses</span>
          <span className="stat-card-value">{courses.length}</span>
        </div>
        <div className="stat-card glass-panel">
          <AlertCircle className="stat-card-icon" size={40} style={{ color: '#f59e0b' }} />
          <span className="stat-card-label">Pending Approvals</span>
          <span className="stat-card-value">{pendingCourses.length}</span>
        </div>
        <div className="stat-card glass-panel">
          <ShieldCheck className="stat-card-icon" size={40} style={{ color: '#8b5cf6' }} />
          <span className="stat-card-label">System Status</span>
          <span className="stat-card-value" style={{ color: '#10b981' }}>✓ Online</span>
        </div>
        <div className="stat-card glass-panel">
          <Activity className="stat-card-icon" size={40} style={{ color: '#06b6d4' }} />
          <span className="stat-card-label">Active Sessions</span>
          <span className="stat-card-value">24</span>
        </div>
        <div className="stat-card glass-panel">
          <TrendingUp className="stat-card-icon" size={40} style={{ color: '#ec4899' }} />
          <span className="stat-card-label">Platform Health</span>
          <span className="stat-card-value">99.8%</span>
        </div>
      </div>

      {/* ==================== TABS NAVIGATION ==================== */}
      <div className="glass-panel" style={{ padding: '0', borderRadius: 'var(--radius-lg)' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', gap: '0rem', overflowX: 'auto' }}>
          {[
            { id: 'overview', label: 'Overview', icon: Home },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'content', label: 'Content', icon: BookOpen },
            { id: 'settings', label: 'Settings', icon: Settings },
            { id: 'security', label: 'Security', icon: Lock }
          ].map(tab => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '1.25rem 2rem',
                  background: activeTab === tab.id ? 'var(--primary)' : 'transparent',
                  color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 600,
                  display: 'flex',
                  gap: '0.5rem',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  flex: 'auto',
                  justifyContent: 'center',
                  whiteSpace: 'nowrap'
                }}
              >
                <TabIcon size={18} /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* ==================== TAB CONTENT ==================== */}
        <div style={{ padding: '2rem' }}>
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {/* User Distribution */}
                <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Users size={20} style={{ color: 'var(--primary)' }} /> User Distribution
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[
                      { label: 'Students', count: usersByRole.STUDENT, color: '#06b6d4' },
                      { label: 'Instructors', count: usersByRole.INSTRUCTOR, color: '#10b981' },
                      { label: 'Creators', count: usersByRole.CONTENT_CREATOR, color: '#8b5cf6' },
                      { label: 'Admins', count: usersByRole.ADMIN, color: '#f59e0b' }
                    ].map((item, idx) => (
                      <div key={idx}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                          <span>{item.label}</span>
                          <span style={{ fontWeight: 600 }}>{item.count}</span>
                        </div>
                        <div style={{ height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${(item.count / users.length) * 100}%`, background: item.color, borderRadius: '4px' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System Health */}
                <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <BarChart3 size={20} style={{ color: '#10b981' }} /> System Health
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.95rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <span>Server Status</span>
                      <span style={{ fontWeight: 600, color: '#10b981' }}>✓ Operational</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <span>Database Connection</span>
                      <span style={{ fontWeight: 600, color: '#10b981' }}>✓ Connected</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <span>API Response Time</span>
                      <span style={{ fontWeight: 600, color: '#10b981' }}>42ms</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Last Backup</span>
                      <span style={{ fontWeight: 600, color: '#f59e0b' }}>2 hours ago</span>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Activity size={20} style={{ color: '#f59e0b' }} /> Recent Activity
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <div style={{ width: '4px', background: 'var(--primary)', borderRadius: '2px' }}></div>
                      <div style={{ fontSize: '0.9rem', flex: 1 }}>
                        <p style={{ margin: 0, fontWeight: 600 }}>New user registered</p>
                        <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>1 hour ago</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <div style={{ width: '4px', background: '#10b981', borderRadius: '2px' }}></div>
                      <div style={{ fontSize: '0.9rem', flex: 1 }}>
                        <p style={{ margin: 0, fontWeight: 600 }}>Course approved</p>
                        <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>3 hours ago</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <div style={{ width: '4px', background: '#f59e0b', borderRadius: '2px' }}></div>
                      <div style={{ fontSize: '0.9rem', flex: 1 }}>
                        <p style={{ margin: 0, fontWeight: 600 }}>Security audit completed</p>
                        <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>1 day ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* USERS TAB */}
          {activeTab === 'users' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 600 }}>User Management ({filteredUsers.length})</h3>
                <button onClick={() => setIsProvisioning(true)} className="action-button action-button-primary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <UserPlus size={18} /> Add User
                </button>
              </div>

              {isProvisioning && (
                <div className="glass-panel animate-fade-in" style={{ padding: '2rem', background: 'var(--surface-color-medium)', border: '2px solid var(--primary)', borderRadius: 'var(--radius-lg)' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <UserPlus size={20} style={{ color: 'var(--primary)' }} /> Provision New User
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <input 
                      type="text" 
                      value={provisionForm.name}
                      onChange={e => setProvisionForm({...provisionForm, name: e.target.value})}
                      placeholder="Full Name"
                      className="login-input" 
                      style={{ width: '100%' }}
                    />
                    <input 
                      type="email" 
                      value={provisionForm.email}
                      onChange={e => setProvisionForm({...provisionForm, email: e.target.value})}
                      placeholder="Email Address"
                      className="login-input" 
                      style={{ width: '100%' }}
                    />
                    <select value={provisionForm.role} onChange={e => setProvisionForm({...provisionForm, role: e.target.value})} className="login-input" style={{ width: '100%' }}>
                      <option value="STUDENT">Student</option>
                      <option value="INSTRUCTOR">Instructor</option>
                      <option value="CONTENT_CREATOR">Content Creator</option>
                      <option value="ADMIN">Administrator</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button onClick={() => setIsProvisioning(false)} className="action-button action-button-ghost">Cancel</button>
                    <button onClick={handleProvision} className="action-button action-button-primary">Create User</button>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                  <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search by name or email..." 
                    style={{ padding: '0.75rem 1rem 0.75rem 2.5rem', background: 'var(--surface-color-light)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'white', fontSize: '0.9rem', width: '100%' }} 
                  />
                </div>
                <button className="action-button action-button-ghost" style={{ padding: '0.5rem 1rem' }}><Filter size={18} /></button>
              </div>

              <div className="data-table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Sessions</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map(u => (
                      <tr key={u.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--surface-color-heavy)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)' }}>
                              {u.name.charAt(0)}
                            </div>
                            <span style={{ fontWeight: 600 }}>{u.name}</span>
                          </div>
                        </td>
                        <td style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{u.email || 'N/A'}</td>
                        <td>
                          <select 
                            value={u.role} 
                            onChange={(e) => updateUserRole(u.id, e.target.value)}
                            style={{ padding: '0.5rem 0.75rem', background: 'var(--surface-color-heavy)', color: 'white', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontSize: '0.85rem', cursor: 'pointer' }}
                          >
                            <option value="STUDENT">Student</option>
                            <option value="INSTRUCTOR">Instructor</option>
                            <option value="CONTENT_CREATOR">Creator</option>
                            <option value="ADMIN">Admin</option>
                          </select>
                        </td>
                        <td>
                          <span style={{ fontWeight: 600 }}>{u.loginCount}</span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => alert('View ' + u.name + ' profile')} className="action-button action-button-ghost" style={{ padding: '0.4rem' }} title="View Profile">
                              <Eye size={16} />
                            </button>
                            <button onClick={() => deleteUser(u.id)} className="action-button" style={{ padding: '0.4rem', color: 'var(--danger)', background: 'transparent', border: 'none', cursor: 'pointer' }} title="Delete User">
                              <Trash2 size={16} />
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

          {/* CONTENT TAB */}
          {activeTab === 'content' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600 }}>Content Management ({courses.length})</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {[
                  { label: 'Total Courses', value: courses.length, color: 'var(--primary)' },
                  { label: 'Published', value: courses.filter(c => c.status === 'PUBLISHED').length, color: '#10b981' },
                  { label: 'Pending Review', value: pendingCourses.length, color: '#f59e0b' },
                  { label: 'Draft', value: courses.filter(c => c.status === 'draft').length, color: '#8b5cf6' }
                ].map((stat, idx) => (
                  <div key={idx} className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', background: 'var(--surface-color-medium)' }}>
                    <div style={{ fontSize: '1.75rem', fontWeight: 700, color: stat.color, marginBottom: '0.5rem' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="data-table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Course</th>
                      <th>Creator</th>
                      <th>Status</th>
                      <th>Materials</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map(c => (
                      <tr key={c.id}>
                        <td style={{ fontWeight: 600 }}>{c.title}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{c.instructor}</td>
                        <td>
                          <span className={`badge ${c.status === 'PUBLISHED' ? 'badge-published' : c.status === 'PENDING_REVIEW' ? 'badge-pending' : 'badge-draft'}`}>
                            {c.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td>{c.materials?.length || 0}</td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => alert('Viewing: ' + c.title)} className="action-button action-button-ghost" style={{ padding: '0.4rem' }} title="View">
                              <Eye size={16} />
                            </button>
                            <button onClick={() => deleteCourse(c.id)} className="action-button" style={{ padding: '0.4rem', color: 'var(--danger)', background: 'transparent', border: 'none', cursor: 'pointer' }} title="Delete">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {pendingCourses.length > 0 && (
                <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-medium)', borderLeft: '4px solid #f59e0b' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <AlertCircle size={20} style={{ color: '#f59e0b' }} /> Pending Approvals ({pendingCourses.length})
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {pendingCourses.map(course => (
                      <div key={course.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ fontWeight: 500 }}>{course.title} by {course.instructor?.name || 'TBA'}</span>
                        <button onClick={() => approveCourse(course.id)} className="action-button action-button-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>
                          <CheckSquare size={14} /> Approve
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
              <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Settings size={20} style={{ color: 'var(--primary)' }} /> Platform Settings
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Platform Name</label>
                    <input type="text" defaultValue="LMS Portal Pro" className="login-input" style={{ width: '100%' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Support Email</label>
                    <input type="email" defaultValue="support@lms-portal.com" className="login-input" style={{ width: '100%' }} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--surface-color-light)', borderRadius: 'var(--radius-md)' }}>
                    <div>
                      <p style={{ fontWeight: 600, margin: 0 }}>Maintenance Mode</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>Put platform offline</p>
                    </div>
                    <div 
                      onClick={() => setIsMaintenanceMode(!isMaintenanceMode)}
                      style={{ width: '50px', height: '24px', background: isMaintenanceMode ? 'var(--primary)' : 'var(--surface-color-heavy)', borderRadius: '20px', cursor: 'pointer', transition: 'background 0.3s', display: 'flex', alignItems: 'center', padding: '2px' }}
                    >
                      <div style={{ marginLeft: isMaintenanceMode ? 'auto' : 0, width: '20px', height: '20px', background: 'white', borderRadius: '50%', transition: 'all 0.3s' }}></div>
                    </div>
                  </div>
                  <button className="action-button action-button-primary" style={{ width: '100%' }}>Save Changes</button>
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <BellRing size={20} style={{ color: '#f59e0b' }} /> Notifications
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    'New user registrations',
                    'Course approvals',
                    'System errors',
                    'Security alerts',
                    'Backup notifications'
                  ].map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <input type="checkbox" defaultChecked style={{ cursor: 'pointer', width: '18px', height: '18px' }} />
                      <label style={{ cursor: 'pointer', flex: 1 }}>{item}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'security' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
              <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Lock size={20} style={{ color: '#10b981' }} /> Security Status
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--surface-color-light)', borderRadius: 'var(--radius-md)' }}>
                    <span>SSL Certificate</span>
                    <span style={{ color: '#10b981', fontWeight: 600 }}>✓ Valid</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--surface-color-light)', borderRadius: 'var(--radius-md)' }}>
                    <span>Password Policy</span>
                    <span style={{ color: '#10b981', fontWeight: 600 }}>✓ Enforced</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--surface-color-light)', borderRadius: 'var(--radius-md)' }}>
                    <span>Two-Factor Auth</span>
                    <span style={{ color: '#f59e0b', fontWeight: 600 }}>⚠ Optional</span>
                  </div>
                  <button className="action-button action-button-primary" style={{ width: '100%' }}>Run Security Audit</button>
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Database size={20} style={{ color: '#06b6d4' }} /> Backup & Recovery
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ padding: '1rem', background: 'var(--surface-color-light)', borderRadius: 'var(--radius-md)' }}>
                    <p style={{ margin: 0, fontWeight: 600, marginBottom: '0.5rem' }}>Last Backup</p>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>2 hours ago at 14:32 UTC</p>
                  </div>
                  <button className="action-button action-button-primary" style={{ width: '100%', display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}>
                    <Download size={16} /> Create Backup Now
                  </button>
                  <button className="action-button action-button-ghost" style={{ width: '100%' }}>View Backup History</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
