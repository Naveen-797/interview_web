import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Features from '../components/Features';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-black to-slate-950">
      <Navbar />
      <main className="pt-24">
        <Hero />
        <Stats />
        <Features />
        <footer className="border-t border-white/10 bg-black/50 py-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 text-center text-sm text-white/60 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} AI Interview Prep. All rights reserved.</p>
            <p>
              Built with React, Tailwind, and AI. Powered by your backend API.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
