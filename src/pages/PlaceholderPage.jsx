import { motion } from 'framer-motion';
import { ArrowLeft, Clock } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function PlaceholderPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const title = location.pathname.split('/').pop().replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '50%', marginBottom: '1rem' }}><Clock size={64} color="var(--accent-primary)" /></div>
        <h1 className="title" style={{ fontSize: '3.5rem' }}>{title}</h1>
        <p className="subtitle" style={{ fontSize: '1.5rem', textAlign: 'center', maxWidth: '600px' }}>This specific feature module is currently under development for the final Hackathon Phase 3 deployment. Check back soon!</p>
      </motion.div>
    </div>
  );
}
