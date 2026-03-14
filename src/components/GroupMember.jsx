import React from 'react';

const GroupMember = ({ participant, onClick }) => {
  const avatarStyle = {
    ...participant.position,
    position: 'absolute',
    transform: participant.transform || 'translate(-50%, -50%)',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: participant.isAI ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#10b981',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: participant.isSpeaking ? '0 0 20px rgba(16,185,129,0.6)' : '0 4px 12px rgba(0,0,0,0.3)',
    transition: 'all 0.3s ease',
    border: participant.isSpeaking ? '3px solid #10b981' : '2px solid transparent'
  };

  const bubbleStyle = {
    position: 'absolute',
    top: `calc(${participant.position?.top || '0%'} - 80px)`,
    left: participant.position?.left ? `calc(${participant.position.left} - 140px)` : '50%',
    transform: participant.position?.left ? 'translateX(0)' : 'translateX(-50%)',
    maxWidth: '280px',
    background: 'rgba(255,255,255,0.95)',
    color: '#333',
    padding: '12px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
    backdropFilter: 'blur(10px)',
    display: participant.showBubble ? 'block' : 'none',
    animation: 'fadeIn 0.3s ease'
  };

  return (
    <>
      <div 
        className="group-member"
        style={avatarStyle}
        onClick={() => onClick?.(participant)}
        title={participant.name}
      >
        {participant.name.charAt(0).toUpperCase()}
      </div>
      {participant.showBubble && participant.message &&
        <div className="speech-bubble" style={bubbleStyle}>
          {participant.message.substring(0, 200)}...
          <div 
            style={{
              position: 'absolute',
              bottom: '-8px',
              left: '30px',
              width: 0,
              height: 0,
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderTop: '8px solid rgba(255,255,255,0.95)'
            }}
          />
        </div>
      }
    </>
  );
};

export default GroupMember;

