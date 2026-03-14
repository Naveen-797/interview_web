const API_BASE = process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:8000';

// Group Discussion & Interview shared
export const initDiscussion = async (topic = 'Artificial Intelligence replacing human jobs', participants = 5) => {
  const response = await fetch(`${API_BASE}/init-discussion`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, participants })
  });
  if (!response.ok) throw new Error('Failed to init discussion');
  return response.json();
};

export const nextAIResponse = async (history, prevSpeaker, topic = 'Artificial Intelligence replacing human jobs') => {
  const response = await fetch(`${API_BASE}/next-ai-response`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ history, prev_speaker: prevSpeaker, topic })
  });
  if (!response.ok) throw new Error('Failed to get AI response');
  return response.json();
};

export const processUserResponse = async (text, history, topic) => {
  const response = await fetch(`${API_BASE}/process-user`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, history, topic })
  });
  if (!response.ok) throw new Error('Failed to process user');
  return response.json();
};

export const speak = async (text) => {
  const response = await fetch(`${API_BASE}/speak`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  return response.json();
};

export const speechToText = async (audioBlob) => {
  const formData = new FormData();
  formData.append('file', audioBlob, 'recording.webm');
  const response = await fetch(`${API_BASE}/speech-to-text`, {
    method: 'POST',
    body: formData
  });
  return response.json();
};

// Interview specific
export const getInterviewQuestion = async () => {
  const response = await fetch(`${API_BASE}/interview-question`);
  return response.json();
};

export const evaluateAnswer = async (question, answer) => {
  const response = await fetch(`${API_BASE}/evaluate-answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, answer })
  });
  return response.json();
};

export default {
  initDiscussion,
  nextAIResponse,
  processUserResponse,
  speak,
  speechToText,
  getInterviewQuestion,
  evaluateAnswer
};

