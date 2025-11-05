import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Flower, 
  Home, 
  ShoppingCart, 
  Package, 
  Users, 
  CheckSquare, 
  BarChart3, 
  LogOut, 
  Sun, 
  Moon,
  Menu,
  X
} from 'lucide-react';
import './Navbar.css';

const Navbar = ({ onLogout, isDarkMode, toggleDarkMode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: Home, label: 'Ana Sayfa' },
    { path: '/sales', icon: ShoppingCart, label: 'Satış' },
    { path: '/inventory', icon: Package, label: 'Mal Durumu' },
    { path: '/customers', icon: Users, label: 'Müşteriler' },
    { path: '/todos', icon: CheckSquare, label: 'Yapılacaklar' },
    { path: '/reports', icon: BarChart3, label: 'Rapor' }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={`navbar ${isDarkMode ? 'dark' : ''}`}>
      <div className="navbar-content">
        {/* Logo */}
        <div className="navbar-brand">
          <Flower className="brand-icon" />
          <span className="brand-text">Asya Çiçekçilik</span>
        </div>

        {/* Mobile menu button */}
        <button 
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Menüyü aç/kapat"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation menu */}
        <div className={`navbar-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul className="navbar-nav">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <li key={item.path} className="nav-item">
                  <Link
                    to={item.path}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon className="nav-icon" />
                    <span className="nav-text">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Theme toggle and logout */}
          <div className="navbar-actions">
            <button
              className="theme-toggle-btn"
              onClick={toggleDarkMode}
              title={isDarkMode ? 'Açık moda geç' : 'Koyu moda geç'}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            <button
              className="logout-btn"
              onClick={onLogout}
              title="Çıkış yap"
            >
              <LogOut size={20} />
              <span className="logout-text">Çıkış</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;



