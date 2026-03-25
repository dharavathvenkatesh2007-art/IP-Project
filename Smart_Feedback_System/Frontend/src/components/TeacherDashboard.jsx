import React, { useEffect, useState } from 'react';
import { getTeacherDashboard, markAttendanceApi, addSubjectApi, removeSubjectApi } from '../api';

export default function TeacherDashboard({ auth }) {
  const [teacherData, setTeacherData] = useState(auth.user);
  const [attendanceCounts, setAttendanceCounts] = useState({});
  const [feedbacks, setFeedbacks] = useState([]);

  // Fetch dashboard data from backend
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getTeacherDashboard();
        setTeacherData(data.user);
        setFeedbacks(data.feedbacks || []);
        setAttendanceCounts(data.attendanceCounts || {});
      } catch (err) {
        console.error(err);
      }
    }
    fetchData();
  }, []);

  async function markAttendance(subject) {
    try {
      const resp = await markAttendanceApi(subject);
      alert(resp.message || `Attendance marked for ${subject}`);
      setAttendanceCounts(prev => ({ ...prev, [subject]: (prev[subject] || 0) + 1 }));
    } catch (err) {
      alert('Error marking attendance');
    }
  }

  async function addSubjectForTeacher(subject) {
    try {
      const resp = await addSubjectApi(subject);
      alert(resp.message || 'Subject added');
      setTeacherData(prev => ({ ...prev, subjects: [...(prev.subjects || []), subject] }));
    } catch (err) {
      alert('Error adding subject');
    }
  }

  async function removeSubjectForTeacher(subject) {
    try {
      const resp = await removeSubjectApi(subject);
      alert(resp.message || 'Subject removed');
      setTeacherData(prev => ({ ...prev, subjects: (prev.subjects || []).filter(s => s !== subject) }));
    } catch (err) {
      alert('Error removing subject');
    }
  }

  return (
    <div>
      <div className="card">
        <h2>Faculty Dashboard</h2>
        <p><strong>Name:</strong> {teacherData?.name}</p>
        <p><strong>Email:</strong> {teacherData?.email}</p>
        <p><strong>Department:</strong> {teacherData?.department} &nbsp; <strong>Level:</strong> {teacherData?.level}</p>

        <div style={{marginTop:12}}>
          <strong>Subjects Teaching</strong>
          <ul>
            {(teacherData?.subjects || []).map(s => (
              <li key={s} style={{marginBottom:8}}>
                {s}
                <button style={{marginLeft:10}} className="btn" onClick={() => markAttendance(s)}>Mark Attendance</button>
                <span style={{marginLeft:10}} className="muted">Count: {attendanceCounts[s] || 0}</span>
                <button style={{marginLeft:10}} className="btn secondary" onClick={() => removeSubjectForTeacher(s)}>Remove</button>
              </li>
            ))}
          </ul>

          <div style={{marginTop:12}}>
            <label>Add Subject from Catalog</label>
            <select id="add-subject-select">
              <option value="">--Select subject--</option>
              {/* In real app, populate from courseCatalog */}
              {['Programming I','Data Structures','Algorithms','AI','ML'].map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
            <button className="btn" style={{marginLeft:8}} onClick={() => {
              const sel = document.getElementById('add-subject-select');
              if (sel && sel.value) addSubjectForTeacher(sel.value);
            }}>Add</button>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Student Feedback (Anonymous) — AI Sentiment</h3>
        {feedbacks.filter(f => (teacherData?.subjects || []).includes(f.subject)).length === 0 ? (
          <p className="muted">No feedback yet for your subjects.</p>
        ) : (
          feedbacks.filter(f => (teacherData?.subjects || []).includes(f.subject)).map((f, idx) => (
            <div key={idx} className="feedback-box">
              <div className="muted small">{new Date(f.timestamp).toLocaleString()}</div>
              <p><strong>Subject:</strong> {f.subject}</p>
              <p><strong>Rating:</strong> {f.rating}</p>
              <p><strong>Feedback:</strong> {f.text}</p>
              <p className={f.sentiment}><strong>Sentiment:</strong> {f.sentiment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}