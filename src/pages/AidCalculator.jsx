import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Building, Banknote, CheckCircle, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AidCalculator() {
  const navigate = useNavigate();
  const [targetCollege, setTargetCollege] = useState('Govt. College Jaipur');
  const [formSent, setFormSent] = useState(false);

  const colleges = {
    'Govt. Engineering College Ajmer': { fee: 350000, stateAid: 120000, final: 230000 },
    'Maharaja Agrasen College': { fee: 450000, stateAid: 150000, final: 300000 },
    'Apex University Jaipur': { fee: 850000, stateAid: 200000, final: 650000 },
    'Amity University Rajasthan': { fee: 1200000, stateAid: 250000, final: 950000 },
    'MNIT Jaipur (Quota)': { fee: 550000, stateAid: 300000, final: 250000 },
    'Govt. College Jaipur': { fee: 150000, stateAid: 100000, final: 50000 },
    'IGNOU Distance (BCA)': { fee: 25000, stateAid: 25000, final: 0 }
  };

  const selectedData = colleges[targetCollege];

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Transfer Aid Calculator</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Compare exact fee structures and visualize NEP scholarship benefits before transferring.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem', flex: 1 }}>
          <div className="card" style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '1rem' }}><Building color="var(--accent-primary)"/> Select Target Institution</h2>
            
            <select 
              value={targetCollege} 
              onChange={e => {setTargetCollege(e.target.value); setFormSent(false);}} 
              style={{ width: '100%', padding: '20px', fontSize: '1.4rem', borderRadius: '16px', border: '2px solid var(--border-color)', outline: 'none' }}
            >
               {Object.keys(colleges).map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '1rem', background: '#f8fafc', padding: '2rem', borderRadius: '16px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.6rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Total Base Tuition:</span>
                  <span style={{ fontWeight: 600 }}>₹{selectedData.fee.toLocaleString('en-IN')}</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.6rem', color: '#16a34a' }}>
                  <span>NEP Mobility Scholarship:</span>
                  <span style={{ fontWeight: 800 }}>- ₹{selectedData.stateAid.toLocaleString('en-IN')}</span>
               </div>
               <hr style={{ borderTop: '2px dashed var(--border-color)' }} />
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '2.5rem', fontWeight: 800 }}>
                  <span>Final Payment:</span>
                  <span>₹{selectedData.final.toLocaleString('en-IN')}</span>
               </div>
            </div>

            <AnimatePresence mode="wait">
              {!formSent ? (
                <motion.button key="btn" exit={{ opacity: 0 }} className="btn-primary" onClick={() => setFormSent(true)} style={{ marginTop: 'auto', padding: '24px', fontSize: '1.4rem' }}>
                   Request Digital Scholarship Form
                </motion.button>
              ) : (
                <motion.div key="success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: '#ecfdf5', border: '1px solid #10b981', padding: '24px', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                   <CheckCircle size={40} color="#10b981" />
                   <h3 style={{ fontSize: '1.6rem', color: '#064e3b', margin: 0, fontWeight: 800 }}>Transfer Form Auto-Filled</h3>
                   <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#065f46' }}>Your SSO credentials have been securely linked and the application for <strong>{targetCollege}</strong> is ready for signature.</p>
                   <button className="btn-secondary" style={{ borderColor: '#10b981', color: '#10b981', width: '100%', padding: '16px' }}><Download size={20}/> Download PDF Draft</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="card" style={{ background: 'var(--bg-secondary)', padding: '3.5rem', display: 'flex', flexDirection: 'column', textAlign: 'center', justifyContent: 'center' }}>
             <Banknote size={80} color="var(--accent-primary)" style={{ margin: '0 auto 2.5rem' }} />
             <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Tier-1 State Funding Ready</h3>
             <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>Based on Leap's internal data risk assessment, you are classified as high-priority for immediate public transfer aid, waiving bureaucracy delays.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
