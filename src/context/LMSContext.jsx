import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from './AuthContext';

const LMSContext = createContext();

export function LMSProvider({ children }) {
  const { user } = useAuth();

  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [drafts, setDrafts] = useState([
    { id: 1, title: 'CSS Grid Mastery', status: 'draft', lastEdited: '2 hours ago' },
    { id: 2, title: 'State Management Overview', status: 'review', lastEdited: '1 day ago' }
  ]);
  const [materials, setMaterials] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  const loadUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data || []);
    } catch (error) {
      console.error('Failed to load users', error);
    }
  };

  const loadCourses = async () => {
    try {
      const response = await api.get('/courses');
      setCourses(response.data || []);
    } catch (error) {
      console.error('Failed to load courses', error);
    }
  };

  const loadAssignments = async () => {
    try {
      const response = await api.get('/assignments');
      setAssignments(response.data || []);
    } catch (error) {
      console.error('Failed to load assignments', error);
    }
  };

  const loadMaterials = async () => {
    try {
      const response = await api.get('/materials');
      setMaterials(response.data || []);
    } catch (error) {
      console.error('Failed to load materials', error);
    }
  };

  const loadSubmissions = async () => {
    try {
      const response = await api.get('/submissions');
      setSubmissions(response.data || []);
    } catch (error) {
      console.error('Failed to load submissions', error);
    }
  };

  const loadEnrollments = async (studentId) => {
    if (!studentId) return;
    try {
      const response = await api.get(`/enrollments/student/${studentId}`);
      setEnrollments(response.data || []);
    } catch (error) {
      console.error('Failed to load enrollments', error);
    }
  };

  const loadAllData = async () => {
    await Promise.all([loadUsers(), loadCourses(), loadAssignments(), loadMaterials(), loadSubmissions()]);
  };

  useEffect(() => {
    loadAllData();
  }, []);

  useEffect(() => {
    if (user?.id) {
      loadEnrollments(user.id);
    }
  }, [user?.id]);

  const createCourse = async (course) => {
    try {
      const payload = {
        title: course.title,
        description: course.description,
        category: course.category,
        instructor: { id: course.instructorId }
      };
      const response = await api.post('/courses', payload);
      setCourses(prev => [...prev, response.data]);
      return response.data;
    } catch (error) {
      console.error('Failed to create course', error);
      throw error;
    }
  };

  const approveCourse = async (courseId) => {
    try {
      await api.post(`/courses/${courseId}/approve`);
      await loadCourses();
    } catch (error) {
      console.error('Failed to approve course', error);
    }
  };

  const createAssignment = async (assignment) => {
    try {
      const payload = {
        title: assignment.title,
        description: assignment.description || '',
        dueDate: assignment.dueDate,
        course: { id: assignment.courseId }
      };
      const response = await api.post('/assignments', payload);
      setAssignments(prev => [...prev, response.data]);
      return response.data;
    } catch (error) {
      console.error('Failed to create assignment', error);
      throw error;
    }
  };

  const submitAssignment = async (submission) => {
    try {
      const payload = {
        assignment: { id: submission.assignmentId },
        student: { id: submission.studentId },
        content: submission.content,
        fileUrl: submission.fileUrl,
        fileName: submission.fileName,
        status: 'PENDING'
      };
      const response = await api.post('/submissions', payload);
      setSubmissions(prev => [...prev, response.data]);
      return response.data;
    } catch (error) {
      console.error('Failed to submit assignment', error);
      throw error;
    }
  };

  const gradeSubmission = async (submissionId, grade) => {
    try {
      await api.post(`/submissions/${submissionId}/grade`, null, { params: { grade } });
      setSubmissions(prev => prev.map(s => s.id === submissionId ? { ...s, grade, status: 'GRADED' } : s));
    } catch (error) {
      console.error('Failed to grade submission', error);
      throw error;
    }
  };

  const createDraft = (draft) => {
    setDrafts(prev => [...prev, { ...draft, id: Date.now(), lastEdited: 'Just now' }]);
  };

  const addMaterial = async (material) => {
    try {
      const payload = {
        title: material.title,
        type: material.type,
        fileUrl: material.fileUrl,
        fileName: material.fileName,
        course: { id: material.courseId }
      };
      const response = await api.post('/materials', payload);
      setMaterials(prev => [...prev, response.data]);
      return response.data;
    } catch (error) {
      console.error('Failed to add material', error);
      throw error;
    }
  };

  const deleteUser = async (userId) => {
    try {
      await api.delete(`/users/${userId}`);
      setUsers(prev => prev.filter(u => u.id !== userId));
    } catch (error) {
      console.error('Failed to delete user', error);
    }
  };

  const deleteCourse = async (courseId) => {
    try {
      await api.delete(`/courses/${courseId}`);
      setCourses(prev => prev.filter(c => c.id !== courseId));
    } catch (error) {
      console.error('Failed to delete course', error);
    }
  };

  const updateUserRole = async (userId, role) => {
    try {
      const existing = users.find(u => u.id === userId);
      if (!existing) return;
      const payload = { ...existing, role };
      const response = await api.put(`/users/${userId}`, payload);
      setUsers(prev => prev.map(u => u.id === userId ? response.data : u));
    } catch (error) {
      console.error('Failed to update user role', error);
    }
  };

  const provisionUser = async (name, email, role) => {
    try {
      const password = 'Welcome@123';
      const payload = { name, email, password, role };
      const response = await api.post('/users', payload);
      setUsers(prev => [...prev, response.data]);
      return response.data;
    } catch (error) {
      console.error('Failed to provision user', error);
      throw error;
    }
  };

  const enrollStudent = async (courseId, studentId) => {
    if (!courseId || !studentId) return;
    try {
      const response = await api.post(`/courses/${courseId}/enroll/${studentId}`);
      if (response.status === 200) {
        await loadEnrollments(studentId);
        await loadCourses();
        await loadAssignments();
      }
    } catch (error) {
      console.error('Failed to enroll student', error);
      alert('Unable to enroll. The course must be approved before students can join.');
    }
  };

  return (
    <LMSContext.Provider value={{
      courses,
      users,
      drafts,
      assignments,
      submissions,
      materials,
      enrollments,
      createCourse,
      approveCourse,
      createDraft,
      addMaterial,
      deleteUser,
      deleteCourse,
      updateUserRole,
      createAssignment,
      submitAssignment,
      gradeSubmission,
      provisionUser,
      enrollStudent,
      loadAllData
    }}>
      {children}
    </LMSContext.Provider>
  );
}

export function useLMS() {
  return useContext(LMSContext);
}
