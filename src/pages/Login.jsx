import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, UserCircle, Lock, BookOpen } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1], staggerChildren: 0.1 }
  },
  exit: { opacity: 0, y: -50, transition: { duration: 0.4 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Login() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    
    // Using explicit backend loopback address
    const endpoint = isLogin ? 'http://127.0.0.1:8000/api/auth/login' : 'http://127.0.0.1:8000/api/auth/signup';
    
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await resp.json();
      
      if (!resp.ok) {
        setErrorMsg(data.detail || 'Authentication failed');
      } else {
        // Success!
        if (!isLogin) {
          // If signup was successful, force them to login or log them in directly
          setIsLogin(true);
          setErrorMsg('Account created successfully! Please sign in.');
          setPassword('');
        } else {
          // Normal login path
          navigate('/onboarding');
        }
      }
    } catch (err) {
      setErrorMsg('Network error. Is the backend running?');
    }
    
    setIsSubmitting(false);
  };

  return (
    <motion.div 
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', width: '100%', background: 'var(--bg-primary)', position: 'relative' }}
      variants={containerVariants}
      initial="hidden" animate="visible" exit="exit"
    >
      <div style={{ position: 'absolute', top: '10%', left: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(50px)', zIndex: 0 }} />

      <motion.div className="card" style={{ padding: '4rem', maxWidth: '440px', width: '100%', position: 'relative', overflow: 'hidden', zIndex: 1, boxShadow: 'var(--shadow-lg)' }}>
        <motion.div variants={itemVariants} style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', padding: '16px', borderRadius: '50%', background: 'var(--bg-secondary)', marginBottom: '1rem', border: '1px solid var(--border-color)' }}>
            <BookOpen size={48} color="var(--accent-secondary)" />
          </div>
          <h1 className="title" style={{ fontSize: '2.5rem', color: 'var(--text-primary)' }}>Leap</h1>
          <p className="subtitle" style={{ color: 'var(--text-muted)' }}>{isLogin ? 'Sign in to continue' : 'Create a new Identity'}</p>
        </motion.div>

        {errorMsg && (
          <div style={{ background: errorMsg.includes('success') ? '#ecfdf5' : '#fef2f2', padding: '12px', borderRadius: '8px', marginBottom: '1.5rem', color: errorMsg.includes('success') ? '#047857' : '#dc2626', fontSize: '0.95rem', border: '1px solid', borderColor: errorMsg.includes('success') ? '#a7f3d0' : '#fecaca' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <motion.div variants={itemVariants} style={{ position: 'relative' }}>
            <UserCircle size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="email" placeholder="Student ID / Email" value={email} onChange={(e) => setEmail(e.target.value)} required
              style={{ width: '100%', padding: '16px 16px 16px 48px', background: 'white', border: '1px solid var(--border-color)', borderRadius: '12px', color: 'var(--text-primary)', fontFamily: 'Outfit', fontSize: '1rem', outline: 'none', transition: 'all 0.3s' }}
            />
          </motion.div>

          <motion.div variants={itemVariants} style={{ position: 'relative' }}>
            <Lock size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required
              style={{ width: '100%', padding: '16px 16px 16px 48px', background: 'white', border: '1px solid var(--border-color)', borderRadius: '12px', color: 'var(--text-primary)', fontFamily: 'Outfit', fontSize: '1rem', outline: 'none', transition: 'all 0.3s' }}
            />
          </motion.div>

          <motion.button variants={itemVariants} type="submit" className="btn-primary" style={{ marginTop: '1rem', width: '100%', padding: '16px', fontSize: '1.2rem' }} disabled={isSubmitting}>
            {isSubmitting ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')} <ArrowRight size={20} />
          </motion.button>
        </form>

        <motion.div variants={itemVariants} style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            {isLogin ? "New student? " : "Already have an account? "}
            <span style={{ color: 'var(--accent-primary)', fontWeight: 600, cursor: 'pointer' }} onClick={() => { setIsLogin(!isLogin); setErrorMsg(''); }}>
              {isLogin ? 'Create Identity' : 'Log In'}
            </span>
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
