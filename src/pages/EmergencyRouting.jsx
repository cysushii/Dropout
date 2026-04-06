import { motion } from 'framer-motion';
import { ArrowLeft, PhoneCall, AlertTriangle, Shield, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function EmergencyRouting() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#fef2f2' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem', background: 'white', borderColor: '#fca5a5', color: '#dc2626' }}>
        <ArrowLeft size={20} /> Leave Securely
      </button>

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', justifyContent: 'center', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ background: '#fee2e2', padding: '30px', borderRadius: '50%', marginBottom: '1rem', border: '4px solid #fecaca' }}>
           <AlertTriangle size={80} color="#dc2626" />
        </div>
        <h1 style={{ fontSize: '4rem', fontWeight: 900, color: '#991b1b', lineHeight: 1 }}>Immediate Crisis Support</h1>
        <p style={{ fontSize: '1.6rem', color: '#b91c1c', marginBottom: '2rem' }}>You are in a safe space. If you are feeling overwhelmed, having panic attacks, or experiencing severe distress, immediate free help is available 24/7.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', width: '100%' }}>
           <div className="card" style={{ padding: '3rem', background: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '2px solid #fca5a5' }}>
              <PhoneCall size={48} color="#ef4444" style={{ marginBottom: '1.5rem' }} />
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ef4444', marginBottom: '0.5rem' }}>104</h2>
              <p style={{ fontSize: '1.4rem', color: '#7f1d1d', marginBottom: '2rem' }}>Rajasthan State Health & Counseling Helpline</p>
              <button className="btn-primary" style={{ background: '#ef4444', padding: '20px', width: '100%', fontSize: '1.4rem' }}>Call Automatically</button>
           </div>
           <div className="card" style={{ padding: '3rem', background: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '2px solid #fca5a5' }}>
              <Heart size={48} color="#ef4444" style={{ marginBottom: '1.5rem' }} />
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ef4444', marginBottom: '0.5rem' }}>9152987821</h2>
              <p style={{ fontSize: '1.4rem', color: '#7f1d1d', marginBottom: '2rem' }}>AASRA Suicide Prevention 24x7</p>
              <button className="btn-primary" style={{ background: '#ef4444', padding: '20px', width: '100%', fontSize: '1.4rem' }}>Call Automatically</button>
           </div>
        </div>
        
        <div style={{ marginTop: '3rem', background: 'white', padding: '2rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid #fca5a5' }}>
           <Shield size={32} color="#dc2626" />
           <span style={{ fontSize: '1.3rem', color: '#991b1b', textAlign: 'left' }}>Your data is anonymous. Clicking leave will instantly minimize this page and erase local history.</span>
        </div>
      </motion.div>
    </div>
  );
}
