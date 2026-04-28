import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  BookOpen, LogOut, Settings, Users, BookMarked, PenTool, 
  CheckSquare, ClipboardList, TrendingUp, BarChart2, 
  MessageSquare, Bell, Search, User as UserIcon, Menu, X, ShieldCheck
} from 'lucide-react';

export default function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Identity Verified', text: 'System-wide access granted successfully.', time: 'Just now', unread: true },
    { id: 2, title: 'Course Approved', text: 'Modern Web Design is now published.', time: '2h ago', unread: true },
    { id: 3, title: 'New Assignment', text: 'Physics Final Phase 1 is due tomorrow.', time: '5h ago', unread: true }
  ]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = {
    ADMIN: [
      { icon: Users, label: 'Overview', path: '/admin' },
      { icon: Users, label: 'Users', path: '/admin/users' },
      { icon: BookOpen, label: 'Content', path: '/admin/content' },
      { icon: Settings, label: 'Settings', path: '/admin/settings' },
      { icon: ShieldCheck, label: 'Security', path: '/admin/security' }
    ],
    INSTRUCTOR: [
      { icon: BookOpen, label: 'My Courses', path: '/instructor' },
      { icon: ClipboardList, label: 'Assignments', path: '/instructor/assignments' },
      { icon: CheckSquare, label: 'Student Submissions', path: '/instructor/submissions' },
      { icon: BarChart2, label: 'Analytics', path: '/instructor/analytics' },
      { icon: MessageSquare, label: 'Discussion', path: '/instructor/discussion' }
    ],
    STUDENT: [
      { icon: BookOpen, label: 'My Courses', path: '/student' },
      { icon: ClipboardList, label: 'Assignments', path: '/student/assignments' },
      { icon: TrendingUp, label: 'Progress', path: '/student/progress' }
    ],
    CONTENT_CREATOR: [
      { icon: PenTool, label: 'Drafts', path: '/content_creator' },
      { icon: BookOpen, label: 'Courses', path: '/content_creator/courses' },
      { icon: BookMarked, label: 'Materials', path: '/content_creator/materials' },
      { icon: CheckSquare, label: 'Reviews', path: '/content_creator/reviews' },
      { icon: BarChart2, label: 'Analytics', path: '/content_creator/analytics' }
    ]
  };

  const navLinks = menuItems[user?.role] || [];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100%', background: 'var(--bg-color)', overflow: 'hidden' }}>
      
      {/* Sidebar */}
      <aside 
        className="glass-panel" 
        style={{ 
          width: isSidebarOpen ? '280px' : '80px', 
          display: 'flex', 
          flexDirection: 'column', 
          margin: '1rem', 
          borderRadius: 'var(--radius-xl)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: 100,
          position: 'relative'
        }}
      >
        <div style={{ padding: '2rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: isSidebarOpen ? 'space-between' : 'center', borderBottom: '1px solid var(--border-color)' }}>
          {isSidebarOpen && <h2 className="heading-gradient" style={{ margin: 0, fontSize: '1.5rem', letterSpacing: '-0.025em' }}>LMS Portal</h2>}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            style={{ color: 'var(--text-secondary)', cursor: 'pointer', padding: '0.5rem', borderRadius: 'var(--radius-md)', display: 'flex' }}
            onMouseOver={e => e.currentTarget.style.background = 'var(--surface-color-medium)'}
            onMouseOut={e => e.currentTarget.style.background = 'transparent'}
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        
        <nav style={{ flex: 1, padding: '1.5rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', overflowY: 'auto' }} className="dashboard-content-area">
          {navLinks.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button 
                key={idx}
                onClick={() => navigate(item.path)}
                className={isActive ? 'nav-item-active' : ''}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem', 
                  padding: '0.875rem 1.25rem', 
                  borderRadius: 'var(--radius-md)', 
                  color: isActive ? 'var(--primary)' : 'var(--text-secondary)', 
                  cursor: 'pointer', 
                  transition: 'all var(--transition-fast)', 
                  width: '100%', 
                  textAlign: 'left',
                  justifyContent: isSidebarOpen ? 'flex-start' : 'center',
                  background: 'transparent'
                }}
                onMouseOver={(e) => !isActive && (e.currentTarget.style.background = 'var(--surface-color-medium)', e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseOut={(e) => !isActive && (e.currentTarget.style.background = 'transparent', e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                <Icon size={20} style={{ minWidth: '20px' }} />
                {isSidebarOpen && <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>{item.label}</span>}
              </button>
            )
          })}
        </nav>
        
        <div style={{ padding: '1.5rem 0.75rem', borderTop: '1px solid var(--border-color)' }}>
          <button 
            onClick={handleLogout}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem', 
              padding: '0.875rem 1.25rem', 
              borderRadius: 'var(--radius-md)', 
              color: 'var(--danger)', 
              cursor: 'pointer', 
              width: '100%', 
              textAlign: 'left',
              justifyContent: isSidebarOpen ? 'flex-start' : 'center'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(245, 101, 101, 0.1)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <LogOut size={20} style={{ minWidth: '20px' }} />
            {isSidebarOpen && <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Right Column: TopBar + Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* Top Navigation Bar */}
        <header className="top-bar" style={{ margin: '1rem 1rem 0 0', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 110 }}>
          
          {/* Left Side: Search */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flex: 1 }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '380px' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search courses, assignments..." 
                style={{ 
                  width: '100%', 
                  padding: '0.625rem 1rem 0.625rem 2.75rem', 
                  background: 'var(--surface-color-light)', 
                  borderRadius: 'var(--radius-full)', 
                  border: '1px solid var(--border-color)', 
                  color: 'white',
                  fontSize: '0.875rem',
                  outline: 'none'
                }} 
              />
            </div>
          </div>

          {/* Right Side: Profile & Notifications */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            
            {/* Notification Bell */}
            <div style={{ position: 'relative' }}>
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                style={{ color: isNotificationsOpen ? 'var(--primary)' : 'var(--text-secondary)', cursor: 'pointer', position: 'relative', padding: '0.5rem', borderRadius: 'var(--radius-md)', background: isNotificationsOpen ? 'var(--surface-color-medium)' : 'transparent' }} 
                onMouseOver={e => !isNotificationsOpen && (e.currentTarget.style.background = 'var(--surface-color-light)')} 
                onMouseOut={e => !isNotificationsOpen && (e.currentTarget.style.background = 'transparent')}
              >
                <Bell size={20} />
                <span style={{ position: 'absolute', top: '6px', right: '6px', width: '8px', height: '8px', background: 'var(--danger)', borderRadius: '50%', border: '2px solid var(--bg-color)' }}></span>
              </button>

              {/* Notification Dropsown */}
              {isNotificationsOpen && (
                <div className="glass-panel notification-panel animate-fade-in" style={{ position: 'absolute', top: '100%', right: 0, width: '320px', marginTop: '1rem', padding: '1rem', zIndex: 120 }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', padding: '0 0.5rem' }}>
                      <span style={{ fontWeight: 600 }}>Notifications</span>
                      <button onClick={() => setNotifications([])} className="action-button-ghost" style={{ fontSize: '0.7rem', padding: '2px 8px', border: 'none', cursor: 'pointer' }}>Clear All</button>
                   </div>
                   <div style={{ maxHeight: '300px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }} className="dashboard-content-area">
                      {notifications.map(n => (
                        <div key={n.id} style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--surface-color-medium)', borderLeft: n.unread ? '3px solid var(--primary)' : 'none' }}>
                           <p style={{ fontSize: '0.9rem', fontWeight: 600, margin: 0, color: 'var(--text-primary)' }}>{n.title}</p>
                           <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '2px 0 4px 0' }}>{n.text}</p>
                           <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{n.time}</span>
                        </div>
                      ))}
                   </div>
                </div>
              )}
            </div>

            <div style={{ width: '1px', height: '20px', background: 'var(--border-color)' }}></div>

            {/* Profile Fragment */}
            <div 
              onClick={() => navigate('/profile')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-lg)', transition: 'background 0.2s' }}
              onMouseOver={e => e.currentTarget.style.background = 'var(--surface-color-light)'}
              onMouseOut={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ textAlign: 'right', display: 'none', lg: 'block' }}>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{user?.name}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0, textTransform: 'capitalize' }}>{user?.role.toLowerCase()}</p>
              </div>
              <div style={{ width: '42px', height: '42px', borderRadius: 'var(--radius-full)', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', border: '2px solid var(--border-color)' }}>
                <UserIcon size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main 
          className="dashboard-content-area" 
          style={{ 
            flex: 1, 
            padding: '2rem', 
            overflowY: 'auto',
            display: 'flex', 
            flexDirection: 'column'
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
