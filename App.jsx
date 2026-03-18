import { useState, useEffect } from 'react';
import './App.css';

const GameButton = ({ icon, onClick, disabled }) => (
  <button className="symbol-btn" onClick={onClick} disabled={disabled}>
    {icon}
  </button>
);

export default function App() {
  const [level, setLevel] = useState(1);
  const [sequence, setSequence] = useState([]);
  const [userInput, setUserInput] = useState([]);
  const [phase, setPhase] = useState('START'); 
  const [feedback, setFeedback] = useState("");

  const icons = ["🌸", "☀️", "🌙", "✨", "💎", "🍀"];

  const startNextLevel = () => {
    const newSeq = Array.from({ length: level + 1 }, () => icons[Math.floor(Math.random() * icons.length)]);
    setSequence(newSeq);
    setUserInput([]);
    setPhase('WATCH');
    setFeedback("Watch closely...");
  };

  useEffect(() => {
    if (phase === 'WATCH') {
      const timer = setTimeout(() => setPhase('PLAY'), 1500 + (level * 300));
      return () => clearTimeout(timer);
    }
  }, [phase, level]);

  const handleInput = (icon) => {
    if (phase !== 'PLAY') return;
    const nextInput = [...userInput, icon];
    setUserInput(nextInput);

    if (nextInput[nextInput.length - 1] !== sequence[nextInput.length - 1]) {
      setFeedback("Oops! A lose 🌸");
      setPhase('LOSE');
      return;
    }

    if (nextInput.length === sequence.length) {
      if (level === 6) { 
        setPhase('FINAL_WIN');
      } else {
        setPhase('ROUND_WIN');
        setFeedback("Yay! A win! ✨");
        setTimeout(() => {
          setLevel(l => l + 1);
          setPhase('START');
        }, 1500);
      }
    }
  };

  return (
    <div className="app-canvas">
      <div className="glass-card">
        
        
        <div className="level-badge">Step {level}</div>

        <h2 className="feedback-text">{feedback}</h2>

        {phase === 'START' && (
          <div className="content fade-in">
            <h1 className="title">Zen Memory</h1>
            <button className="main-btn" onClick={startNextLevel}>
              {level === 1 ? "Begin Journey" : "Next Level"}
            </button>
          </div>
        )}

        {phase === 'WATCH' && (
          <div className="sequence-display animate-pop">
            {sequence.map((s, i) => (
              <div key={i} className="item">{s}</div>
            ))}
          </div>
        )}

        {phase === 'PLAY' && (
          <div className="play-area fade-in">
            <div className="progress-dots">
              {sequence.map((_, i) => (
                <div key={i} className={`dot ${userInput[i] ? 'active' : ''}`}></div>
              ))}
            </div>
            <div className="symbol-grid">
              {icons.map(icon => (
                <GameButton key={icon} icon={icon} onClick={() => handleInput(icon)} />
              ))}
            </div>
          </div>
        )}

        {phase === 'ROUND_WIN' && (
          <div className="win-celebration fade-in">
            <div className="big-icon">🌟</div>
          </div>
        )}

        {phase === 'LOSE' && (
          <div className="content fade-in">
            <button className="main-btn replay" onClick={() => {setLevel(1); setPhase('START'); setFeedback("");}}>
              Try Again
            </button>
          </div>
        )}

        {phase === 'FINAL_WIN' && (
          <div className="content fade-in">
            <h1 className="title">Good memory buddy! 🏆</h1>
           <hr></hr>
            <p>You have mastered the Zen Pattern.</p>
            <button className="main-btn" onClick={() => window.location.reload()}>Play Again</button>
          </div>
        )}
      </div>
    </div>
  );
}