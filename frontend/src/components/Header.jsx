import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate('/login');
  };

  return (
    <header style={{ background: '#111', color: '#fff', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1 style={{ color: '#ff4d6d' }}>FashionHub</h1>
      <nav>
        <Link style={{ color: '#fff', marginLeft: '20px', textDecoration: 'none' }} to="/home">Home</Link>
        <Link style={{ color: '#fff', marginLeft: '20px', textDecoration: 'none' }} to="/shop">Shop</Link>
        <Link style={{ color: '#fff', marginLeft: '20px', textDecoration: 'none' }} to="/cart">Cart</Link>

        {user ? (
          <>
            <Link style={{ color: '#fff', marginLeft: '20px', textDecoration: 'none' }} to="/profile">Profile</Link>
            <a href="#" onClick={handleLogout} style={{ color: '#fff', marginLeft: '20px', textDecoration: 'none' }}>Logout</a>
          </>
        ) : (
          <Link style={{ color: '#fff', marginLeft: '20px', textDecoration: 'none' }} to="/login">Login</Link>
        )}

        <Link style={{ color: '#fff', marginLeft: '20px', textDecoration: 'none' }} to="/admin">Admin</Link>
      </nav>
    </header>
  );
};

export default Header;
