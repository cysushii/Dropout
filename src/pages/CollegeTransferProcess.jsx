import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle, Circle, FileText, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CollegeTransferProcess() {
  const navigate = useNavigate();
  const [step, setStep] = useState(2);
  const [nocGenerated, setNocGenerated] = useState(false);

  const handleGenerate = () => {
    setNocGenerated(true);
    setTimeout(() => {
      setStep(3);
    }, 1500);
  };

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Step-by-Step NEP Transfer</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>A guided horizontal mobility timeline. Bypass red tape via digital NOC automation.</p>
        </div>

        <div className="card" style={{ padding: '4rem', display: 'flex', flexDirection: 'column', gap: '3rem', flex: 1 }}>
          
          {/* STEP 1 */}
          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'flex-start' }}>
             <div style={{ color: '#16a34a' }}><CheckCircle size={40} /></div>
             <div>
               <h3 style={{ fontSize: '2rem', fontWeight: 800, margin: '0 0 1rem 0' }}>1. Obtain ABC ID mapped to current College</h3>
               <p style={{ fontSize: '1.4rem', color: '#16a34a', fontWeight: 600 }}>Status: Completed & Verified. Your credits are locked.</p>
             </div>
          </div>
          
          <div style={{ borderLeft: '3px solid #16a34a', height: '50px', marginLeft: '18px' }}></div>

          {/* STEP 2 */}
          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'flex-start' }}>
             <div style={{ color: step >= 2 ? (step > 2 ? '#16a34a' : '#ca8a04') : 'var(--text-muted)' }}>
               {step > 2 ? <CheckCircle size={40} /> : <Circle size={40} />}
             </div>
             <div style={{ flex: 1 }}>
               <h3 style={{ fontSize: '2rem', fontWeight: 800, margin: '0 0 1rem 0', opacity: step >= 2 ? 1 : 0.5 }}>2. Generate Migration Certificate (NOC)</h3>
               <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', marginBottom: '1.5rem', opacity: step >= 2 ? 1 : 0.5 }}>Automate your No Objection Certificate request directly to your Dean's digital inbox.</p>
               
               {step === 2 && !nocGenerated && (
                 <button className="btn-primary" onClick={handleGenerate} style={{ padding: '16px 32px', fontSize: '1.2rem' }}>Generate Digital NOC Request</button>
               )}
               
               <AnimatePresence>
                 {nocGenerated && (
                   <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ background: '#f8fafc', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                         <FileText size={32} color="var(--accent-primary)" />
                         <div>
                           <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>Signed_NOC_Transfer.pdf</div>
                           <div style={{ color: 'var(--text-muted)' }}>Awaiting Dean's Signature (Est. 24hrs)</div>
                         </div>
                      </div>
                      <button className="btn-secondary" style={{ padding: '12px' }}><Download size={20}/></button>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
          </div>

          <div style={{ borderLeft: step > 2 ? '3px solid #16a34a' : '3px dashed var(--border-color)', height: '50px', marginLeft: '18px' }}></div>
          
          {/* STEP 3 */}
          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'flex-start', opacity: step >= 3 ? 1 : 0.4 }}>
             <div style={{ color: step >= 3 ? '#ca8a04' : 'var(--text-muted)' }}>
               {step > 3 ? <CheckCircle size={40} /> : <Circle size={40} />}
             </div>
             <div>
               <h3 style={{ fontSize: '2rem', fontWeight: 800, margin: '0 0 1rem 0' }}>3. Apply to Target College via Portal</h3>
               <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Use the state portal to claim horizontal mobility using your ABC ID and the digital NOC.</p>
               {step >= 3 && (
                 <button className="btn-primary" onClick={() => window.open('https://dte.rajasthan.gov.in/', '_blank')} style={{ padding: '16px 32px', fontSize: '1.2rem' }}>Open State Admission Portal ↗</button>
               )}
             </div>
          </div>
          
        </div>
      </motion.div>
    </div>
  );
}
