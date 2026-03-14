import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';

export default function InterviewPage() {
  const navigate = useNavigate();
  const [question, setQuestion] = React.useState('Click "Generate Question" to begin.');
  const [answer, setAnswer] = React.useState('');
  const [evaluation, setEvaluation] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [isRecording, setIsRecording] = React.useState(false);
  const [recordingTime, setRecordingTime] = React.useState(0);
  const recorderRef = React.useRef(null);
  const timerRef = React.useRef(null);

  const generateQuestion = async () => {
    setIsLoading(true);
    setError('');
    setEvaluation(null);
    try {
  const data = await api.getInterviewQuestion();
      setQuestion(data.question || data); // accept both shapes
      setAnswer('');
    } catch (err) {
      setError(err.message || 'Unable to generate a question.');
    } finally {
      setIsLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) return;
    setIsLoading(true);
    setError('');
    try {
  const evalData = await api.evaluateAnswer(question, answer);
      setEvaluation(evalData);
      if (evalData?.suggestion) {
        await api.speak(evalData.suggestion);
      }
    } catch (err) {
      setError(err.message || 'Failed to evaluate answer.');
    } finally {
      setIsLoading(false);
    }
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
          setIsLoading(true);
  const result = await api.speechToText(blob);
          if (result?.transcript) {
            setAnswer((prev) => (prev ? `${prev} ${result.transcript}` : result.transcript));
          }
        } catch (err) {
          setError(err.message || 'Failed to transcribe audio.');
        } finally {
          setIsLoading(false);
        }
      };

      recorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = window.setInterval(() => {
        setRecordingTime((t) => t + 1);
      }, 1000);
    } catch (err) {
      setError(err.message || 'Unable to access microphone');
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20">
        <div className="flex flex-col gap-8 lg:flex-row">
          <motion.section
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 rounded-3xl border border-white/10 bg-black/40 p-8 shadow-glow"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">Interview Question</h2>
                <p className="mt-1 text-sm text-white/60">Generate a question and answer it like you're in a live interview.</p>
              </div>
              <button
                onClick={generateQuestion}
                disabled={isLoading}
                className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-black shadow hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? 'Loading…' : 'Generate Question'}
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/50 p-6">
              <p className="text-sm text-white/70">{question}</p>
            </div>

            {evaluation && (
              <div className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-black/50 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="rounded-full bg-brand-500/20 px-4 py-2 text-sm font-semibold text-brand-100">
                    Score: {evaluation.score ?? evaluation.rating ?? '—'}/10
                  </span>
                  <span className="text-sm text-white/70">Feedback</span>
                </div>
                <p className="text-sm text-white/70">{evaluation.feedback || evaluation.suggestion || 'No feedback provided yet.'}</p>
              </div>
            )}
          </motion.section>

          <motion.section
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 rounded-3xl border border-white/10 bg-black/40 p-8 shadow-glow"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">Your Answer</h2>
                <p className="mt-1 text-sm text-white/60">Type or speak your response, then submit for evaluation.</p>
              </div>
              <button
                onClick={() => navigate('/dashboard')}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/10"
              >
                Back
              </button>
            </div>

            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your response here..."
              rows={10}
              className="mt-6 w-full resize-none rounded-2xl border border-white/10 bg-black/50 p-4 text-sm text-white/90 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
            />

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={submitAnswer}
                disabled={isLoading || !answer.trim()}
                className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-black shadow hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? 'Submitting…' : 'Submit Answer'}
              </button>
              <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isLoading}
                className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold transition ${
                  isRecording
                    ? 'bg-red-500/20 text-red-200 hover:bg-red-500/30'
                    : 'bg-white/5 text-white/80 hover:bg-white/10'
                }`}
              >
                {isRecording ? 'Stop' : 'Use Microphone'}
                <span className="inline-flex h-2 w-2 rounded-full bg-white/80" />
              </button>
              {isRecording && (
                <span className="text-sm text-white/60">Recording… {recordingTime}s</span>
              )}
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
          </motion.section>
        </div>
      </div>
    </div>
  );
}
