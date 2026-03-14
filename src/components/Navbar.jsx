import { motion } from 'framer-motion';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const links = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Features', to: '/#features' },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md shadow-glow-primary">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <motion.div 
            className="rounded-xl bg-gradient-to-br from-letrify-primary-500 via-letrify-secondary-500 to-letrify-accent-500 p-3 shadow-glow-primary hover:scale-110 transition-all"
            whileHover={{ scale: 1.05, rotate: 5 }}
          >
            <span className="text-xl font-black bg-gradient-to-r from-white to-letrify-primary-100 bg-clip-text drop-shadow-lg">AI</span>
          </motion.div>
          <div>
            <p className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-letrify-primary-200 bg-clip-text text-transparent">AI Interview Prep</p>
            <p className="text-xs font-medium text-white/70">Practice. Feedback. Confidence. 🚀</p>
          </div>
        </div>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                  isActive || location.hash === link.to.split('#')[1]
                    ? 'text-letrify-primary-300 shadow-glow-primary'
                    : 'text-white/80 hover:text-letrify-primary-400 hover:shadow-glow-primary'
                }`
              }
            >
              {link.label}
              <motion.span
                layoutId="nav-underline"
                className="absolute inset-x-0 -bottom-2 h-0.5 rounded-full bg-gradient-to-r from-letrify-primary-400 to-letrify-secondary-400"
                initial={false}
                animate={{ opacity: location.pathname === link.to.split('#')[0] ? 1 : 0, scaleX: location.pathname === link.to.split('#')[0] ? 1 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-white/70 hidden md:inline">
                Hi, {user.name}
              </span>
              <motion.button
                onClick={handleLogout}
                className="rounded-full bg-gradient-to-r from-rose-500 to-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/30 hover:shadow-rose-500/50 hover:-translate-y-0.5 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Logout
              </motion.button>
            </>
          ) : (
            <>
              <NavLink 
                to="/login" 
                className="hidden md:inline-flex rounded-full bg-gradient-to-r from-letrify-primary-500 to-letrify-secondary-400 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-letrify-primary-500/30 hover:shadow-letrify-primary-500/50 hover:-translate-y-0.5 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
              >
                Get Started
              </NavLink>
              <motion.button
                onClick={() => {
                  const el = document.querySelector('#features');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white/90 hover:border-letrify-primary-400 hover:bg-letrify-primary-500/10 hover:text-letrify-primary-200 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
              >
                Features
              </motion.button>
            </>
          )}
        </div>
      </div>

      {/* Mobile menu button */}
      <button className="lg:hidden fixed top-4 right-4 z-60 p-2 rounded-full bg-white/10 backdrop-blur">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </nav>
  );
}

