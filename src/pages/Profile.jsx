import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, Mail, Phone, Shield, Bell, 
  Smartphone, Globe, Moon, Save, Camera 
} from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: `${user?.name?.toLowerCase().replace(' ', '.')}@lms-portal.com`,
    phone: '+1 (555) 000-0000',
    bio: 'Professional educator and lifelong learner dedicated to transforming digital education.'
  });

  const [toggles, setToggles] = useState({
    push: true,
    email: true,
    mobile: false,
    darkMode: true
  });

  const handleToggle = (key) => setToggles({...toggles, [key]: !toggles[key]});

  const handleSave = () => {
    setIsEditing(false);
    // Mock save logic
    alert("Profile settings updated successfully!");
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Profile Header Banner */}
      <div className="glass-panel" style={{ padding: '3rem', position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, rgba(90, 103, 216, 0.1), rgba(237, 100, 166, 0.05))' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', position: 'relative', zIndex: 2 }}>
          <div style={{ position: 'relative' }}>
             <div style={{ width: '120px', height: '120px', borderRadius: 'var(--radius-xl)', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', border: '4px solid var(--surface-color-heavy)' }}>
                <User size={64} />
             </div>
             <input type="file" id="avatarUpload" style={{ display: 'none' }} onChange={() => alert("Avatar upload simulation complete!")} />
             <label htmlFor="avatarUpload" style={{ position: 'absolute', bottom: '-10px', right: '-10px', width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary)', border: '2px solid var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer' }}>
                <Camera size={18} />
             </label>
          </div>
          <div>
            <h1 className="heading-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.25rem' }}>{formData.fullName}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
               <span className="badge badge-published" style={{ background: 'var(--primary)', color: 'white', padding: '0.4rem 1rem' }}>{user?.role}</span>
               <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Member since Oct 2024</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Main Settings Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* General Information */}
          <section className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
               <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Accout Details</h2>
               <button onClick={() => isEditing ? handleSave() : setIsEditing(true)} className="action-button action-button-primary">
                 {isEditing ? <Save size={18} /> : null} {isEditing ? 'Save Changes' : 'Edit Profile'}
               </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
               <div className="login-input-group">
                  <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Full Identity</label>
                  <input readOnly={!isEditing} type="text" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className="login-input" style={{ width: '100%', opacity: isEditing ? 1 : 0.6 }} />
               </div>
               <div className="login-input-group">
                  <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Email Anchor</label>
                  <input readOnly={!isEditing} type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="login-input" style={{ width: '100%', opacity: isEditing ? 1 : 0.6 }} />
               </div>
               <div className="login-input-group">
                  <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Contact Node</label>
                  <input readOnly={!isEditing} type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="login-input" style={{ width: '100%', opacity: isEditing ? 1 : 0.6 }} />
               </div>
               <div className="login-input-group">
                  <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Timezone</label>
                  <select disabled={!isEditing} className="login-input" style={{ width: '100%', opacity: isEditing ? 1 : 0.6 }}>
                     <option>UTC (Coordinated Universal Time)</option>
                     <option>EST (Eastern Standard Time)</option>
                     <option>IST (India Standard Time)</option>
                  </select>
               </div>
            </div>
            
            <div className="login-input-group" style={{ marginTop: '1.5rem' }}>
               <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Professional Biography</label>
               <textarea readOnly={!isEditing} value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} rows={4} className="login-input" style={{ width: '100%', resize: 'none', opacity: isEditing ? 1 : 0.6, padding: '1rem' }} />
            </div>
          </section>

          {/* Security Panel */}
          <section className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
               <Shield size={22} className="text-primary" />
               <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Identity Security</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem', background: 'var(--surface-color-medium)', borderRadius: 'var(--radius-lg)' }}>
                  <div>
                    <p style={{ fontWeight: 600, margin: 0 }}>Password Protocol</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Last updated 3 months ago</p>
                  </div>
                  <button onClick={() => alert("Credential rotation process initiated. Check your recovery email.")} className="action-button action-button-ghost">Rotate Credentials</button>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem', background: 'var(--surface-color-medium)', borderRadius: 'var(--radius-lg)' }}>
                  <div>
                    <p style={{ fontWeight: 600, margin: 0 }}>Multi-Factor Authentication</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Active via Authentication App</p>
                  </div>
                  <span className="badge badge-published">Enabled</span>
               </div>
            </div>
          </section>
        </div>

        {/* Sidebar Settings Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
           
           {/* Notification Preferences */}
           <section className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>System Alerts</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                 {[
                   { label: 'Push Notifications', icon: Bell, key: 'push' },
                   { label: 'Email Summaries', icon: Mail, key: 'email' },
                   { label: 'Mobile Sync', icon: Smartphone, key: 'mobile' }
                 ].map((item, idx) => (
                   <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                         <item.icon size={16} className="text-secondary" />
                         <span style={{ fontSize: '0.9rem' }}>{item.label}</span>
                      </div>
                      <div onClick={() => handleToggle(item.key)} style={{ width: '36px', height: '18px', background: toggles[item.key] ? 'var(--primary)' : 'var(--surface-color-heavy)', borderRadius: '20px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}>
                         <div style={{ position: 'absolute', right: toggles[item.key] ? '2px' : 'auto', left: toggles[item.key] ? 'auto' : '2px', top: '2px', width: '14px', height: '14px', background: 'white', borderRadius: '50%', transition: 'all 0.3s' }}></div>
                      </div>
                   </div>
                 ))}
              </div>
           </section>

           {/* Preferences */}
           <section className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Personalization</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                 {[
                   { label: 'Dark Mode UI', icon: Moon, key: 'darkMode' },
                   { label: 'Global Language', icon: Globe, val: 'English' }
                 ].map((item, idx) => (
                   <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                         <item.icon size={16} className="text-primary" />
                         <span style={{ fontSize: '0.9rem' }}>{item.label}</span>
                      </div>
                      {item.val ? <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{item.val}</span> : (
                        <div onClick={() => handleToggle(item.key)} style={{ width: '36px', height: '18px', background: toggles[item.key] ? 'var(--primary)' : 'var(--surface-color-heavy)', borderRadius: '20px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}>
                           <div style={{ position: 'absolute', right: toggles[item.key] ? '2px' : 'auto', left: toggles[item.key] ? 'auto' : '2px', top: '2px', width: '14px', height: '14px', background: 'white', borderRadius: '50%', transition: 'all 0.3s' }}></div>
                        </div>
                      )}
                   </div>
                 ))}
              </div>
           </section>

           {/* Active Session Placeholder */}
           <div style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
              App Instance: LMS-PRO-V2<br/>
              Last Login: Oct 24, 2024 at 09:12 AM
           </div>
        </div>
      </div>
    </div>
  );
}
