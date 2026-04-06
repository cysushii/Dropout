import { motion } from 'framer-motion';
import { ArrowLeft, Award, CheckCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MicroCertifications() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Micro-Certifications Space</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Convert your incomplete degree's semesters into standalone, employable credentials.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem', flex: 1 }}>
          <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column' }}>
            <Award size={48} color="var(--accent-primary)" style={{ marginBottom: '1.5rem' }} />
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Data Entry & IT Support (Level 1)</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.6 }}>Mapped directly to your completed Semester 1 & 2 of BCA. Eligible for BPO technical roles.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#16a34a', fontSize: '1.2rem', fontWeight: 700, marginBottom: '2rem' }}><CheckCircle /> Cleared</div>
            <button className="btn-primary" style={{ marginTop: 'auto', width: '100%' }}>Download Gov-Verified Cert</button>
          </div>

          <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column' }}>
            <Award size={48} color="#64748b" style={{ marginBottom: '1.5rem' }} />
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Relational Database Specialist</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.6 }}>Requires completion of SQL queries and normalization standard exams.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#b45309', fontSize: '1.2rem', fontWeight: 700, marginBottom: '2rem' }}><Clock /> In Progress (65%)</div>
            <button className="btn-secondary" style={{ marginTop: 'auto', width: '100%' }}>Resume Learning Track</button>
          </div>
          
          <div className="card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column' }}>
            <Award size={48} color="#64748b" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Junior Frontend Developer</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.6 }}>Web development bridge course credentials verified by AICTE.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '2rem' }}>Locked (Sem 4 Req)</div>
            <button className="btn-secondary" style={{ marginTop: 'auto', width: '100%', opacity: 0.5 }} disabled>Not Eligible Yet</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
