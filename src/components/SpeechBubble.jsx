import { motion } from 'framer-motion';

export default function SpeechBubble({ text, position }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      className="absolute z-10 w-48 rounded-2xl border border-white/10 bg-black/70 p-3 text-sm text-white shadow-lg shadow-black/40"
      style={position}
    >
      <p className="break-words">{text}</p>
      <span className="absolute left-4 top-full h-4 w-4 rotate-45 rounded-br-2xl bg-black/70 border border-white/10" />
    </motion.div>
  );
}
