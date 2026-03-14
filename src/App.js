import React from 'react';
import DiscussionSimulator from './DiscussionSimulator.js';
import GroupMember from './components/GroupMember.jsx';

function App() {
  const [participants, setParticipants] = React.useState([]);
  const [currentTurn, setCurrentTurn] = React.useState('idle');
  const [timer, setTimer] = React.useState(30);
  const [history, setHistory] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [userText, setUserText] = React.useState('');
  const aiNames = React.useMemo(() => ['Sophia', 'Maya', 'Rachel', 'Emma'], []);
  const timerRef = React.useRef();

  React.useEffect(() => {
    const newParts = [
      {name: 'Alex', isAI: false, position: {left: '50%', top: '85%', transform: 'translateX(-50%)'}, isSpeaking: false, message: '', showBubble: false},
      ...aiNames.map((name, i) => {
        const angle = (Math.PI / 2) + (i * Math.PI / 2);
        const radiusX = 30;
        const radiusY = 20;
        const left = 50 + radiusX * Math.cos(angle);
        const top = 30 + radiusY * Math.sin(angle);
        return {
          name,
          isAI: true,
          position: {left: `${left}%`, top: `${top}%`},
          isSpeaking: false,
          message: '',
          showBubble: false
        };
      })
    ];
    setParticipants(newParts);
  }, [aiNames]);

  const speakParticipant = async (name, text) => {
    const newParts = participants.map(p => ({...p, isSpeaking: false, showBubble: false}));
    const index = newParts.findIndex(p => p.name.toLowerCase() === name.toLowerCase());
    if (index !== -1) {
      newParts[index].isSpeaking = true;
      newParts[index].message = text;
      newParts[index].showBubble = true;
      setParticipants(newParts);
      setHistory(prev => [...prev.slice(-7), `${name}: ${text.substring(0,80)}...`]);
      // TTS
      try {
        await fetch("http://localhost:8000/speak", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({text: text.substring(0,150)})
        });
        // Play: new Audio('http://localhost:8000/response.wav').play();
      } catch {}
      await new Promise(r => setTimeout(r, 7000));
      newParts[index].isSpeaking = false;
      setParticipants([...newParts]);
    }
  };

  const startDiscussion = async () => {
    setIsLoading(true);
    setError('');
    try {
      // Mock data fallback for backend errors
      const mockData = {
        alex: "Hello everyone, today we're discussing AI job displacement. My view is that...",
        sophia: 'I agree with Alex, but AI creates new jobs too...',
        maya: 'The transition will be painful for some industries...',
        rachel: 'We need upskilling programs urgently...',
        emma: 'What do you think, Alex?',
      };

      // Try backend, fallback to mock
      let data;
      try {
        const response = await fetch('http://localhost:8000/init-discussion', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic: 'AI jobs', participants: 5 }),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        data = await response.json();
      } catch {
        data = mockData;
      }

      // Sequence
      await speakParticipant('Alex', data.alex || mockData.alex);
      await speakParticipant('Sophia', data.sophia || mockData.sophia);
      await speakParticipant('Maya', data.maya || mockData.maya);
      await speakParticipant('Rachel', data.rachel || mockData.rachel);
      await speakParticipant('Emma', data.emma || mockData.emma);
      startWaitingTurn();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const startWaitingTurn = () => {
    setCurrentTurn('waiting');
    setTimer(30);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const handleHandRaise = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimer(0);
    setCurrentTurn('user');
  };

  const handleSendUser = async () => {
    if (!userText.trim()) return;
    const userEntry = `Alex: ${userText}`;
    setHistory(prev => [...prev.slice(-7), userEntry]);
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch("http://localhost:8000/process-user", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({text: userText, history: [...history, userEntry]})
      });
      if (!response.ok) throw new Error('Failed to process');
      const data = await response.json();
      await speakParticipant(data.speaker, data.text);
      setUserText('');
      startWaitingTurn();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTimeout = async () => {
    try {
      const response = await fetch("http://localhost:8000/next-ai-response", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({history, prev_speaker: 'timeout'})
      });
      const data = await response.json();
      await speakParticipant(data.speaker, data.text);
      startWaitingTurn();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleMic = () => {
    alert('Microphone: Record -> Whisper STT -> auto fill userText. Text fallback works now!');
  };

  React.useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  return (
    <div className="App">
      <h1> AI Group Discussion Simulator</h1>
      {currentTurn === 'idle' && (
        <button className="start-btn" onClick={startDiscussion} disabled={isLoading}>
          {isLoading ? 'Starting...' : ' Start AI Discussion'}
        </button>
      )}
      <div className="discussion-arena" style={{position: 'relative'}}>
        {participants.map((p, i) => (
          <GroupMember
            key={i}
            participant={p}
            onClick={(participant) => console.log('Clicked:', participant.name)}
          />
        ))}
        {currentTurn === 'waiting' && (
          <button className="hand-raise-btn" onClick={handleHandRaise}>
            ✋ Raise Hand - Your Turn!
          </button>
        )}
        {timer > 0 && currentTurn === 'waiting' && (
          <div className="timer">{timer}s ⏱️</div>
        )}
        {currentTurn === 'user' && (
          <div className="central-input show">
            <div style={{marginBottom: '15px', fontSize: '18px', color: '#333', fontWeight: 'bold'}}>
              👤 Alex - Your Turn!
            </div>
            <input 
              value={userText}
              onChange={(e) => setUserText(e.target.value)}
              placeholder="Type your response on AI job displacement..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendUser()}
              disabled={isLoading}
              style={{marginRight: '10px'}}
            />
            <button className="btn-mic" onClick={handleMic} disabled={isLoading} title="Voice Input">
              🎤
            </button>
            <button className="btn-send" onClick={handleSendUser} disabled={isLoading || !userText.trim()}>
              ➤ Send
            </button>
          </div>
        )}
        {error && <div className="error">❌ {error} <button onClick={() => setError('')}>×</button></div>}
        <div className="history">
          <strong> Recent:</strong>
          {history.map((h, i) => <div key={i}>{h}</div>)}
        </div>
      </div>
    </div>
  );
};

export default App;
