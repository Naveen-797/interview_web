import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const cards = [
  {
    title: 'AI Technical Interview',
    description: 'Practice real technical interview questions with AI and receive instant evaluation.',
    action: 'Start Interview',
    href: '/interview',
  },
  {
    title: 'AI Group Discussion',
    description: 'Join a simulated group discussion with AI participants and practice speaking confidently.',
    action: 'Start GD',
    href: '/group-discussion',
  },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h1 className="text-3xl font-semibold">Practice Dashboard</h1>
        <p className="mt-2 max-w-2xl text-white/70">
          Choose a practice mode to start improving your interview skills with AI-guided feedback.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/30 p-8 shadow-glow"
            >
              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-500/10 blur-2xl transition group-hover:scale-110" />
              <h2 className="text-2xl font-semibold text-white">{card.title}</h2>
              <p className="mt-3 text-sm text-white/70">{card.description}</p>
              <button
                onClick={() => navigate(card.href)}
                className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-brand-500/20 transition hover:bg-brand-400"
              >
                {card.action}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
