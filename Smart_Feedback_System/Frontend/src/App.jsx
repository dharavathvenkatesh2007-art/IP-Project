import React, { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import StudentRegister from './components/StudentRegister';
import TeacherRegister from './components/TeacherRegister';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import './index.css';

export default function App() {
  // Course catalog (shortened for brevity, expand as needed)
  const courseCatalog = {
    UG: {
      CSE: {
        "Year 1": ["Programming I", "Mathematics I", "Physics", "Engineering Drawing"],
        "Year 2": ["Data Structures", "Discrete Math", "Digital Logic", "OOP"],
        "Year 3": ["Algorithms", "Operating Systems", "DBMS", "Computer Networks"],
        "Year 4": ["AI", "Machine Learning", "Software Engineering", "Project"]
      },
      AI: {
        "Year 1": ["Programming I", "Mathematics I", "Physics", "Intro to AI"],
        "Year 2": ["Data Structures", "Probability", "Linear Algebra", "OOP"],
        "Year 3": ["Machine Learning I", "Neural Networks", "NLP", "AI Lab"],
        "Year 4": ["Advanced ML", "Reinforcement Learning", "AI Ethics", "Project"]
      }
      // … add other departments
    },
    PG: {
      CSE: {
        "Year 1": ["Advanced Algorithms", "Distributed Systems", "Research Methods"],
        "Year 2": ["Advanced ML", "Thesis", "Elective"]
      }
      // … add other PG departments
    }
  };

  // State
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [attendanceCounts, setAttendanceCounts] = useState({});
  const [view, setView] = useState('home');
  const [auth, setAuth] = useState({ loggedIn: false, role: null, user: null });

  // Sentiment analyzer
  function analyzeSentiment(text) {
    const t = text.toLowerCase();
    if (t.includes('good') || t.includes('excellent') || t.includes('helpful') || t.includes('great')) return 'positive';
    if (t.includes('bad') || t.includes('poor') || t.includes('boring') || t.includes('terrible')) return 'negative';
    return 'neutral';
  }

  // Registration handlers
  function registerStudent(e) {
    e.preventDefault();
    const f = e.target;
    const data = {
      name: f.name.value.trim(),
      email: f.email.value.trim(),
      roll: f.roll.value.trim(),
      password: f.password.value,
      level: f.level.value,
      department: f.department.value,
      year: f.year.value,
      section: f.section.value || 'A',
      academicYear: f.academicYear.value || '2025-2026',
      subjects: []
    };
    if (!data.name || !data.email || !data.roll || !data.password || !data.level || !data.department || !data.year) {
      alert('Please fill required fields.');
      return;
    }
    const subjects = courseCatalog[data.level]?.[data.department]?.[data.year] || [];
    data.subjects = subjects.slice();
    const attendance = {};
    data.subjects.forEach(s => attendance[s] = 0);
    data.attendance = attendance;
    setStudents(prev => [...prev, data]);
    alert('Student registered. Subjects auto-populated from course catalog.');
    f.reset();
    setView('login');
  }

  function registerTeacher(e) {
    e.preventDefault();
    const f = e.target;
    const data = {
      name: f.name.value.trim(),
      email: f.email.value.trim(),
      username: f.username.value.trim(),
      password: f.password.value,
      department: f.department.value,
      level: f.level.value,
      subjects: Array.from(f.subjects.selectedOptions).map(o => o.value)
    };
    if (!data.name || !data.email || !data.username || !data.password || !data.department || !data.level) {
      alert('Please fill required fields.');
      return;
    }
    setTeachers(prev => [...prev, data]);
    alert('Faculty registered.');
    f.reset();
    setView('login');
  }

  // Login
  function handleLogin(e) {
    e.preventDefault();
    const f = e.target;
    const role = f.role.value;
    const id = f.identifier.value.trim();
    const pwd = f.password.value;

    if (role === 'student') {
  const user = students.find(s => (s.email === identifier || s.roll === identifier) && s.password === password);
  if (!user) { alert('Invalid student credentials'); return; }
  setAuth({ loggedIn: true, role: 'student', user });
  setView('Studentdashboard');
}else if (role === 'teacher') {
      const user = teachers.find(t => (t.email === id || t.username === id) && t.password === pwd);
      if (!user) { alert('Invalid faculty credentials'); return; }
      const { password, ...userWithoutPassword } = user;
      setAuth({ loggedIn: true, role: 'teacher', user: userWithoutPassword });
      setView('Teacherdashboard');   // ✅ redirect to teacher dashboard
    }
    f.reset();
  }

  function logout() {
    setAuth({ loggedIn: false, role: null, user: null });
    setView('home');
  }

  // Feedback
  function submitFeedback(e) {
    e.preventDefault();
    const f = e.target;
    const subject = f.subject.value;
    const text = f.text.value.trim();
    const rating = f.rating.value;
    if (!subject || !text) { alert('Fill feedback'); return; }
    const sentiment = analyzeSentiment(text);
    setFeedbacks(prev => [...prev, { subject, text, rating, sentiment, timestamp: new Date().toISOString() }]);
    alert('Feedback submitted anonymously.');
    f.reset();
  }

  // Attendance
  function markAttendance(subject) {
    setAttendanceCounts(prev => ({ ...prev, [subject]: (prev[subject] || 0) + 1 }));
    setStudents(prev => prev.map(s => {
      if (s.subjects && s.subjects.includes(subject)) {
        const att = { ...(s.attendance || {}) };
        att[subject] = (att[subject] || 0) + 1;
        return { ...s, attendance: att };
      }
      return s;
    }));
    alert(`Attendance marked for ${subject}`);
  }

  // Teacher subject management
  function addSubjectForTeacher(subject) {
    setTeachers(prev => prev.map(t => {
      if (t.username === auth.user.username) {
        if (!t.subjects.includes(subject)) t.subjects.push(subject);
        return { ...t };
      }
      return t;
    }));
    setAuth(a => ({ ...a, user: { ...a.user, subjects: [...new Set([...(a.user.subjects || []), subject])] } }));
  }

  function removeSubjectForTeacher(subject) {
    setTeachers(prev => prev.map(t => {
      if (t.username === auth.user.username) {
        t.subjects = t.subjects.filter(s => s !== subject);
        return { ...t };
      }
      return t;
    }));
    setAuth(a => ({ ...a, user: { ...a.user, subjects: (a.user.subjects || []).filter(s => s !== subject) } }));
  }

  // Schedule helper
  function todaysSchedule(subjects) {
    const times = ["9:00 AM","11:00 AM","1:00 PM","3:00 PM","5:00 PM"];
    return (subjects || []).map((s,i) => ({ subject:s, time: times[i % times.length] }));
  }

 // Render
return (
  <div className="wrap">
    {/* Header */}
    <Header auth={auth} setView={setView} logout={logout} />

    {/* Home */}
    {view === 'home' && (
      <Home courseCatalog={courseCatalog} setView={setView} />
    )}

    {/* Student Registration */}
    {view === 'register-student' && (
      <StudentRegister
        registerStudent={registerStudent}
        courseCatalog={courseCatalog}
        setView={setView}
      />
    )}

    {/* Teacher Registration */}
    {view === 'register-teacher' && (
      <TeacherRegister
        registerTeacher={registerTeacher}
        courseCatalog={courseCatalog}
        setView={setView}
      />
    )}

    {/* Login */}
    {view === 'login' && (
      <Login handleLogin={handleLogin} setView={setView} />
    )}

    {/* Student Dashboard */}
    {view === 'student-dashboard' && auth.loggedIn && (
      <StudentDashboard
        auth={auth}
        todaysSchedule={todaysSchedule}
        submitFeedback={submitFeedback}
        setView={setView}
      />
    )}

    {/* Teacher Dashboard */}
    {view === 'teacher-dashboard' && auth.loggedIn && (
      <TeacherDashboard
        auth={auth}
        attendanceCounts={attendanceCounts}
        markAttendance={markAttendance}
        removeSubjectForTeacher={removeSubjectForTeacher}
        addSubjectForTeacher={addSubjectForTeacher}
        feedbacks={feedbacks}
      />
    )}
  </div>
);
}