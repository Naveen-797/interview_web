import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-black via-slate-950 to-slate-900" />
      <div className="absolute left-1/2 top-1/4 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-letrify-primary-500/20 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Master Interviews. <span className="text-letrify-primary-400 bg-gradient-to-r from-letrify-primary-400 to-letrify-secondary-500 bg-clip-text text-transparent">Practice with AI.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-xl text-lg text-white/80"
            >
              Practice technical interviews and group discussions with AI-powered interviewers. Improve confidence, logic, and communication skills.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={() => navigate('/login')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-letrify-primary-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-letrify-primary-500/25 hover:shadow-letrify-primary-500/40 transition-all hover:-translate-y-0.5 hover:bg-letrify-primary-600"
              >
                Start Interview
              </button>
              <button
                onClick={() => navigate('/login')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-letrify-primary-500/30 bg-letrify-primary-500/10 px-6 py-3 text-sm font-semibold text-letrify-primary-100 hover:border-letrify-primary-400 hover:bg-letrify-primary-500/20 transition-all hover:-translate-y-0.5"
              >
                Start Group Discussion
              </button>
            </motion.div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30 backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/60">Live Demo</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">AI Interview Playground</h3>
                </div>
                <div className="h-10 w-10 rounded-full bg-letrify-primary-500/25 ring-1 ring-letrify-primary-500/40 animate-pulse-glow-primary" />
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-black/50 p-4">
                  <div>
                    <p className="text-sm font-semibold text-white">Q: Explain event loop in JavaScript.</p>
                    <p className="mt-2 text-xs text-white/60">Type your answer below and get instant feedback.</p>
                  </div>
                  <span className="rounded-full bg-letrify-primary-500/30 px-3 py-1 text-xs font-semibold text-letrify-primary-100 ring-1 ring-letrify-primary-500/50">AI</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-4 py-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-letrify-primary-500 via-letrify-primary-500 to-letrify-secondary-500 shadow-glow-primary ring-1 ring-letrify-primary-400/50" />
                  <div className="flex-1">
                    <p className="text-sm text-white/80">You answered: “The event loop handles async callbacks...”</p>
                    <p className="text-xs text-white/50">Score: 8/10</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-12 -bottom-8 h-64 w-64 rounded-full bg-letrify-secondary-400/10 blur-2xl animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
