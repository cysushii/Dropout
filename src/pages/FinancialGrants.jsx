import { motion } from 'framer-motion';
import { ArrowLeft, DollarSign, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FinancialGrants() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Financial Aid & Grants</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Emergency funds to ease workforce transitions or continue education. Apply using official portals.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '3rem', flex: 1 }}>
          <div className="card" style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: '#dcfce7', padding: '24px', borderRadius: '50%', marginBottom: '2rem' }}><DollarSign size={64} color="#16a34a" /></div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Bhamashah Rojgar Yojana</h2>
            <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', lineHeight: 1.6, flex: 1, marginBottom: '2rem' }}>Vocational training grants up to ₹50,000 for Rajasthan youth dropping out to join skill courses.</p>
            <button className="btn-primary" onClick={() => window.open('https://sso.rajasthan.gov.in/', '_blank')} style={{ width: '100%', padding: '20px', fontSize: '1.3rem' }}>Apply via SSO Rajasthan ↗</button>
          </div>

          <div className="card" style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: '#fefce8', padding: '24px', borderRadius: '50%', marginBottom: '2rem' }}><CheckCircle size={64} color="#ca8a04" /></div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Chief Minister Free Education</h2>
            <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', lineHeight: 1.6, flex: 1, marginBottom: '2rem' }}>Fee waivers for transferring to public institutions under the NEP umbrella.</p>
            <button className="btn-primary" onClick={() => window.open('https://services.india.gov.in/service/service_url_redirect?id=MjQ5MDQ=', '_blank')} style={{ width: '100%', padding: '20px', fontSize: '1.3rem' }}>Apply via India.gov.in ↗</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
