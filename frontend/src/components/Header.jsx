import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header style={{
      background: 'var(--primary)',
      color: 'white',
      padding: '16px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <Link to="/" style={{ color: 'white', fontSize: '22px', fontWeight: 'bold', textDecoration: 'none' }}>
        🛍️ Rosé & Co.
      </Link>

      <nav style={{ display: 'flex', gap: '18px', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>

        {user ? (
          <>
            <Link to="/admin" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
            <span style={{ fontSize: '14px', opacity: 0.9 }}>Hi, {user.name}</span>
            <button onClick={handleLogout} className="btn-primary" style={{ background: 'var(--secondary)', color: 'var(--primary)' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" className="btn-primary" style={{ background: 'var(--secondary)', color: 'var(--primary)', textDecoration: 'none' }}>
              Register
            </Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;