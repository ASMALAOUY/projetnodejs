import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <Link to="/notes" className="logo">📝 Notes Collaboratives</Link>
        <nav>
          {user ? (
            <div className="user-nav">
              <span>Bonjour, {user.name}</span>
              <button onClick={handleLogout} className="btn-logout">Se déconnecter</button>
            </div>
          ) : (
            <div>
              <Link to="/login">Connexion</Link>
              <Link to="/register">Inscription</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;