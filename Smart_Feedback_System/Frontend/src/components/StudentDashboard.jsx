import React, { useEffect, useState } from 'react';
import { getStudentDashboard, submitFeedbackApi } from '../api';

export default function StudentDashboard({ auth, todaysSchedule, setView }) {
  const [studentData, setStudentData] = useState(auth.user);

  // Fetch dashboard data from backend
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getStudentDashboard();
        setStudentData(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchData();
  }, []);

  async function handleFeedback(e) {
    e.preventDefault();
    const f = e.target;
    const subject = f.subject.value;
    const text = f.text.value.trim();
    const rating = f.rating.value;

    try {
      const resp = await submitFeedbackApi({ subject, text, rating });
      alert(resp.message || 'Feedback submitted');
      f.reset();
    } catch (err) {
      alert('Error submitting feedback');
    }
  }

  return (
    <div>
      <div className="card">
        <h2>Student Dashboard</h2>
        <div className="grid">
          <div>
            <p><strong>Name:</strong> {studentData?.name}</p>
            <p><strong>Roll:</strong> {studentData?.roll}</p>
            <p><strong>Email:</strong> {studentData?.email}</p>
            <p><strong>Level:</strong> {studentData?.level} &nbsp; <strong>Dept:</strong> {studentData?.department}</p>
            <p><strong>Year:</strong> {studentData?.year} &nbsp; <strong>Section:</strong> {studentData?.section}</p>
            <p><strong>Academic Year:</strong> {studentData?.academicYear}</p>
          </div>

          <div>
            <p><strong>Subjects / Course Details</strong></p>
            <ul>{(studentData?.subjects || []).map(s => <li key={s}>{s}</li>)}</ul>

            <p className="small"><strong>Today's Schedule</strong></p>
            <ul>{todaysSchedule(studentData?.subjects || []).map((it,i) => <li key={i}>{it.time} — {it.subject}</li>)}</ul>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Attendance Tracking</h3>
        <table>
          <thead><tr><th>Subject</th><th>Attendance (%)</th></tr></thead>
          <tbody>
            {(studentData?.attendance && Object.keys(studentData.attendance).length)
              ? Object.entries(studentData.attendance).map(([sub,val]) => (
                  <tr key={sub}><td>{sub}</td><td>{val}%</td></tr>
                ))
              : <tr><td colSpan="2" className="muted">No attendance data</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Exam Results & Schedule</h3>
        <p className="muted small">Demo exam schedule and results are shown here.</p>
        <table>
          <thead><tr><th>Subject</th><th>Date</th><th>Result</th></tr></thead>
          <tbody>
            {(studentData?.subjects || []).map((s,i) => (
              <tr key={s}>
                <td>{s}</td>
                <td>{new Date(Date.now() + (i+5)*24*3600*1000).toLocaleDateString()}</td>
                <td>Pending</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Submit Anonymous Feedback</h3>
        <form onSubmit={handleFeedback}>
          <label>Subject</label>
          <select name="subject" required>
            {(studentData?.subjects || []).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <label>Feedback</label>
          <textarea name="text" placeholder="Write your feedback (anonymous)..." required></textarea>
          <label>Rating (1-5)</label>
          <input name="rating" type="number" min="1" max="5" defaultValue="5" required />
          <div style={{marginTop:12}}>
            <button className="btn" type="submit">Submit Feedback</button>
            <button className="btn secondary" type="button" style={{marginLeft:8}} onClick={() => setView('home')}>Back</button>
          </div>
        </form>
      </div>
    </div>
  );
}