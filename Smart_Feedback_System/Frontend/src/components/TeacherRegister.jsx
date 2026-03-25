import React from 'react';
import { registerTeacherApi } from '../api'; // centralized API call

export default function TeacherRegister({ courseCatalog, setView }) {
  async function handleSubmit(e) {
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

    try {
      const resp = await registerTeacherApi(data); // call backend
      if (resp && resp.success) {
        alert(resp.message || 'Faculty registered successfully');
        f.reset();
        setView('login'); // redirect to login after registration
      } else {
        alert(resp.message || 'Faculty registration failed');
      }
    } catch (err) {
      console.error(err);
      alert('Error registering faculty');
    }
  }

  return (
    <div className="card">
      <h2>Faculty Registration</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid">
          <div>
            <label>Full Name *</label>
            <input name="name" required />

            <label>Email *</label>
            <input name="email" type="email" required />

            <label>Username *</label>
            <input name="username" required />

            <label>Password *</label>
            <input name="password" type="password" required />
          </div>

          <div>
            <label>Level *</label>
            <select name="level" required>
              <option value="">--Select Level--</option>
              <option value="UG">UG</option>
              <option value="PG">PG</option>
            </select>

            <label>Department *</label>
            <select name="department" required>
              <option value="">--Select Department--</option>
              {Object.keys(courseCatalog.UG).map(dep => (
                <option key={dep} value={dep}>{dep}</option>
              ))}
            </select>

            <label>Assign Subjects (Ctrl/Cmd+click to select multiple)</label>
            <select name="subjects" multiple size="6">
              {Object.keys(courseCatalog.UG)
                .flatMap(dep => Object.values(courseCatalog.UG[dep]))
                .flat()
                .filter((v, i, a) => a.indexOf(v) === i)
                .map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <p className="muted small">You can assign subjects you will teach.</p>
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <button className="btn" type="submit">Register Faculty</button>
          <button
            type="button"
            className="btn secondary"
            style={{ marginLeft: 8 }}
            onClick={() => setView('home')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}