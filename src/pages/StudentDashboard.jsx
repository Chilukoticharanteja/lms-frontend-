import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLMS } from '../context/LMSContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  BookOpen, Clock, CheckCircle, ChevronRight, 
  Download, FileText, Send, ArrowLeft, Target 
} from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { courses, assignments, submissions, materials, submitAssignment, enrollStudent, enrollments } = useLMS();
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  const [submissionBox, setSubmissionBox] = useState({});
  const studentName = user?.name || 'Student';
  const enrolledCourseIds = enrollments.map(e => e.course?.id).filter(Boolean);
  const availableCourses = courses.filter(c => c.status === 'PUBLISHED' && !enrolledCourseIds.includes(c.id));

  const handleSubmission = async (assignment) => {
     const data = submissionBox[assignment.id] || {};
     const content = data.text || '';
     const file = data.file || null;
     
     if(!content.trim() && !file) {
       alert("Please provide text or upload a document to submit.");
       return;
     }
     
     const courseTitle = assignment.course?.title || courses.find(c => c.id === assignment.course?.id)?.title || 'Unknown Course';
     const fileUrl = file ? URL.createObjectURL(file) : null;

     await submitAssignment({
        assignmentId: assignment.id,
        studentId: user?.id,
        content,
        fileName: file?.name,
        fileUrl,
     });
     
     setSubmissionBox({ ...submissionBox, [assignment.id]: { text: '', file: null } });
  };

  const myAssignments = assignments.filter(a => enrolledCourseIds.includes(a.course?.id));
  const myEnrolledCourses = courses.filter(c => enrolledCourseIds.includes(c.id));
  const completedAssignments = submissions.filter(s => (s.student?.name || s.studentName) === studentName && s.status === 'GRADED').length;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header Section */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="heading-gradient" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome back, {studentName.split(' ')[0]}!</h1>
          <p style={{ color: 'var(--text-secondary)' }}>You have {myAssignments.length} pending assignments this week.</p>
        </div>
      </header>

      {/* Stats Overview */}
      <div className="dashboard-grid">
        <div className="stat-card">
          <BookOpen className="stat-card-icon" size={48} />
          <span className="stat-card-label">Enrolled Courses</span>
          <span className="stat-card-value">{enrolledCourseIds.length}</span>
        </div>
        <div className="stat-card">
          <Clock className="stat-card-icon" size={48} />
          <span className="stat-card-label">Pending Tasks</span>
          <span className="stat-card-value">{myAssignments.length - submissions.filter(s => s.studentName === user?.name).length}</span>
        </div>
        <div className="stat-card">
          <CheckCircle className="stat-card-icon" size={48} />
          <span className="stat-card-label">Assignments Graded</span>
          <span className="stat-card-value">{completedAssignments}</span>
        </div>
        <div className="stat-card">
          <Target className="stat-card-icon" size={48} />
          <span className="stat-card-label">Avg. Performance</span>
          <span className="stat-card-value">85%</span>
        </div>
      </div>

      {path === '/student' && (
        <>
          {/* My Courses Section */}
          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>My Learning Path</h2>
              <button onClick={() => alert("Redirecting to full Course Catalogue...")} className="action-button action-button-ghost">View All</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {myEnrolledCourses.map(course => (
                <div key={course.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid var(--border-color)', transition: 'all 0.3s' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'var(--surface-color-heavy)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                      <BookOpen size={24} />
                    </div>
                    <span className="badge badge-published">Active</span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{course.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Instructor: {course.instructor?.name || 'TBA'}</p>
                  </div>
                  <div style={{ marginTop: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                      <span>Course Progress</span>
                      <span>{course.id === 1 ? '65%' : '0%'}</span>
                    </div>
                    <div style={{ height: '6px', width: '100%', background: 'var(--surface-color-heavy)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{ width: course.id === 1 ? '65%' : '0%', height: '100%', background: 'var(--primary)', borderRadius: 'var(--radius-full)' }}></div>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigate(`/student/course/${course.id}`)} 
                    className="action-button action-button-primary" 
                    style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}
                  >
                    Continue Learning <ChevronRight size={18} />
                  </button>
                </div>
              ))}
              {enrolledCourseIds.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No active enrollments found.</p>}
            </div>
          </section>
          
          {/* Catalogue Quick View */}
          <section>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem' }}>Explore New Topics</h2>
            <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem' }} className="dashboard-content-area">
               {availableCourses.map(course => (
                  <div key={course.id} className="glass-panel" style={{ minWidth: '300px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h4 style={{ fontSize: '1.125rem' }}>{course.title}</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', flex: 1 }}>{course.instructor?.name || 'TBA'} • {course.studentCount || 0} Learners</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Status: {course.status || 'PENDING_REVIEW'}</p>
                    <button 
                      onClick={() => {
                        if (!user?.id) {
                          alert('Please log in first');
                          return;
                        }
                        enrollStudent(course.id, user.id);
                      }}
                      className="action-button action-button-primary"
                      style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}
                    >
                      Enroll Now
                    </button>
                  </div>
               ))}
               {availableCourses.length === 0 && (
                 <p style={{ color: 'var(--text-muted)' }}>No approved courses are available for enrollment right now.</p>
               )}
            </div>
          </section>
        </>
      )}

      {/* Interior Course View */}
      {path.startsWith('/student/course/') && (
        <section className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
          {(() => {
             const currentCourseId = Number(path.split('/').pop());
             const course = courses.find(c => c.id === currentCourseId);
             if(!course) return <p>Course not found.</p>;
             if (course.status !== 'PUBLISHED') {
               return (
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                   <button 
                     onClick={() => navigate('/student')} 
                     className="action-button action-button-ghost"
                     style={{ alignSelf: 'flex-start' }}
                   >
                     <ArrowLeft size={18} /> Back to Dashboard
                   </button>
                   <div style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                     <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Course Pending Review</h2>
                     <p>This course is not yet approved for student access. Once the creator or reviewer approves it, it will be available for enrollment and detail access.</p>
                   </div>
                 </div>
               );
             }
             const isEnrolled = enrolledCourseIds.includes(currentCourseId);
             const courseMaterials = materials.filter(m => m.course?.id === currentCourseId);

             return (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <button 
                    onClick={() => navigate('/student')} 
                    className="action-button action-button-ghost"
                    style={{ alignSelf: 'flex-start' }}
                  >
                    <ArrowLeft size={18} /> Back to Dashboard
                  </button>

                  <div>
                    <h2 className="heading-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{course.title}</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Welcome to the course modules for {course.title}.</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
                      Approved and published courses can be enrolled by students. This course has been reviewed and is available for access.
                    </p>
                  </div>

                  {!isEnrolled && (
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <div style={{ flex: '1 1 320px', minWidth: 0, background: 'var(--surface-color-heavy)', borderRadius: 'var(--radius-xl)', padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '0.75rem' }}>Enroll to access course details</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>You are not enrolled in this course yet. Enroll now to unlock the course materials and assignments.</p>
                        <button onClick={() => enrollStudent(course.id, user.id)} className="action-button action-button-primary" style={{ width: '100%', justifyContent: 'center' }}>
                          Enroll in Course
                        </button>
                      </div>
                    </div>
                  )}

                  {isEnrolled && (
                    <div className="data-table-container">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Format</th>
                            <th>Resource Title</th>
                            <th>Filename</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {courseMaterials.map(mat => (
                            <tr key={mat.id}>
                              <td><span className={`badge ${mat.type === 'PDF' ? 'badge-published' : 'badge-pending'}`}>{mat.type}</span></td>
                              <td style={{ fontWeight: 500 }}>{mat.title}</td>
                              <td style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{mat.fileName || 'External Link'}</td>
                              <td style={{ textAlign: 'right' }}>
                                {mat.fileUrl && (
                                  <a href={mat.fileUrl} target="_blank" rel="noreferrer" className="action-button action-button-ghost" style={{ padding: '0.4rem 0.8rem' }}>
                                    <Download size={16} /> Open
                                  </a>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {courseMaterials.length === 0 && (
                        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                          No materials available for this course yet.
                        </div>
                      )}
                    </div>
                  )}
               </div>
             )
          })()}
        </section>
      )}

      {path === '/student/assignments' && (
        <section className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '2rem' }}>Upcoming Assignments</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
             {myAssignments.map((assignment) => {
               const courseName = courses.find(c => c.id === assignment.course?.id)?.title || assignment.course?.title;
const mySubmission = submissions.find(s => (s.assignment?.id === assignment.id || s.assignmentId === assignment.id) && (s.student?.name || s.studentName) === studentName);
               const boxData = submissionBox[assignment.id] || {};
               
               return (
                 <div key={assignment.id} className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--primary)', background: 'var(--surface-color-medium)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                      <div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>{courseName}</span>
                        <h4 style={{ fontSize: '1.25rem', marginTop: '0.25rem' }}>{assignment.title}</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Due: {assignment.dueDate}</p>
                      </div>
                      {mySubmission && (
                        <span className={`badge ${mySubmission.status === 'GRADED' ? 'badge-published' : 'badge-pending'}`}>
                          {mySubmission.status === 'GRADED' ? 'Graded' : 'Submitted'}
                        </span>
                      )}
                    </div>
                     
                    {mySubmission ? (
                       <div style={{ marginTop: '1.5rem', padding: '1.5rem', background: 'var(--surface-color-heavy)', borderRadius: 'var(--radius-md)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                            <FileText size={20} className="text-primary" />
                            <span style={{ fontWeight: 600 }}>Your Submission</span>
                          </div>
                          {mySubmission.content && <p style={{ fontStyle: 'italic', marginBottom: '1rem', color: 'var(--text-secondary)' }}>"{mySubmission.content}"</p>}
                          {mySubmission.fileUrl && (
                             <a href={mySubmission.fileUrl} target="_blank" rel="noreferrer" className="action-button action-button-ghost" style={{ fontSize: '0.8rem' }}>
                               Attached: {mySubmission.fileName}
                             </a>
                          )}
                          {mySubmission.status === 'GRADED' && (
                             <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                               <span style={{ fontWeight: 600 }}>Final Grade</span>
                               <span style={{ color: 'var(--success)', fontWeight: 700, fontSize: '1.5rem' }}>{mySubmission.grade}%</span>
                             </div>
                          )}
                       </div>
                    ) : (
                       <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                          <textarea 
                            rows={4} 
                            value={boxData.text || ''}
                            onChange={e => setSubmissionBox({...submissionBox, [assignment.id]: { ...boxData, text: e.target.value }})}
                            placeholder="Type your response here..."
                            style={{ 
                              padding: '1rem', 
                              background: 'var(--surface-color-light)', 
                              border: '1px solid var(--border-color)', 
                              borderRadius: 'var(--radius-md)', 
                              color: 'white', 
                              resize: 'vertical',
                              fontSize: '0.95rem'
                            }}
                          />
                          
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                              <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Attach supplementary files</label>
                              <input 
                                type="file" 
                                onChange={e => setSubmissionBox({...submissionBox, [assignment.id]: { ...boxData, file: e.target.files[0] }})}
                                style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }} 
                              />
                            </div>
                            <button onClick={() => handleSubmission(assignment)} className="action-button action-button-primary">
                              Submit Assignment <Send size={18} />
                            </button>
                          </div>
                       </div>
                    )}
                 </div>
               )
             })}
             {myAssignments.length === 0 && <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No assignments assigned yet.</p>}
          </div>
        </section>
      )}

      {path === '/student/progress' && (
        <section className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '2rem' }}>Course Progress Overview</h2>
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Course Name</th>
                  <th>Status</th>
                  <th>Completion Rate</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {myEnrolledCourses.map(course => (
                  <tr key={course.id}>
                    <td style={{ fontWeight: 600 }}>{course.title}</td>
                    <td><span className="badge badge-published">On Track</span></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ height: '6px', width: '100px', background: 'var(--surface-color-heavy)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                          <div style={{ width: course.id === 1 ? '65%' : '0%', height: '100%', background: 'var(--primary)' }}></div>
                        </div>
                        <span style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: 600 }}>{course.id === 1 ? '65%' : '0%'}</span>
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="action-button action-button-ghost" onClick={() => navigate(`/student/course/${course.id}`)}>Review Modules</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
