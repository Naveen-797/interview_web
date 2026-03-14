import { motion } from 'framer-motion';

export default function Avatar({ name, isSpeaking, isUser }) {
  const bg = isUser ? 'bg-blue-500/30' : 'bg-white/5';
  const ring = isSpeaking ? 'ring-2 ring-brand-400/80 ring-offset-2 ring-offset-black/70' : 'ring-1 ring-white/10';
  const glow = isSpeaking ? 'animate-pulseGlow' : '';

  return (
    <motion.div
      layout
      initial={{ scale: 0.95, opacity: 0.8 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`relative flex flex-col items-center gap-2 ${glow}`}
    >
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-full border ${ring} ${bg} text-lg font-semibold text-white shadow-lg shadow-black/40`}
      >
        {name?.charAt(0).toUpperCase()}
      </div>
      <span className="max-w-[80px] truncate text-center text-xs text-white/70">{name}</span>
    </motion.div>
  );
}
