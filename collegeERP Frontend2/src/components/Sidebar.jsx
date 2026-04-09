import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, BookOpen, 
  CheckSquare, FileSpreadsheet, Settings, LogOut 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const navItems = {
  admin: [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Students', path: '/admin/students', icon: Users },
    { name: 'Faculty', path: '/admin/faculty', icon: BookOpen },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ],
  faculty: [
    { name: 'Dashboard', path: '/faculty', icon: LayoutDashboard },
    { name: 'My Classes', path: '/faculty/classes', icon: BookOpen },
    { name: 'Attendance', path: '/faculty/attendance', icon: CheckSquare },
    { name: 'Upload Marks', path: '/faculty/marks', icon: FileSpreadsheet },
  ],
  student: [
    { name: 'Dashboard', path: '/student', icon: LayoutDashboard },
    { name: 'My Attendance', path: '/student/attendance', icon: CheckSquare },
    { name: 'Results', path: '/student/results', icon: FileSpreadsheet },
  ]
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  const links = navItems[user.role] || [];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">C</div>
        <h2>EduCore ERP</h2>
      </div>
      
      <nav className="sidebar-nav">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button className="btn btn-ghost logout-btn" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
