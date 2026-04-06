import { motion } from 'framer-motion';
import { ArrowLeft, RefreshCw, Layers, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ReentryOptions() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Educational Re-entry</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Keep the door open. Understand your options to return to academia later.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem', flex: 1, marginTop: '2rem' }}>
          <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: '#e0e7ff', padding: '24px', borderRadius: '50%', marginBottom: '2rem' }}>
              <Layers size={64} color="#4f46e5" />
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Credit Freezing</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, flex: 1, marginBottom: '2rem' }}>
              Under the NEP Academic Bank of Credits (ABC), your completed semesters are saved. Freeze progress safely up to 7 years.
            </p>
            <button className="btn-primary" onClick={() => window.open('https://www.abc.gov.in/faq.php', '_blank')} style={{ width: '100%', padding: '16px' }}>Visit ABC Guidelines ↗</button>
          </div>

          <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: '#fefce8', padding: '24px', borderRadius: '50%', marginBottom: '2rem' }}>
              <Award size={64} color="#ca8a04" />
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Lateral Entry Later</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, flex: 1, marginBottom: '2rem' }}>
              Enter the workforce now. Return later for lateral entry into 3rd year B.Tech using current credits + work experience.
            </p>
            <button className="btn-secondary" onClick={() => navigate('/dashboard-job')} style={{ width: '100%', padding: '16px' }}>Explore Workforce Entry</button>
          </div>

          <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', color: 'white' }}>
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '24px', borderRadius: '50%', marginBottom: '2rem' }}>
              <RefreshCw size={64} color="white" />
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Distance & Online Learning</h2>
            <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.6, flex: 1, marginBottom: '2rem' }}>
              Convert regular courses to Distance Learning IGNOU. Work full-time while studying on weekends with identical degree value.
            </p>
            <button className="btn-secondary" onClick={() => window.open('http://ignou.ac.in/', '_blank')} style={{ width: '100%', padding: '16px', background: 'white', color: 'var(--accent-primary)', border: 'none' }}>Initiate IGNOU Transfer ↗</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
