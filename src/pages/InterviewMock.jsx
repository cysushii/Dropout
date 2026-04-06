import { motion } from 'framer-motion';
import { ArrowLeft, Mic, PlayCircle, Settings, Camera, CheckSquare, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useRef, useEffect, useState } from 'react';

export default function InterviewMock() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [hasCameraAccess, setHasCameraAccess] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [feedback, setFeedback] = useState('');

  const questions = [
    "Tell us about a time you handled a difficult database insertion. How did you troubleshoot it?",
    "Why are you transitioning from pure academics into an entry-level IT Support role?",
    "Explain the concept of Normalization in SQL as if I were a junior teammate."
  ];

  useEffect(() => {
    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasCameraAccess(true);
      } catch (err) {
        console.error("Camera access denied.", err);
      }
    }
    setupCamera();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const nextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setFeedback('');
      setCurrentQIndex(currentQIndex + 1);
    } else {
      setSessionActive(false);
      setFeedback("Interview Complete. AI Sentiment Analysis: High Confidence (89%). Found 3 filler words 'um'. Technical accuracy rated 92%.");
    }
  };

  const simulateFeedback = () => {
    setFeedback("Analyzing speech...");
    setTimeout(() => {
      setFeedback("AI Feedback: Good eye contact detected. Technical explanation of normalization was adequate but could be more concise. Consider avoiding the word 'basically'.");
    }, 2000);
  };

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>AI Interview Simulator</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Practice your responses. Live AI tracking of eye contact, pacing, and technical vocabulary.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '3rem', flex: 1 }}>
          <div className="card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column', background: '#1e1b4b', position: 'relative' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', position: 'relative', minHeight: '500px' }}>
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
              />
              {!hasCameraAccess && (
                <div style={{ textAlign: 'center', zIndex: 10 }}>
                  <Camera size={64} style={{ opacity: 0.5, marginBottom: '2rem' }} />
                  <h3 style={{ fontSize: '2rem', fontWeight: 300, opacity: 0.8 }}>Requesting Camera Access...</h3>
                </div>
              )}
              
              {sessionActive && (
                <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', background: 'rgba(0,0,0,0.8)', padding: '2rem', borderRadius: '16px', zIndex: 10, backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
                   <div style={{ color: '#a855f7', fontWeight: 700, marginBottom: '0.5rem', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Question {currentQIndex + 1} of {questions.length}</div>
                   <div style={{ fontSize: '1.6rem', color: 'white', lineHeight: 1.4 }}>{questions[currentQIndex]}</div>
                   <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                     <button className="btn-primary" onClick={simulateFeedback} style={{ fontSize: '1.1rem', padding: '12px 24px' }}>Submit Response for AI Grading</button>
                     <button className="btn-secondary" onClick={nextQuestion} style={{ fontSize: '1.1rem', padding: '12px 24px', background: 'transparent', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>Next Question</button>
                   </div>
                   {feedback && (
                     <div style={{ marginTop: '1.5rem', background: 'rgba(168,85,247,0.2)', padding: '1.5rem', borderRadius: '12px', border: '1px solid #a855f7', color: 'white', fontSize: '1.2rem' }}>
                       {feedback}
                     </div>
                   )}
                </div>
              )}
            </div>
          </div>

          <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>Session Settings</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', flex: 1 }}>
              <div>
                <strong style={{ fontSize: '1.2rem', display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Difficulty Level</strong>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <span style={{ padding: '10px 20px', background: 'var(--bg-secondary)', border: '2px solid var(--accent-primary)', borderRadius: '30px', fontWeight: 600, color: 'var(--accent-primary)' }}>Beginner</span>
                  <span style={{ padding: '10px 20px', background: 'white', border: '1px solid var(--border-color)', borderRadius: '30px', color: 'var(--text-muted)' }}>Intermediate</span>
                </div>
              </div>

              <div>
                <strong style={{ fontSize: '1.2rem', display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Feedback Focus</strong>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', marginBottom: '10px' }}><input type="checkbox" defaultChecked /> Confidence & Tone</label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', marginBottom: '10px' }}><input type="checkbox" defaultChecked /> Technical Accuracy</label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem' }}><input type="checkbox" defaultChecked /> Filler Word Detection</label>
              </div>
            </div>

            {!sessionActive ? (
              <button className="btn-primary" onClick={() => {setSessionActive(true); setCurrentQIndex(0); setFeedback('');}} style={{ padding: '20px', fontSize: '1.4rem' }}>
                <PlayCircle size={24} /> {feedback.includes("Complete") ? "Restart Interview" : "Start Mock Interview"}
              </button>
            ) : (
                <button className="btn-secondary" onClick={() => setSessionActive(false)} style={{ padding: '20px', fontSize: '1.4rem' }}>End Session Early</button>
            )}
            
            {feedback.includes("Complete") && (
              <div style={{ background: '#ecfdf5', padding: '20px', borderRadius: '12px', border: '1px solid #a7f3d0', marginTop: '2rem' }}>
                <h3 style={{ color: '#047857', fontSize: '1.4rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}><CheckSquare /> Session Report Generated</h3>
                <p style={{ color: '#065f46', fontSize: '1.1rem' }}>{feedback}</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
