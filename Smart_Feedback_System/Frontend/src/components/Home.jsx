import React from 'react';

export default function Home({ courseCatalog, setView }) {
  return (
    <div className="card">
      <h2>Welcome</h2>
      <p className="small">
        This prototype supports UG (4-year) and PG (2-year) programs across departments.
        Students register by selecting level, department, and year; subjects are auto-populated
        from the course catalog. Faculty can register and manage subjects. Anonymous AI-analyzed
        feedback is available to faculty.
      </p>
      <div style={{ marginTop: 12 }} className="row">
        <button className="btn" onClick={() => setView('register-student')}>Register Student</button>
        <button className="btn" onClick={() => setView('register-teacher')}>Register Faculty</button>
        <button className="btn" onClick={() => setView('login')}>Login</button>
      </div>

      <div style={{ marginTop: 18 }}>
        <h3>Course Catalog Preview</h3>
        <div className="grid">
          <div className="card">
            <strong>UG Programs (4 years)</strong>
            <ul>
              {Object.keys(courseCatalog.UG).map(dep => <li key={dep}>{dep}</li>)}
            </ul>
          </div>
          <div className="card">
            <strong>PG Programs (2 years)</strong>
            <ul>
              {Object.keys(courseCatalog.PG).map(dep => <li key={dep}>{dep}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}