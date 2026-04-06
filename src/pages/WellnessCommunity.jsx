import { motion } from 'framer-motion';
import { ArrowLeft, MessageSquare, Heart, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function WellnessCommunity() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Wellness & Community Space</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Connect with peers navigating similar academic transitions and safely access mental health counselor bookings.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', flex: 1, marginTop: '2rem' }}>
          <div className="card" style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
             <Heart size={64} color="#e11d48" style={{ marginBottom: '1.5rem' }} />
             <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Professional Counseling</h2>
             <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: 1.6 }}>Book anonymous, free video sessions with state-certified psychologists to handle academic anxiety.</p>
             <button className="btn-primary" onClick={() => navigate('/mentorship-scheduler')} style={{ padding: '20px', fontSize: '1.3rem', width: '100%' }}>Book Private Session</button>
          </div>

          <div className="card" style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
             <Users size={64} color="#4f46e5" style={{ marginBottom: '1.5rem' }} />
             <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Peer Discord Group</h2>
             <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: 1.6 }}>Join 500+ BCA students who have transitioned into the workforce or transferred to new colleges.</p>
             <button className="btn-secondary" onClick={() => window.open('https://discord.gg/eFmmg4jn', '_blank')} style={{ padding: '20px', fontSize: '1.3rem', width: '100%' }}><MessageSquare size={20} style={{ display: 'inline', marginRight: '8px' }} /> Join Leap Discord ↗</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
