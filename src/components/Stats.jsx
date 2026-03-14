import { motion } from 'framer-motion';

const stats = [
  { label: 'Interview Questions Generated', value: '50K+' },
  { label: 'GD Simulations', value: '10K+' },
  { label: 'AI Feedback Accuracy', value: '95%' },
];

export default function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative rounded-2xl border border-white/10 bg-black/30 p-8 shadow-glow-primary hover:shadow-glow hover:-translate-y-2 transition-all duration-300 overflow-hidden"

          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-letrify-primary-500/20 to-letrify-secondary-500/10 rounded-2xl blur-xl -z-10"
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1.2, opacity: 1 }}
              viewport={{ once: true }}
            />
            <p className="relative z-10 text-4xl font-bold bg-gradient-to-r from-letrify-primary-400 to-letrify-secondary-400 bg-clip-text text-transparent drop-shadow-lg">{item.value}</p>
            <p className="mt-3 relative z-10 text-sm text-white/80 font-medium">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
