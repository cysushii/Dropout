import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, Bot, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AiMentorChat() {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hello! Our Random Forest model just flagged your profile due to a drop in class attendance. This is completely a safe space—are you struggling with coursework, or are external factors (like work/family) taking your time?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateAIResponse = (userText) => {
    const lowerText = userText.toLowerCase();
    
    // Simulated NLP Intent Matching
    if (lowerText.includes('work') || lowerText.includes('job') || lowerText.includes('money')) {
      return "It's tough balancing academics and financial needs. I can pull up some Bhamashah scholarship grants specifically for working students. Would you like me to guide you to the Financial Aid section?";
    }
    if (lowerText.includes('hard') || lowerText.includes('difficult') || lowerText.includes('understand')) {
      return "A lot of students find this semester difficult. I've noted this in your file. I have generated a customized bridge-course syllabus to catch you up on the core concepts. Should I book a human tutor for your upcoming weekend?";
    }
    if (lowerText.includes('drop') || lowerText.includes('leave') || lowerText.includes('quit')) {
      return "I hear you, and it's okay to feel overwhelmed. Before making a final decision, have you considered freezing your credits in the ABC (Academic Bank of Credits) portal? This allows you to pause your degree safely without losing progress up to 7 years.";
    }
    if (lowerText.includes('yes') || lowerText.includes('sure') || lowerText.includes('ok')) {
      return "Perfect, I am processing that request right now. In the meantime, please remember you have full access to our Discord community peer support. Let me know if you need anything else.";
    }

    return "Thank you for sharing that with me. I am analyzing your specific context against our academic database. Let's start by adjusting your weekly study goals—would that be helpful, or do you need me to escalate this to a human counselor?";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    // Simulate network delay for AI computing
    setTimeout(() => {
      const botResponse = generateAIResponse(userMsg);
      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1800);
  };

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>AI Mentor Space</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Confidential context-aware academic guidance powered by Leap AI NLP.</p>
        </div>

        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
           <div style={{ padding: '2rem', background: '#1e1b4b', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ background: 'var(--accent-primary)', padding: '12px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)' }}>
                 <Bot color="white" size={32} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white' }}>Leap AI Counselor</h3>
                <span style={{ color: '#a855f7', display: 'flex', alignItems: 'center', gap: '8px' }}>
                   <div style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%' }}></div> Neural Engine Online
                </span>
              </div>
           </div>

           <div style={{ flex: 1, padding: '3rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2.5rem', background: '#f8fafc' }}>
              {messages.map((msg, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', gap: '1.5rem', width: '85%', alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}>
                   <div style={{ background: msg.sender === 'user' ? 'var(--accent-primary)' : 'white', color: msg.sender === 'user' ? 'white' : 'var(--text-primary)', padding: '16px', borderRadius: '50%', alignSelf: 'flex-start', boxShadow: 'var(--shadow-sm)' }}>
                      {msg.sender === 'user' ? <User /> : <Bot color="var(--accent-primary)" />}
                   </div>
                   <div style={{ background: msg.sender === 'user' ? 'var(--accent-primary)' : 'white', color: msg.sender === 'user' ? 'white' : 'var(--text-primary)', padding: '1.8rem', borderRadius: '20px', fontSize: '1.3rem', lineHeight: 1.6, boxShadow: 'var(--shadow-md)', border: msg.sender === 'bot' ? '1px solid var(--border-color)' : 'none' }}>
                     {msg.text}
                   </div>
                </motion.div>
              ))}
              
              {isTyping && (
                 <div style={{ display: 'flex', gap: '1.5rem', width: '85%', alignSelf: 'flex-start' }}>
                   <div style={{ background: 'white', padding: '16px', borderRadius: '50%', boxShadow: 'var(--shadow-sm)' }}><Bot color="var(--accent-primary)" /></div>
                   <div style={{ background: 'white', padding: '1.8rem', borderRadius: '20px', boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%' }}></motion.div>
                      <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%' }}></motion.div>
                      <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%' }}></motion.div>
                   </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
           </div>

           <div style={{ padding: '2rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '1.5rem', background: 'white' }}>
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Message the AI model securely..." 
                style={{ flex: 1, padding: '20px', borderRadius: '16px', border: '2px solid var(--border-color)', fontSize: '1.3rem', outline: 'none' }} 
                autoFocus
              />
              <button className="btn-primary" onClick={handleSend} style={{ padding: '20px 40px', borderRadius: '16px' }} disabled={isTyping}><Send size={28}/></button>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
