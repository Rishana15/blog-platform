import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav>
      <Link to="/" className="brand">Blog<span>Space</span></Link>
      <div className="nav-links">
        {user ? (
          <>
            <span className="user-greeting">{user.username}</span>
            <Link to="/create" className="write-btn" style={{padding:'6px 16px', fontSize:13}}>+ Write</Link>
            <button onClick={() => { logout(); navigate('/'); }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
