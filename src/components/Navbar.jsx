import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Map, Kanban, Hexagon, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="nav-brand">
        <Hexagon className="brand-icon" size={28} />
        <span className="brand-text">Project Polis</span>
      </div>
      
      <div className="nav-links">
        <NavLink to="/home" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Home size={18} />
          <span>Home</span>
          {location.pathname === '/home' && (
            <motion.div layoutId="nav-indicator" className="active-indicator" />
          )}
        </NavLink>

        <NavLink to="/map" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Map size={18} />
          <span>Map View</span>
          {location.pathname === '/map' && (
            <motion.div layoutId="nav-indicator" className="active-indicator" />
          )}
        </NavLink>
        
        <NavLink to="/kanban" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Kanban size={18} />
          <span>Kanban View</span>
          {location.pathname === '/kanban' && (
            <motion.div layoutId="nav-indicator" className="active-indicator" />
          )}
        </NavLink>
      </div>
      
      <div className="nav-profile">
        <button className="btn-logout" onClick={handleLogout}>
          <LogOut size={16} />
          <span>Logout</span>
        </button>
        <div className="avatar"></div>
      </div>
    </nav>
  );
}
