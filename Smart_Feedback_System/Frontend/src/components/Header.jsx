import React from 'react';

export default function Header({ auth, setView, logout }) {
  return (
    <header>
      <h1>AI-ENHANCED SMART FEEDBACK SYSTEM</h1>
      <div className="nav">
        <button className="btn" onClick={() => setView('home')}>Home</button>
        <button className="btn secondary" onClick={() => setView('register-student')}>Student Register</button>
        <button className="btn secondary" onClick={() => setView('register-teacher')}>Faculty Register</button>
        <button className="btn" onClick={() => setView('login')}>Login</button>
        {auth.loggedIn && <button className="btn" onClick={logout}>Logout</button>}
      </div>
    </header>
  );
}