import { motion } from 'framer-motion';
import { SparklesIcon, ChatBubbleLeftRightIcon, SpeakerWaveIcon, ComputerDesktopIcon } from '@heroicons/react/24/outline';

const features = [
  {
    title: 'AI Technical Interview',
    description: 'Generate real interview problems and get instant feedback on your answers.',
    icon: ComputerDesktopIcon,
  },
  {
    title: 'AI Group Discussion',
    description: 'Join a simulated group discussion with AI participants and practice speaking.',
    icon: ChatBubbleLeftRightIcon,
  },
  {
    title: 'Speech Analysis',
    description: 'Record your voice and get transcription + improvement suggestions.',
    icon: SpeakerWaveIcon,
  },
  {
    title: 'Real-Time AI Feedback',
    description: 'Get scores, advice, and clarity on strengths and improvements.',
    icon: SparklesIcon,
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Built for growth, built for confidence.</h2>
        <p className="mt-4 text-base text-white/70">
          Modern interview practice that feels like a real technical conversation.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {features.map((feature, idx) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10/70 bg-gradient-to-b from-black/20 to-transparent p-8 shadow-glow-primary hover:shadow-glow hover:-translate-y-2 hover:border-letrify-primary-500/50 transition-all duration-500 backdrop-blur-sm"
          >
            <div className="flex items-start gap-4">
              <motion.div 
                className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-letrify-primary-500/20 to-letrify-secondary-500/20 border border-letrify-primary-500/30 shadow-glow-primary text-letrify-primary-100"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <feature.icon className="h-7 w-7 drop-shadow-lg" />
              </motion.div>
              <div>
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm text-white/70">{feature.description}</p>
              </div>
            </div>
            <motion.div 
              className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-letrify-primary-500/5 blur-3xl opacity-0 group-hover:opacity-100"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div 
              className="pointer-events-none absolute -bottom-8 left-8 h-24 w-24 rounded-full bg-letrify-secondary-500/10 blur-xl opacity-0 group-hover:opacity-100"
              animate={{ scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
