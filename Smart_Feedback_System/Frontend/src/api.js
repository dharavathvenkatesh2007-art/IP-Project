const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/* ---------- STUDENT ---------- */
export const registerStudent = async (studentData) => {
  const res = await fetch(`${API_URL}/api/students/register`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify(studentData)
  });
  return res.json();
};

export const getStudentDashboard = async () => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/api/students/dashboard`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

/* ---------- FACULTY ---------- */
export const registerTeacherApi = async (teacherData) => {
  const res = await fetch(`${API_URL}/api/teachers/register`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify(teacherData)
  });
  return res.json();
};

export const getTeacherDashboard = async () => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/api/teachers/dashboard`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const markAttendanceApi = async (subject) => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/api/teachers/attendance`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ subject })
  });
  return res.json();
};

export const addSubjectApi = async (subject) => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/api/teachers/add-subject`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ subject })
  });
  return res.json();
};

export const removeSubjectApi = async (subject) => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/api/teachers/remove-subject`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ subject })
  });
  return res.json();
};

/* ---------- AUTH ---------- */
export const loginApi = async (identifier, password, role) => {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify({ identifier, password, role })
  });
  return res.json();
};

/* ---------- FEEDBACK ---------- */
export const submitFeedbackApi = async (feedbackData) => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/api/feedback`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(feedbackData)
  });
  return res.json();
};