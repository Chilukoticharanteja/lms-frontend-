import React, { useState } from 'react';
import { useLMS } from '../context/LMSContext';
import { useAuth } from '../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Users, BookOpen, CheckSquare, BarChart2, MessageSquare, 
  Plus, Calendar, Mail, FileText, Send, ChevronRight 
} from 'lucide-react';

export default function InstructorDashboard() {
  const { user } = useAuth();
  const { courses, createCourse, createAssignment, submissions, gradeSubmission } = useLMS();
  const [isCreating, setIsCreating] = useState(false);
  const [newCourseName, setNewCourseName] = useState('');
  
  const [isAddingAssignment, setIsAddingAssignment] = useState(false);
  const [assignmentParams, setAssignmentParams] = useState({ title: '', courseId: '', dueDate: '' });
  
  const [grades, setGrades] = useState({});
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  const handleCreateCourse = () => {
    if(!newCourseName.trim()) return;
    createCourse({ title: newCourseName, instructorId: user?.id, description: '', category: '' });
    setNewCourseName('');
    setIsCreating(false);
  };

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    if(!assignmentParams.title || !assignmentParams.courseId || !assignmentParams.dueDate) return;
    createAssignment({ 
      courseId: Number(assignmentParams.courseId), 
      title: assignmentParams.title, 
      description: '',
      dueDate: assignmentParams.dueDate 
    });
    setAssignmentParams({ title: '', courseId: '', dueDate: '' });
    setIsAddingAssignment(false);
  };

  const handleGrade = (subId) => {
     if(!grades[subId] || isNaN(grades[subId])) return;
     gradeSubmission(subId, Number(grades[subId]));
  };

  const instructorName = user?.name || 'Demo Instructor';
  const myCourses = courses.filter(c => c.instructor?.name === instructorName || c.instructor?.name === 'Demo Instructor');
  const totalStudents = myCourses.reduce((acc, curr) => acc + (curr.studentCount || 0), 0);
  const pendingGrades = submissions.filter(s => s.status !== 'GRADED').length;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header Section */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="heading-gradient" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Instructor Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>You are managing {myCourses.length} active courses and {totalStudents} students.</p>
        </div>
        {path === '/instructor' && (
          <button onClick={() => setIsCreating(true)} className="action-button action-button-primary">
            <Plus size={18} /> New Course
          </button>
        )}
      </header>

      {/* Stats Overview */}
      <div className="dashboard-grid">
        <div className="stat-card">
          <Users className="stat-card-icon" size={40} />
          <span className="stat-card-label">Total Students</span>
          <span className="stat-card-value">{totalStudents}</span>
        </div>
        <div className="stat-card">
          <BookOpen className="stat-card-icon" size={40} />
          <span className="stat-card-label">Active Courses</span>
          <span className="stat-card-value">{myCourses.length}</span>
        </div>
        <div className="stat-card">
          <CheckSquare className="stat-card-icon" size={40} />
          <span className="stat-card-label">Pending Reviews</span>
          <span className="stat-card-value">{pendingGrades}</span>
        </div>
        <div className="stat-card">
          <BarChart2 className="stat-card-icon" size={40} />
          <span className="stat-card-label">Avg. Attendance</span>
          <span className="stat-card-value">92%</span>
        </div>
      </div>

      {path === '/instructor' && (
        <>
          {/* Create Course Modal/Overlay */}
          {isCreating && (
            <div className="glass-panel" style={{ padding: '2rem', border: '1px solid var(--primary)', background: 'var(--surface-color-medium)' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Launch New Course</h3>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input 
                  autoFocus
                  type="text" 
                  value={newCourseName}
                  onChange={e => setNewCourseName(e.target.value)}
                  placeholder="Enter a descriptive course title..."
                  style={{ flex: 1, padding: '0.75rem 1rem', background: 'var(--surface-color-light)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'white' }}
                />
                <button onClick={handleCreateCourse} className="action-button action-button-primary">Submit for Approval</button>
                <button onClick={() => setIsCreating(false)} className="action-button action-button-ghost">Cancel</button>
              </div>
            </div>
          )}

          {/* Courses Grid */}
          <section>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem' }}>Management Console</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {myCourses.map(course => (
                <div key={course.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--surface-color-heavy)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                      <BookOpen size={20} />
                    </div>
                    <span className={`badge ${course.status === 'PUBLISHED' ? 'badge-published' : 'badge-pending'}`}>
                      {course.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{course.title}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      <Users size={14} /> {course.studentCount || 0} Learners Enrolled
                    </div>
                  </div>
                  <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Created {new Date().toLocaleDateString()}</span>
                    <button onClick={() => alert("Launching Course Management Workspace...")} className="action-button action-button-ghost" style={{ padding: '0.4rem 0.8rem' }}>Manage <ChevronRight size={16} /></button>
                  </div>
                </div>
              ))}
              {myCourses.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No courses found. Create your first one above.</p>}
            </div>
          </section>
        </>
      )}

      {path === '/instructor/assignments' && (
        <section className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Assignment Manager</h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Deploy new tasks and track student progress in real-time.</p>
            </div>
            {!isAddingAssignment && (
               <button onClick={() => setIsAddingAssignment(true)} className="action-button action-button-primary">
                 <Plus size={18} /> Add Assignment
               </button>
            )}
          </div>

          {isAddingAssignment && (
            <form onSubmit={handleCreateAssignment} className="animate-fade-in" style={{ marginBottom: '2.5rem', padding: '2rem', background: 'var(--surface-color-medium)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--primary)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Assignment Title</label>
                  <input required type="text" value={assignmentParams.title} onChange={e => setAssignmentParams({...assignmentParams, title: e.target.value})} className="login-input" style={{ width: '100%' }} placeholder="e.g. Final Project Phase 1" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                   <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Select Course</label>
                   <select required value={assignmentParams.courseId} onChange={e => setAssignmentParams({...assignmentParams, courseId: e.target.value})} className="login-input" style={{ width: '100%' }}>
                      <option value="">-- Choose --</option>
                      {myCourses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                   </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                   <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Due Date</label>
                   <input required type="text" value={assignmentParams.dueDate} onChange={e => setAssignmentParams({...assignmentParams, dueDate: e.target.value})} className="login-input" style={{ width: '100%' }} placeholder="e.g. Next Friday" />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setIsAddingAssignment(false)} className="action-button action-button-ghost">Discard</button>
                <button type="submit" className="action-button action-button-primary">Publish to Students</button>
              </div>
            </form>
          )}

          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Assignment</th>
                  <th>Course</th>
                  <th>Deadline</th>
                  <th>Submissions</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Mocked/Derived records for display */}
                <tr>
                  <td style={{ fontWeight: 600 }}>Midterm Evaluation</td>
                  <td>React Development</td>
                  <td>Oct 24, 2024</td>
                  <td>12/15</td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="action-button action-button-ghost" style={{ padding: '0.4rem' }}><CheckSquare size={16} /></button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {path === '/instructor/submissions' && (
         <section className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '2rem' }}>Grading Pipeline</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {submissions.map(sub => (
                 <div key={sub.id} className="glass-panel" style={{ padding: '1.5rem', background: 'var(--surface-color-medium)', borderLeft: sub.status === 'GRADED' ? '4px solid var(--primary)' : '4px solid var(--warning)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                       <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                         <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-full)', background: 'var(--surface-color-heavy)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                           <Users size={20} />
                         </div>
                         <div>
                           <h4 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{sub.studentName}</h4>
                           <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{sub.assignmentTitle} • {sub.courseName}</p>
                         </div>
                       </div>
                       <span className={`badge ${sub.status === 'GRADED' ? 'badge-published' : 'badge-pending'}`}>
                         {sub.status === 'GRADED' ? `${sub.grade}% - Graded` : 'Pending Review'}
                       </span>
                    </div>
                    
                    <div style={{ background: 'var(--surface-color-heavy)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {sub.content && <p style={{ fontStyle: 'italic', color: 'var(--text-primary)', lineHeight: 1.6 }}>"{sub.content}"</p>}
                      {sub.fileUrl && (
                         <a href={sub.fileUrl} target="_blank" rel="noreferrer" className="action-button action-button-ghost" style={{ alignSelf: 'flex-start' }}>
                           <FileText size={16} /> View Artifact: {sub.fileName}
                         </a>
                      )}
                    </div>

                    {sub.status === 'PENDING' && (
                       <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                          <div style={{ flex: 1, display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Assign Grade:</span>
                            <input 
                              type="number" 
                              min="0" max="100" 
                              placeholder="0-100"
                              value={grades[sub.id] || ''}
                              onChange={(e) => setGrades({...grades, [sub.id]: e.target.value})}
                              className="login-input"
                              style={{ width: '80px', padding: '0.5rem' }}
                            />
                            <span style={{ fontWeight: 600 }}>%</span>
                          </div>
                          <button onClick={() => handleGrade(sub.id)} className="action-button action-button-primary">Finalize Grade</button>
                       </div>
                    )}
                 </div>
              ))}
              
              {submissions.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--surface-color-medium)', borderRadius: 'var(--radius-xl)' }}>
                   <CheckSquare size={48} style={{ color: 'var(--success)', marginBottom: '1rem', opacity: 0.5 }} />
                   <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>Zero items in review queue. Excellent work!</p>
                </div>
              )}
          </div>
        </section>
      )}

      {path === '/instructor/analytics' && (
         <section className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '2rem' }}>Engagement Insights</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', background: 'var(--surface-color-medium)' }}>
               <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Success Metric</h4>
               <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto' }}>
                  <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%' }}>
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--surface-color-heavy)" strokeWidth="3" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--primary)" strokeWidth="3" strokeDasharray="88, 100" />
                  </svg>
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '1.25rem', fontWeight: 700 }}>88%</div>
               </div>
               <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Average Course Satisfaction</p>
            </div>
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', background: 'var(--surface-color-medium)' }}>
               <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Enrollment Growth</h4>
               <div style={{ height: '120px', display: 'flex', alignItems: 'flex-end', gap: '0.5rem', justifyContent: 'center' }}>
                  {[40, 65, 45, 80, 95, 70, 85].map((h, i) => (
                    <div key={i} style={{ width: '12px', height: `${h}%`, background: 'var(--secondary)', borderRadius: 'var(--radius-full)' }}></div>
                  ))}
               </div>
               <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Weekly Active Users</p>
            </div>
          </div>
        </section>
      )}

      {path === '/instructor/discussion' && (
         <section className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Active Discussions</h2>
          <div style={{ marginTop: '2rem', padding: '3rem', textAlign: 'center', background: 'var(--surface-color-medium)', borderRadius: 'var(--radius-lg)' }}>
             <MessageSquare size={48} style={{ color: 'var(--primary)', marginBottom: '1rem', opacity: 0.3 }} />
             <p style={{ color: 'var(--text-secondary)' }}>No active forum threads found for your courses.</p>
             <button onClick={() => alert("Discussion thread architecting started...")} className="action-button action-button-primary" style={{ marginTop: '1.5rem' }}>Create First Thread</button>
          </div>
        </section>
      )}
    </div>
  );
}
