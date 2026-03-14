import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AuthForm from '../components/AuthForm';
import Navbar from '../components/Navbar';

export default function Login() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black to-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-letrify-primary-400"></div>
      </div>
    );
  }

  if (user) {
    navigate('/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black/80 to-slate-900">
      <Navbar />
      
      <main className="flex min-h-screen flex-col items-center justify-center py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <div className="mb-12 text-center">
            <motion.div 
              className="mx-auto h-24 w-24 rounded-3xl bg-gradient-to-br from-letrify-primary-500 to-letrify-secondary-500 flex items-center justify-center shadow-2xl shadow-letrify-primary-500/30 mb-6"
              whileHover={{ scale: 1.1, rotateY: 180 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-letrify-primary-400 via-letrify-secondary-400 to-letrify-accent-400 bg-clip-text text-transparent mb-4">
              AI Interview Prep
            </h1>
            <p className="text-xl text-white/80 max-w-md mx-auto leading-relaxed">
              Master technical interviews and group discussions with AI-powered practice
            </p>
          </div>

          <AuthForm 
            type="login"
            onSuccess={() => navigate('/dashboard')}
          />

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 text-sm text-white/50 text-center"
          >
            By signing in, you agree to our{' '}
            <Link href="#" className="text-letrify-primary-400 hover:text-letrify-primary-300 underline font-medium">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" className="text-letrify-primary-400 hover:text-letrify-primary-300 underline font-medium">
              Privacy Policy
            </Link>
          </motion.p>
        </motion.div>

        {/* Floating elements for visual appeal */}
        <div className="pointer-events-none absolute -top-40 -right-40 h-80 w-80 rounded-full bg-letrify-primary-500/5 blur-3xl animate-pulse" />
        <div className="pointer-events-none absolute -bottom-40 left-20 h-64 w-64 rounded-full bg-letrify-secondary-500/5 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </main>
    </div>
  );
}

