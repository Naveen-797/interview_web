import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function AuthForm({ type = 'login', onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (type === 'login') {
        await login(email, password);
      } else {
        // Simulate signup
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      onSuccess?.();
    } catch (err) {
      setError('Invalid credentials. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md space-y-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl shadow-letrify-primary-500/10 p-8"
    >
      <div className="text-center">
        <motion.div 
          className="mx-auto h-16 w-16 rounded-3xl bg-gradient-to-br from-letrify-primary-500 to-letrify-secondary-500 flex items-center justify-center shadow-glow-primary mb-4"
          whileHover={{ scale: 1.05, rotate: 180 }}
          transition={{ type: 'spring' }}
        >
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </motion.div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-letrify-primary-400 to-letrify-secondary-400 bg-clip-text text-transparent">
          {type === 'signup' ? 'Create Account' : 'Welcome Back'}
        </h2>
        <p className="mt-2 text-white/70">{type === 'signup' ? 'Join AI Interview Prep' : 'Sign in to continue'}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl bg-rose-500/20 border border-rose-500/40 p-4 text-rose-100 text-sm"
          >
            {error}
          </motion.div>
        )}

        <div>
          <label className="block text-sm font-semibold text-white/90 mb-2">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-white/50 focus:border-letrify-primary-500 focus:ring-2 focus:ring-letrify-primary-500/30 transition-all"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-white/90 mb-2">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-white/50 focus:border-letrify-primary-500 focus:ring-2 focus:ring-letrify-primary-500/30 transition-all"
            placeholder="••••••••"
          />
        </div>

        <motion.button
          type="submit"
          disabled={isLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full rounded-2xl bg-gradient-to-r from-letrify-primary-500 to-letrify-secondary-400 px-6 py-4 text-lg font-bold text-white shadow-lg shadow-letrify-primary-500/30 hover:shadow-letrify-primary-500/50 focus:outline-none focus:ring-4 focus:ring-letrify-primary-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="31.4" strokeDashoffset="80" />
              </svg>
              {type === 'signup' ? 'Creating...' : 'Signing In...'}
            </span>
          ) : type === 'signup' ? 'Sign Up' : 'Sign In'
          }
        </motion.button>

        <div className="text-center pt-4">
          <p className="text-sm text-white/60">
            {type === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button type="button" className="font-semibold text-letrify-primary-400 hover:text-letrify-primary-300 underline">
              {type === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </form>
    </motion.div>
  );
}

