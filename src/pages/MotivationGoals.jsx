import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Play, Pause, CheckCircle, PlusCircle, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MotivationGoals() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([
    { id: 1, text: "Read Data Structures Chapter 4", done: false },
    { id: 2, text: "Practice 3 normalization SQL queries", done: true },
    { id: 3, text: "Watch 30min Bridge Course video", done: false }
  ]);
  const [newTask, setNewTask] = useState("");
  
  // Pomodoro State
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      alert("Pomodoro Session Complete! Take a 5 minute break.");
      setTimeLeft(25 * 60); // Reset
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask, done: false }]);
      setNewTask("");
    }
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Goal Tracking & Flow</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Rebuild study habits. Combine focused Pomodoro sessions with actionable micro-tasks.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3rem', flex: 1 }}>
          
          {/* Pomodoro Timer */}
          <div className="card" style={{ padding: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#1e1b4b', color: 'white' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', color: '#a855f7' }}>Focus Session</h2>
            
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '3rem' }}>
               <svg width="250" height="250" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                  <motion.circle 
                     cx="50" cy="50" r="45" fill="none" stroke="#a855f7" strokeWidth="4"
                     strokeDasharray="283"
                     strokeDashoffset={283 - (283 * (timeLeft / (25 * 60)))}
                     strokeLinecap="round"
                  />
               </svg>
               <div style={{ position: 'absolute', fontSize: '4.5rem', fontWeight: 800 }}>
                  {formatTime(timeLeft)}
               </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem' }}>
               <button className="btn-primary" onClick={() => setIsRunning(!isRunning)} style={{ width: '80px', height: '80px', borderRadius: '50%', padding: '0' }}>
                  {isRunning ? <Pause size={32} /> : <Play size={32} style={{ marginLeft: '5px' }} />}
               </button>
               <button className="btn-secondary" onClick={() => {setIsRunning(false); setTimeLeft(25 * 60);}} style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
                  <Clock size={24} /> Reset
               </button>
            </div>
          </div>

          {/* Todo Tracker */}
          <div className="card" style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>Micro-Tasks</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, overflowY: 'auto' }}>
               {tasks.map(t => (
                 <motion.div layout key={t.id} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', background: t.done ? '#f8fafc' : 'white', border: '2px solid', borderColor: t.done ? '#e2e8f0' : 'var(--border-color)', borderRadius: '16px' }}>
                    <div onClick={() => toggleTask(t.id)} style={{ cursor: 'pointer', color: t.done ? '#10b981' : 'var(--text-muted)' }}>
                       {t.done ? <CheckCircle size={32} /> : <Circle size={32} />}
                    </div>
                    <span style={{ flex: 1, fontSize: '1.4rem', textDecoration: t.done ? 'line-through' : 'none', color: t.done ? 'var(--text-muted)' : 'var(--text-primary)' }}>{t.text}</span>
                    <button onClick={() => removeTask(t.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#ef4444' }}><Trash2 size={24} /></button>
                 </motion.div>
               ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <input 
                type="text" 
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addTask()}
                placeholder="Add a new study task..."
                style={{ flex: 1, padding: '20px', fontSize: '1.3rem', borderRadius: '16px', border: '2px solid var(--border-color)', outline: 'none' }}
              />
              <button className="btn-primary" onClick={addTask} style={{ padding: '20px', borderRadius: '16px' }}><PlusCircle size={28} /></button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Inline fallback for outline circle since lucide Circle import wasn't included at top
const Circle = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
  </svg>
);
