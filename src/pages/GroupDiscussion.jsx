import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Avatar from '../components/Avatar';
import SpeechBubble from '../components/SpeechBubble';
import api from '../services/api';

const defaultAINames = ['Sophia', 'Maya', 'Rachel', 'Emma', 'Noah', 'Liam', 'Ava'];

const getCirclePositions = (count) => {
  const radiusX = 38;
  const radiusY = 28;
  const positions = [];
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const left = 50 + radiusX * Math.cos(angle);
    const top = 50 + radiusY * Math.sin(angle);
    positions.push({ left: `${left}%`, top: `${top}%` });
  }
  return positions;
};

const sanitizeText = (text) => (typeof text === 'string' ? text.trim() : '');

export default function GroupDiscussion() {
  const navigate = useNavigate();
  const [topic, setTopic] = React.useState('Artificial Intelligence replacing human jobs');
  const [participantsCount, setParticipantsCount] = React.useState(5);
  const [messages, setMessages] = React.useState([]);
  const [participants, setParticipants] = React.useState([]);
  const [currentSpeaker, setCurrentSpeaker] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [userInput, setUserInput] = React.useState('');
  const [isRecording, setIsRecording] = React.useState(false);
  const recorderRef = React.useRef(null);
  const timerRef = React.useRef(null);
  const sessionTimerRef = React.useRef(null);
  const [sessionTime, setSessionTime] = React.useState(0);

    const resetDiscussion = () => {
    setMessages([]);
    setParticipants([]);
    setCurrentSpeaker(null);
    setError('');
    setUserInput('');
    setIsRecording(false);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (sessionTimerRef.current) {
      clearInterval(sessionTimerRef.current);
      sessionTimerRef.current = null;
    }
    setSessionTime(0);
  };

  const buildParticipants = () => {
    const aiCount = Math.max(3, participantsCount - 1);
    const names = defaultAINames.slice(0, aiCount);
    const base = [{ name: 'You', isUser: true }];
    const ais = names.map((name) => ({ name, isUser: false }));
    const roster = [...base, ...ais];
    const positions = getCirclePositions(roster.length);
    return roster.map((p, idx) => ({ ...p, position: positions[idx] }));
  };

  const startDiscussion = async () => {
    resetDiscussion();
    setLoading(true);
    setError('');
    // Start 15min session timer
    const SESSION_DURATION = 900;
    setSessionTime(SESSION_DURATION);
    if (sessionTimerRef.current) clearInterval(sessionTimerRef.current);
    sessionTimerRef.current = setInterval(() => {
      setSessionTime((t) => {
        if (t <= 1) {
          clearInterval(sessionTimerRef.current);
          sessionTimerRef.current = null;
          setError('Session complete! Great practice. Start new?');
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    const roster = buildParticipants();
    setParticipants(roster);

    try {
    const response = await api.initDiscussion(topic, participantsCount);
      const keys = Object.keys(response)
        .filter((k) => /participant\d+/i.test(k))
        .sort((a, b) => {
          const numA = parseInt(a.replace(/\D/g, ''), 10);
          const numB = parseInt(b.replace(/\D/g, ''), 10);
          return numA - numB;
        });

      const messagesList = keys.map((key, idx) => ({
        id: `ai-${idx}`,
        speaker: roster[idx + 1]?.name || `AI ${idx + 1}`,
        text: sanitizeText(response[key]),
        type: 'ai',
      }));

      // enqueue the AI messages sequentially
      let delay = 800;
      messagesList.forEach((msg, index) => {
        window.setTimeout(async () => {
          setCurrentSpeaker(msg.speaker);
          setMessages((prev) => [...prev, msg]);
          // optional speak
          try {
            await api.speak(msg.text);
          } catch {
            // ignore
          }
          if (index === messagesList.length - 1) {
            setCurrentSpeaker('You');
          }
        }, delay);
        delay += 1800;
      });
    } catch (err) {
      setError(err.message || 'Failed to start discussion');
    } finally {
      setLoading(false);
    }
  };

  const sendUserMessage = () => {
    if (!userInput.trim()) return;
    const newMessage = {
      id: `user-${Date.now()}`,
      speaker: 'You',
      text: userInput.trim(),
      type: 'user',
    };
    setMessages((prev) => [...prev, newMessage]);
    setUserInput('');
    setCurrentSpeaker(null);
  };

  const startRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Microphone access is not supported in this browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      const chunks = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };

      recorder.onstop = async () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        try {
          const result = await api.speechToText(blob);
          if (result?.transcript) {
            setUserInput((prev) => (prev ? `${prev} ${result.transcript}` : result.transcript));
          }
        } catch (err) {
          setError(err.message || 'Failed to transcribe audio.');
        }
      };

      recorder.start();
      setIsRecording(true);
      let seconds = 0;
      timerRef.current = window.setInterval(() => {
        seconds += 1;
        setError(`Recording: ${seconds}s`);
      }, 1000);
    } catch (err) {
      setError(err.message || 'Unable to access microphone');
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    setError('');
    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.stop();
    }
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  React.useEffect(() => {
    return () => {
      stopRecording();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-slate-950 text-white"
    >
      <Navbar />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20">
        <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-black/40 p-6 shadow-glow md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold">Group Discussion Simulator</h1>
            <p className="text-sm text-white/70">
              Simulate a real-time group discussion with AI participants. Practice speaking, listening, and responding confidently.
            </p>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/10"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl border border-white/10 bg-black/40 p-6 shadow-glow">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-white">Discussion Topic</label>
                <div className="mt-2 text-right text-lg font-mono text-blue-400">
                  {Math.floor(sessionTime / 60)}:{(sessionTime % 60).toString().padStart(2,'0')}
                </div>
                <input
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-white">Participants</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min={4}
                    max={7}
                    value={participantsCount}
                    onChange={(e) => setParticipantsCount(Math.max(4, Math.min(7, Number(e.target.value))))}
                    className="w-20 rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
                  />
                  <span className="text-sm text-white/60">(4–7 total)</span>
                </div>
              </div>

              <button
                onClick={startDiscussion}
                disabled={loading}
                className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-black shadow hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Starting…' : 'Start Discussion'}
              </button>
            </div>

            <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-black/50 p-4">
              <p className="text-sm text-white/70">How it works:</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>1. Pick a topic and participant count.</li>
                <li>2. AI participants will share ideas in sequence.</li>
                <li>3. When it's your turn, type or speak a response.</li>
              </ul>
            </div>

            {error && (
              <div className="mt-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-100">
                <div className="flex items-start justify-between gap-3">
                  <span>{error}</span>
                  <button
                    onClick={() => setError('')}
                    className="rounded-full bg-white/10 px-2 text-xs text-white/70 hover:bg-white/20"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="relative rounded-3xl border border-white/10 bg-black/40 p-6 shadow-glow">
            <div className="relative h-[480px] w-full overflow-hidden rounded-3xl bg-gradient-to-br from-black to-slate-950/60">
              {participants.map((participant) => (
                <div
                  key={participant.name}
                  style={{ position: 'absolute', left: participant.position.left, top: participant.position.top, transform: 'translate(-50%, -50%)' }}
                >
                  <Avatar
                    name={participant.name}
                    isSpeaking={currentSpeaker === participant.name}
                    isUser={participant.isUser}
                  />
                </div>
              ))}

              <AnimatePresence>
                {messages.length > 0 && (
                  <SpeechBubble
                    key={messages[messages.length - 1].id}
                    text={messages[messages.length - 1].text}
                    position={{ top: '20%', left: '50%', transform: 'translate(-50%, -100%)' }}
                  />
                )}
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(10,162,247,0.12),transparent_55%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.12),transparent_60%)]" />
            </div>

            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/50 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">Your turn</p>
                  <p className="text-xs text-white/60">Once AI finishes, share your thoughts.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold transition ${
                      isRecording ? 'bg-red-500/20 text-red-200 hover:bg-red-500/30' : 'bg-white/5 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    {isRecording ? 'Stop' : 'Voice'}
                    <span className="h-2 w-2 rounded-full bg-white/80" />
                  </button>
                  <button
                    onClick={sendUserMessage}
                    disabled={!userInput.trim()}
                    className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-black shadow hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Send
                  </button>
                </div>
              </div>

              <textarea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Write your statement..."
                rows={3}
                className="w-full resize-none rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white/90 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
              />
            </div>

            <div className="mt-6 space-y-2 rounded-2xl border border-white/10 bg-black/50 p-6">
              <h3 className="text-sm font-semibold text-white">Recent discussion</h3>
              <div className="max-h-40 space-y-2 overflow-y-auto pr-2 text-sm text-white/70">
                {messages.slice(-5).map((msg) => (
                  <div key={msg.id} className="flex items-start gap-2">
                    <span className="min-w-[70px] font-semibold text-white/80">{msg.speaker}:</span>
                    <span className="flex-1 break-words">{msg.text}</span>
                  </div>
                ))}
                {messages.length === 0 && <p className="text-sm text-white/50">No messages yet. Start the discussion to see AI responses.</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
