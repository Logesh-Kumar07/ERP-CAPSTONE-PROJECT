import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Bell, UserCircle } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <header className="navbar">
      <div className="navbar-search">
        {/* Placeholder for search or breadcrumbs */}
        <span className="welcome-text">Welcome back, {user.name}</span>
      </div>
      
      <div className="navbar-actions">
        <button className="btn-icon header-btn">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>
        
        <div className="user-profile">
          <UserCircle size={32} className="profile-icon" />
          <div className="profile-info">
            <span className="profile-name">{user.name}</span>
            <span className="profile-role">{user.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
