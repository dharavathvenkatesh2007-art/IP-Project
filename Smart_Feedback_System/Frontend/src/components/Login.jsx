import React from 'react';
import { loginApi } from '../api';

export default function Login({ setAuth, setView }) {
  async function handleSubmit(e) {
    e.preventDefault();
    const f = e.target;
    const role = f.role.value;
    const identifier = f.identifier.value.trim();
    const password = f.password.value;

    try {
      const resp = await loginApi(identifier, password, role);
      if (resp.token && resp.user) {
        localStorage.setItem('token', resp.token);

        // Save auth state
        setAuth({ loggedIn: true, role, user: resp.user });

        // ✅ Redirect based on role
        if (role === 'student') {
          setView('student-dashboard');
        } else if (role === 'teacher') {
          setView('teacher-dashboard');
        }
      } else {
        alert(resp.message || 'Login failed');
      }
    } catch (err) {
      alert('Error logging in');
    }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Role</label>
        <select name="role" required>
          <option value="">--Select Role--</option>
          <option value="student">Student</option>
          <option value="teacher">Faculty</option>
        </select>

        <label>Email / Username / Roll</label>
        <input
          name="identifier"
          placeholder="Students: email or roll. Faculty: email or username"
          required
        />

        <label>Password</label>
        <input name="password" type="password" required />

        <div style={{ marginTop: 12 }}>
          <button className="btn" type="submit"
           onClick={() => setView('login')}
            >Login</button>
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
      <p className="small muted" style={{ marginTop: 10 }}>
        Use the credentials you registered with.
      </p>
    </div>
  );
}