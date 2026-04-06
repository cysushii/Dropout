import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, User, Phone, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TransferAdvocate() {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  
  const [messages, setMessages] = useState([
    { sender: 'advocate', text: "Hello! I am your assigned transfer advocate. I can help you understand NEP credit logistics, generate NOC requests, or answer syllabus compatibility questions. How can I assist?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const generateBotReply = (inputText) => {
    const text = inputText.toLowerCase();
    
    // Robust NLP keyword heuristics to emulate an LLM without external API dependencies.
    if (text.includes('noc') || text.includes('no objection')) {
      return "I can generate your No Objection Certificate (NOC) immediately. It requires a digital signature from the Dean. I will forward the digital request right now so you don't have to visit the admin office. Is there a specific college you are addressing it to?";
    }
    if (text.includes('credit') || text.includes('abc') || text.includes('bank')) {
      return "Your 45 core credits from semesters 1 and 2 are fully locked in the Academic Bank of Credits (ABC). They are horizontally mobile, meaning any public institution under NEP 2020 must honor them.";
    }
    if (text.includes('fee') || text.includes('money') || text.includes('cost') || text.includes('scholarship')) {
      return "Because you are transferring within the state pipeline, you are eligible for the Chief Minister's scholarship tier 1. This essentially waives the base transfer penalty fees. I highly recommend running the Aid Calculator on the dashboard to see exact localized differences.";
    }
    if (text.includes('math') || text.includes('bridge') || text.includes('subject') || text.includes('syllabus')) {
      return "Depending on the target college, they might mandate an extra Bridge Course (typically 2-3 extra weekend credits) if their core syllabus differs from ours by over 15%. Generally, basic Math and intro sciences transfer smoothly.";
    }
    if (text.includes('how long') || text.includes('time') || text.includes('days')) {
      return "Typically, the pure bureaucratic transfer via the state admission portal takes 14 to 21 working days. However, because we are using this Leap digital advocate system to automate the NOC, it often finalizes much faster (around 3-5 days).";
    }
    if (text.includes('thank') || text.includes('ok') || text.includes('great')) {
      return "You're very welcome! If you need me to pull any specific transcripts or contact a target college on your behalf, just drop a message here. I'm available 9AM-5PM.";
    }

    return "I understand. To best facilitate this specific transfer nuance, I'm noting this in your file. Have you already started an application on the DTE Rajasthan admission portal, or are we still exploring target colleges?";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const advocateResponse = generateBotReply(userMsg);
      setMessages(prev => [...prev, { sender: 'advocate', text: advocateResponse }]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000); // Realistic typing delay variance
  };

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Direct Transfer Advocate</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Your personal intelligent advocate for bypassing bureaucratic friction.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '3rem', flex: 1 }}>
           <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
             <div style={{ padding: '2.5rem', background: '#1e1b4b', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ background: 'var(--accent-primary)', padding: '16px', borderRadius: '50%' }}><User color="white" size={30} /></div>
                  <div>
                     <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'white' }}>Advocate Sharma</h3>
                     <span style={{ color: '#22c55e', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%' }}></div> Online - Ready to Assist
                     </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                   <button className="btn-secondary" style={{ padding: '12px' }}><Phone size={24}/></button>
                   <button className="btn-secondary" style={{ padding: '12px' }}><Video size={24}/></button>
                </div>
             </div>

             <div style={{ flex: 1, padding: '3rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem', background: '#f8fafc' }}>
                {messages.map((msg, i) => (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={i} style={{ display: 'flex', gap: '1.5rem', width: '85%', alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}>
                     <div style={{ background: msg.sender === 'user' ? 'var(--accent-primary)' : 'white', boxShadow: 'var(--shadow-md)', color: msg.sender === 'user' ? 'white' : 'var(--text-primary)', padding: '2rem', borderRadius: '24px', fontSize: '1.4rem', lineHeight: 1.6, border: msg.sender === 'advocate' ? '1px solid var(--border-color)' : 'none' }}>
                       {msg.text}
                     </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <div style={{ display: 'flex', width: '85%', alignSelf: 'flex-start' }}>
                     <div style={{ background: 'white', padding: '2rem', borderRadius: '24px', border: '1px solid var(--border-color)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1 }} style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%' }}></motion.div>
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
                  placeholder="Ask Advocate Sharma a specific question..." 
                  style={{ flex: 1, padding: '24px', borderRadius: '16px', border: '2px solid var(--border-color)', fontSize: '1.4rem', outline: 'none' }} 
                  autoFocus
                />
                <button className="btn-primary" onClick={handleSend} style={{ padding: '24px 40px', borderRadius: '16px' }} disabled={isTyping}><Send size={28}/></button>
             </div>
          </div>

          <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
             <h3 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Case Documents</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '12px', fontSize: '1.2rem', fontWeight: 600 }}>Semester 1 Transcripts.pdf</div>
                <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '12px', fontSize: '1.2rem', fontWeight: 600 }}>NEP ABC ID.txt</div>
             </div>
             <button className="btn-secondary" style={{ marginTop: 'auto', padding: '20px' }}>Upload Additional Document</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
