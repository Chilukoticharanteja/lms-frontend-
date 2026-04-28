import React, { useState } from 'react';
import { useLMS } from '../context/LMSContext';
import { useAuth } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';
import { 
  PenTool, BookMarked, CheckCircle, Plus, 
  FilePlus, ExternalLink, Trash2, Edit3, 
  Layers, Filter, ChevronRight, UploadCloud,
  BarChart3, Users, FileText, Eye, EyeOff, 
  Clock, AlertCircle, TrendingUp, Settings,
  Home, BookOpen, FileCheck, Download
} from 'lucide-react';

export default function CreatorDashboard() {
  const { drafts, createDraft, createCourse, courses, approveCourse, addMaterial, createAssignment } = useLMS();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [isCreating, setIsCreating] = useState(false);
  const [newDraftTitle, setNewDraftTitle] = useState('');
  const [newCourseForm, setNewCourseForm] = useState({ title: '', description: '', category: '' });
  const [showNewCourse, setShowNewCourse] = useState(false);
  
  const [selectedCourseForMaterial, setSelectedCourseForMaterial] = useState(null);
  const [selectedCourseDetails, setSelectedCourseDetails] = useState(null);
  const [materialForm, setMaterialForm] = useState({ title: '', type: 'PDF', url: '', file: null });
  
  const [assignmentForm, setAssignmentForm] = useState({ title: '', description: '', dueDate: '', courseId: null });
  const [showAssignmentForm, setShowAssignmentForm] = useState(false);
  
  const location = useLocation();

  const handleCreate = () => {
    if(!newDraftTitle.trim()) return;
    createDraft({ title: newDraftTitle });
    setNewDraftTitle('');
    setIsCreating(false);
  };

  const handleCreateCourse = async () => {
    if (!newCourseForm.title.trim()) {
      alert("Please enter a course title");
      return;
    }

    await createCourse({
      title: newCourseForm.title,
      description: newCourseForm.description,
      category: newCourseForm.category,
      instructorId: user?.id
    });

    setNewCourseForm({ title: '', description: '', category: '' });
    setShowNewCourse(false);
  };

  const handlePostMaterial = (courseId) => {
      if(!materialForm.title) {
        alert("Please provide a title");
        return;
      }
      
      const requiresFile = ['PDF', 'PPT'].includes(materialForm.type);
      let fileUrl = '';
      let fileName = '';

      if (requiresFile) {
         if (!materialForm.file) {
            alert("Please select a file to upload");
            return;
         }
         fileUrl = URL.createObjectURL(materialForm.file);
         fileName = materialForm.file.name;
      } else {
         if (!materialForm.url) {
            alert("Please provide a URL link");
            return;
         }
         fileUrl = materialForm.url;
      }

      addMaterial({ courseId, title: materialForm.title, type: materialForm.type, fileUrl, fileName });
      setMaterialForm({ title: '', type: 'PDF', url: '', file: null });
      setSelectedCourseForMaterial(null);
  }

  const handleAddAssignment = (courseId) => {
    if(!assignmentForm.title || !assignmentForm.dueDate) {
      alert("Please fill all assignment fields");
      return;
    }
    createAssignment({
      courseId,
      title: assignmentForm.title,
      description: assignmentForm.description,
      dueDate: assignmentForm.dueDate
    });
    setAssignmentForm({ title: '', description: '', dueDate: '', courseId: null });
    setShowAssignmentForm(false);
  };

  const pendingCourses = courses.filter(c => c.status === 'PENDING_REVIEW');
  const publishedCourses = courses.filter(c => c.status === 'PUBLISHED');
  const draftCourses = courses.filter(c => c.status === 'DRAFT');

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* ==================== HEADER ==================== */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="heading-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
            Content Creator Dashboard
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Manage courses, create content, and track student engagement
          </p>
        </div>
        <button onClick={() => setShowNewCourse(true)} className="action-button action-button-primary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Plus size={20} /> Create Course
        </button>
      </header>

      {/* ==================== STATISTICS OVERVIEW ==================== */}
      <div className="dashboard-grid">
        <div className="stat-card glass-panel">
          <BookOpen className="stat-card-icon" size={40} style={{ color: 'var(--primary)' }} />
          <span className="stat-card-label">Total Courses</span>
          <span className="stat-card-value">{courses.length}</span>
        </div>
        <div className="stat-card glass-panel">
          <CheckCircle className="stat-card-icon" size={40} style={{ color: '#10b981' }} />
          <span className="stat-card-label">Published</span>
          <span className="stat-card-value">{publishedCourses.length}</span>
        </div>
        <div className="stat-card glass-panel">
          <Clock className="stat-card-icon" size={40} style={{ color: '#f59e0b' }} />
          <span className="stat-card-label">Pending Review</span>
          <span className="stat-card-value">{pendingCourses.length}</span>
        </div>
        <div className="stat-card glass-panel">
          <AlertCircle className="stat-card-icon" size={40} style={{ color: '#8b5cf6' }} />
          <span className="stat-card-label">Drafts</span>
          <span className="stat-card-value">{draftCourses.length}</span>
        </div>
        <div className="stat-card glass-panel">
          <Users className="stat-card-icon" size={40} style={{ color: '#06b6d4' }} />
          <span className="stat-card-label">Total Students</span>
          <span className="stat-card-value">342</span>
        </div>
        <div className="stat-card glass-panel">
          <TrendingUp className="stat-card-icon" size={40} style={{ color: '#ec4899' }} />
          <span className="stat-card-label">Engagement Rate</span>
          <span className="stat-card-value">87%</span>
        </div>
      </div>

      {/* ==================== TABS NAVIGATION ==================== */}
      <div className="glass-panel" style={{ padding: '0', borderRadius: 'var(--radius-lg)' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', gap: '0rem' }}>
          {[
            { id: 'overview', label: 'Overview', icon: Home },
            { id: 'courses', label: 'Courses', icon: BookOpen },
            { id: 'materials', label: 'Materials', icon: FileText },
            { id: 'reviews', label: 'Reviews', icon: FileCheck },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 }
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
                  flex: 1,
                  justifyContent: 'center'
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
                {/* Quick Stats */}
                <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <TrendingUp size={20} style={{ color: 'var(--primary)' }} /> Performance Metrics
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Avg. Course Rating</span>
                      <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary)' }}>4.8/5.0</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Student Completion Rate</span>
                      <span style={{ fontWeight: 700, fontSize: '1.25rem', color: '#10b981' }}>78%</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Content Updates This Month</span>
                      <span style={{ fontWeight: 700, fontSize: '1.25rem', color: '#f59e0b' }}>12</span>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Clock size={20} style={{ color: '#f59e0b' }} /> Recent Activity
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <div style={{ width: '4px', background: 'var(--primary)', borderRadius: '2px' }}></div>
                      <div style={{ fontSize: '0.9rem' }}>
                        <p style={{ margin: 0, fontWeight: 600 }}>Course published</p>
                        <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>2 hours ago</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <div style={{ width: '4px', background: '#10b981', borderRadius: '2px' }}></div>
                      <div style={{ fontSize: '0.9rem' }}>
                        <p style={{ margin: 0, fontWeight: 600 }}>New materials uploaded</p>
                        <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>5 hours ago</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <div style={{ width: '4px', background: '#f59e0b', borderRadius: '2px' }}></div>
                      <div style={{ fontSize: '0.9rem' }}>
                        <p style={{ margin: 0, fontWeight: 600 }}>Assignment received 5 submissions</p>
                        <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>1 day ago</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Settings size={20} style={{ color: '#8b5cf6' }} /> Quick Actions
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <button onClick={() => setShowNewCourse(true)} className="action-button action-button-primary" style={{ width: '100%', justifyContent: 'center' }}>
                      <Plus size={18} /> Create New Course
                    </button>
                    <button onClick={() => setActiveTab('materials')} className="action-button action-button-ghost" style={{ width: '100%', justifyContent: 'center' }}>
                      <FilePlus size={18} /> Upload Materials
                    </button>
                    <button onClick={() => setActiveTab('analytics')} className="action-button action-button-ghost" style={{ width: '100%', justifyContent: 'center' }}>
                      <BarChart3 size={18} /> View Analytics
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* COURSES TAB */}
          {activeTab === 'courses' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 600 }}>My Courses ({courses.length})</h3>
                <button onClick={() => setShowNewCourse(true)} className="action-button action-button-primary">
                  <Plus size={18} /> New Course
                </button>
              </div>

              {showNewCourse && (
                <div className="glass-panel animate-fade-in" style={{ padding: '2rem', background: 'var(--surface-color-medium)', border: '2px solid var(--primary)', borderRadius: 'var(--radius-xl)' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <BookOpen size={20} style={{ color: 'var(--primary)' }} /> Create New Course
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <input 
                      type="text" 
                      value={newCourseForm.title}
                      onChange={e => setNewCourseForm({...newCourseForm, title: e.target.value})}
                      placeholder="Course Title"
                      className="login-input" 
                      style={{ width: '100%' }}
                    />
                    <select value={newCourseForm.category} onChange={e => setNewCourseForm({...newCourseForm, category: e.target.value})} className="login-input" style={{ width: '100%' }}>
                      <option value="">Select Category</option>
                      <option value="programming">Programming</option>
                      <option value="design">Design</option>
                      <option value="business">Business</option>
                      <option value="science">Science</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <textarea 
                    value={newCourseForm.description}
                    onChange={e => setNewCourseForm({...newCourseForm, description: e.target.value})}
                    placeholder="Course Description"
                    className="login-input"
                    style={{ width: '100%', minHeight: '100px', marginBottom: '1.5rem', resize: 'vertical' }}
                  />
                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button onClick={() => setShowNewCourse(false)} className="action-button action-button-ghost">Cancel</button>
                    <button onClick={handleCreateCourse} className="action-button action-button-primary">Create Course</button>
                  </div>
                </div>
              )}

              {/* Course Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                {courses.map(course => (
                  <div key={course.id} className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-medium)', borderLeft: `4px solid ${course.status === 'PUBLISHED' ? '#10b981' : course.status === 'PENDING_REVIEW' ? '#f59e0b' : '#8b5cf6'}`, borderRadius: 'var(--radius-lg)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                      <div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          {course.status === 'PUBLISHED' ? '📊 Published' : course.status === 'PENDING_REVIEW' ? '⏳ Pending Review' : '📝 Draft'}
                        </span>
                        <h4 style={{ fontSize: '1.25rem', fontWeight: 600, marginTop: '0.5rem', marginBottom: 0 }}>{course.title}</h4>
                      </div>
                      <button className="action-button action-button-ghost" style={{ padding: '0.4rem' }} onClick={() => setSelectedCourseDetails(course.id === selectedCourseDetails ? null : course.id)}>
                        <Edit3 size={16} />
                      </button>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem', minHeight: '40px' }}>{course.description || 'No description'}</p>
                    
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <span>👥 {course.studentCount || 0} enrolled</span>
                      <span>•</span>
                      <span>📚 {course.materials || 0} materials</span>
                    </div>

                    {selectedCourseDetails === course.id && (
                      <div className="animate-fade-in" style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <button onClick={() => { setSelectedCourseForMaterial(course.id); setActiveTab('materials'); }} className="action-button action-button-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                            <FilePlus size={14} /> Add Material
                          </button>
                          <button onClick={() => { setShowAssignmentForm(true); setAssignmentForm({...assignmentForm, courseId: course.id}); }} className="action-button action-button-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                            <FileText size={14} /> Add Assignment
                          </button>
                          <button onClick={() => alert('Course settings opened')} className="action-button action-button-ghost" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                            <Settings size={14} /> Settings
                          </button>
                          {course.status !== 'PUBLISHED' && (
                            <button onClick={() => approveCourse(course.id)} className="action-button action-button-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', background: '#10b981' }}>
                              <CheckCircle size={14} /> Publish
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {courses.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}>
                  <BookOpen size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                  <p style={{ fontSize: '1.1rem' }}>No courses yet. Create your first course to get started!</p>
                </div>
              )}
            </div>
          )}

          {/* MATERIALS TAB */}
          {activeTab === 'materials' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600 }}>Upload Course Materials</h3>
              
              {publishedCourses.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}>
                  <FileText size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                  <p>Publish a course first to add materials</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {publishedCourses.map(course => (
                    <div key={course.id} className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-medium)', borderRadius: 'var(--radius-lg)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div>
                          <h4 style={{ fontSize: '1.2rem', fontWeight: 600, margin: 0 }}>{course.title}</h4>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0.25rem 0 0 0' }}>
                            {course.materials?.length || 0} materials uploaded
                          </p>
                        </div>
                        <button 
                          onClick={() => setSelectedCourseForMaterial(selectedCourseForMaterial === course.id ? null : course.id)} 
                          className={`action-button ${selectedCourseForMaterial === course.id ? 'action-button-ghost' : 'action-button-primary'}`}
                        >
                          {selectedCourseForMaterial === course.id ? 'Cancel' : <><UploadCloud size={18} /> Upload Material</>}
                        </button>
                      </div>
                      
                      {selectedCourseForMaterial === course.id && (
                        <div className="animate-fade-in glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-lg)' }}>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                              <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Material Title</label>
                              <input type="text" value={materialForm.title} onChange={e => setMaterialForm({...materialForm, title: e.target.value})} placeholder="e.g. Lecture Slides" className="login-input" style={{ width: '100%' }} />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                              <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Material Type</label>
                              <select value={materialForm.type} onChange={e => setMaterialForm({...materialForm, type: e.target.value})} className="login-input" style={{ width: '100%' }}>
                                <option value="PDF">PDF Document</option>
                                <option value="PPT">PowerPoint</option>
                                <option value="VIDEO">Video</option>
                                <option value="LINK">External Link</option>
                              </select>
                            </div>
                          </div>
                          
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                              {['PDF', 'PPT'].includes(materialForm.type) ? 'Select File' : 'Resource URL'}
                            </label>
                            {['PDF', 'PPT'].includes(materialForm.type) ? (
                              <input 
                                type="file" 
                                onChange={e => setMaterialForm({...materialForm, file: e.target.files[0]})}
                                style={{ padding: '0.75rem', color: 'var(--text-muted)' }} 
                              />
                            ) : (
                              <input 
                                type="url" 
                                value={materialForm.url}
                                onChange={e => setMaterialForm({...materialForm, url: e.target.value})}
                                placeholder="https://example.com"
                                className="login-input"
                                style={{ width: '100%' }}
                              />
                            )}
                          </div>

                          {course.materials && course.materials.length > 0 && (
                            <div style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
                              <p style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>Existing Materials:</p>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {course.materials.map((mat, idx) => (
                                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem', background: 'var(--surface-color-light)', borderRadius: 'var(--radius-md)' }}>
                                    <span style={{ fontSize: '0.9rem' }}>📄 {mat.title}</span>
                                    <button onClick={() => alert('Download: ' + mat.title)} className="action-button action-button-ghost" style={{ padding: '0.25rem' }}>
                                      <Download size={14} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                            <button onClick={() => setSelectedCourseForMaterial(null)} className="action-button action-button-ghost">Cancel</button>
                            <button onClick={() => handlePostMaterial(course.id)} className="action-button action-button-primary">
                              <UploadCloud size={18} /> Upload Material
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* REVIEWS TAB */}
          {activeTab === 'reviews' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600 }}>Pending Course Reviews ({pendingCourses.length})</h3>
              
              {pendingCourses.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}>
                  <CheckCircle size={48} style={{ opacity: 0.5, color: '#10b981', marginBottom: '1rem' }} />
                  <p style={{ fontSize: '1.1rem' }}>All courses have been reviewed!</p>
                </div>
              ) : (
                <div className="data-table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Course Title</th>
                        <th>Status</th>
                        <th>Last Updated</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingCourses.map(course => (
                        <tr key={course.id}>
                          <td><span style={{ fontWeight: 600 }}>{course.title}</span></td>
                          <td><span className="badge badge-pending">⏳ Pending Review</span></td>
                          <td style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{course.lastEdited || '2 days ago'}</td>
                          <td style={{ textAlign: 'right' }}>
                            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                              <button onClick={() => alert("Course review details opened")} className="action-button action-button-ghost" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                                <Eye size={14} /> Review
                              </button>
                              <button onClick={() => { approveCourse(course.id); }} className="action-button action-button-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                                <CheckCircle size={14} /> Approve
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ANALYTICS TAB */}
          {activeTab === 'analytics' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600 }}>Analytics & Insights</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)', borderRadius: 'var(--radius-lg)' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Users size={18} /> Student Engagement
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                        <span>Avg. Course Completion</span>
                        <span style={{ fontWeight: 600 }}>78%</span>
                      </div>
                      <div style={{ height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: '78%', background: 'var(--primary)', borderRadius: '4px' }} />
                      </div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                        <span>Student Satisfaction</span>
                        <span style={{ fontWeight: 600 }}>4.6/5.0</span>
                      </div>
                      <div style={{ height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: '92%', background: '#10b981', borderRadius: '4px' }} />
                      </div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                        <span>Material Access Rate</span>
                        <span style={{ fontWeight: 600 }}>85%</span>
                      </div>
                      <div style={{ height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: '85%', background: '#f59e0b', borderRadius: '4px' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)', borderRadius: 'var(--radius-lg)' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <TrendingUp size={18} /> Top Performing Courses
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {publishedCourses.slice(0, 3).map((course, idx) => (
                      <div key={idx} style={{ paddingBottom: '1rem', borderBottom: idx < 2 ? '1px solid var(--border-color)' : 'none' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <span style={{ fontWeight: 500 }}>{idx + 1}. {course.title}</span>
                          <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>⭐ 4.7/5</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>245 students enrolled</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel" style={{ padding: '2rem', background: 'var(--surface-color-heavy)', borderRadius: 'var(--radius-lg)' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <BarChart3 size={18} /> Content Statistics
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.95rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <span>Total Materials Created</span>
                      <span style={{ fontWeight: 600, color: 'var(--primary)' }}>45</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <span>Active Assignments</span>
                      <span style={{ fontWeight: 600, color: '#f59e0b' }}>18</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Total Submissions</span>
                      <span style={{ fontWeight: 600, color: '#10b981' }}>234</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
