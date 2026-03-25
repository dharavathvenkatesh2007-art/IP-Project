import React from 'react';
import { registerStudent } from '../api'; // centralized API calls

export default function StudentRegister({ courseCatalog, setView }) {
  async function handleSubmit(e) {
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
      academicYear: f.academicYear.value || '2025-2026'
    };

    const resp = await registerStudent(data); // call backend
    alert(resp.message || 'Student registered');
    f.reset();
    setView('login');
  }

  return (
    <div className="card">
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid">
          <div>
            <label>Full Name *</label>
            <input name="name" required />
            <label>Email *</label>
            <input name="email" type="email" required />
            <label>Roll Number *</label>
            <input name="roll" required />
            <label>Password *</label>
            <input name="password" type="password" required />
          </div>
          <div>
            <label>Level *</label>
            <select name="level" required onChange={(e) => {
              const level = e.target.value;
              const yearSelect = document.querySelector('select[name="year"]');
              if (yearSelect) {
                yearSelect.innerHTML = '';
                const years = level === 'UG' ? ["Year 1","Year 2","Year 3","Year 4"] : ["Year 1","Year 2"];
                years.forEach(y => {
                  const opt = document.createElement('option'); 
                  opt.value = y; 
                  opt.text = y; 
                  yearSelect.appendChild(opt);
                });
              }
            }}>
              <option value="">--Select Level--</option>
              <option value="UG">UG (4 years)</option>
              <option value="PG">PG (2 years)</option>
            </select>

            <label>Department *</label>
            <select name="department" required>
              <option value="">--Select Department--</option>
              {Object.keys(courseCatalog.UG).map(dep => (
                <option key={dep} value={dep}>{dep}</option>
              ))}
            </select>

            <label>Year *</label>
            <select name="year" required>
              <option value="">--Select Year--</option>
            </select>

            <label>Section</label>
            <input name="section" placeholder="e.g., CSE-A" />
            <label>Academic Year</label>
            <select name="academicYear">
              <option>2025-2026</option>
              <option>2024-2025</option>
              <option>2023-2024</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <button className="btn" type="submit">Register Student</button>
          <button type="button" className="btn secondary" style={{ marginLeft: 8 }} onClick={() => setView('home')}>Cancel</button>
        </div>
        <p className="muted small" style={{ marginTop: 8 }}>
          After registration, subjects for the chosen level/department/year are auto-populated into the student profile.
        </p>
      </form>
    </div>
  );
}