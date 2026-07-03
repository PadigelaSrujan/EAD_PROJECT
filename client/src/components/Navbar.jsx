import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX, FiLogIn, FiLogOut, FiGlobe } from 'react-icons/fi';
import { FaHeartbeat } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t, language, changeLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = user ? [
    { path: '/', label: t('home') },
    { path: '/dashboard', label: t('dashboard') },
    { path: '/health-calculator', label: t('health_calculator') },
    { path: '/diet-planner', label: t('diet_planner') },
    { path: '/workout-plans', label: t('workout_plans') },
    { path: '/progress', label: t('progress_tracker') },
    { path: '/profile', label: t('profile') },
  ] : [{ path: '/', label: t('home') }];

  const handleLogout = () => { logout(); navigate('/'); setMobileOpen(false); };
  const langs = [{ code: 'en', label: 'English' }, { code: 'hi', label: 'हिंदी' }, { code: 'te', label: 'తెలుగు' }];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
          <FaHeartbeat className="logo-icon" />
          <span>Health<span className="logo-accent">AI</span></span>
        </Link>

        <div className={`nav-links ${mobileOpen ? 'active' : ''}`}>
          {navLinks.map(link => (
            <Link key={link.path} to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}
          {user && (
            <Link to="/feedback" className={`nav-link ${location.pathname === '/feedback' ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}>{t('feedback')}</Link>
          )}
          <div className="nav-actions-mobile">
            {user ? (
              <button className="btn btn-secondary btn-sm" onClick={handleLogout}><FiLogOut />{t('logout')}</button>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-sm" onClick={() => setMobileOpen(false)}>{t('login')}</Link>
                <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setMobileOpen(false)}>{t('register')}</Link>
              </>
            )}
          </div>
        </div>

        <div className="nav-actions">
          <div className="lang-selector">
            <button className="icon-btn" onClick={() => setLangOpen(!langOpen)} title="Language"><FiGlobe /></button>
            <AnimatePresence>
              {langOpen && (
                <motion.div className="lang-dropdown" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  {langs.map(l => (
                    <button key={l.code} className={`lang-option ${language === l.code ? 'active' : ''}`}
                      onClick={() => { changeLanguage(l.code); setLangOpen(false); }}>{l.label}</button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          {user ? (
            <button className="btn btn-secondary btn-sm desktop-only" onClick={handleLogout}><FiLogOut />{t('logout')}</button>
          ) : (
            <div className="desktop-only" style={{ display: 'flex', gap: '8px' }}>
              <Link to="/login" className="btn btn-secondary btn-sm">{t('login')}</Link>
              <Link to="/register" className="btn btn-primary btn-sm">{t('register')}</Link>
            </div>
          )}
          <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
