import React from 'react';

const DiscussionSimulator = ({ children }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6 md:p-12 relative overflow-hidden">
    {/* Animated background */}
    <div className="absolute inset-0 opacity-20">
      <div className="absolute top-20 left-20 w-72 h-72 bg-letrify-primary-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-glow"></div>
      <div className="absolute bottom-40 right-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulseGlow"></div>
    </div>
    <div className="relative z-10 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-letrify-primary-600 to-letrify-secondary-600 bg-clip-text text-transparent mb-4">
          🤖 AI Group Discussion Arena
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Real-time multi-AI simulation with speech synthesis & turn-taking</p>
      </div>
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 md:p-16">
        {children}
      </div>
    </div>
  </div>
);

export default DiscussionSimulator;
