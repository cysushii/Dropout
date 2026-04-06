import { motion } from 'framer-motion';
import { 
  Phone, BrainCircuit, Users, Database, Trees,
  TrendingDown, Target, BookOpenCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function DashboardCounseling() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column' }}>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 className="title">Academic Counseling Space</h1>
            <p className="subtitle">Secure, confidential support powered by Leap AI. Understand your trajectory and get help instantly.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: '500px' }}>
             <button className="btn-secondary" style={{ color: 'var(--accent-primary)', borderColor: 'var(--accent-primary)', background: '#f5f3ff', flex: '1 1 100%' }} onClick={() => navigate('/admin-data-view')}>
               <Database size={20} /> View Backend ML Database
             </button>
             <button className="btn-secondary" style={{ color: '#dc2626', borderColor: '#fca5a5', background: '#fef2f2', flex: '1 1 45%' }} onClick={() => navigate('/emergency-routing')}>
               <Phone size={20} /> Emergency Crisis Line
             </button>
             <button className="btn-primary" style={{ flex: '1 1 45%' }} onClick={() => navigate('/mentorship-scheduler')}>
               Book Human Counselor
             </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '3rem', flex: 1 }}>
          
          {/* AI Random Forest Algorithm Visualizer */}
          <motion.div variants={itemVariants} className="card" style={{ gridColumn: 'span 8', padding: '3.5rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2.5rem' }}>
              <Trees size={40} color="var(--accent-primary)" style={{ marginRight: '1.5rem' }} />
              <div>
                 <h3 style={{ fontSize: '2rem', fontWeight: 800 }}>Random Forest Algorithm Execution</h3>
                 <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>How Leap AI calculated your current trajectory</span>
              </div>
            </div>
            
            <div style={{ flex: 1, background: '#1e1b4b', borderRadius: '24px', padding: '3rem', color: 'white', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
               <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 50% 50%, rgba(138,43,226,0.3) 0%, transparent 60%)' }}></div>
               
               <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 10, alignItems: 'center' }}>
                 {/* Input Features */}
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '25%' }}>
                    <div style={{ background: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', textAlign: 'center' }}>Attendance: 58%</div>
                    <div style={{ background: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', textAlign: 'center' }}>Grades: 44%</div>
                    <div style={{ background: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', textAlign: 'center' }}>Income: ₹8,000</div>
                 </div>

                 {/* Algorithm Forest Simulation */}
                 <div style={{ width: '40%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <h4 style={{ color: '#a855f7', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '1rem' }}>100 Decision Trees</h4>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {[1,2,3].map(i => (
                         <motion.div key={i} animate={{ backgroundColor: ['#a855f7', '#ec4899', '#a855f7'] }} transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }} style={{ width: '4px', height: '60px', borderRadius: '4px' }}></motion.div>
                      ))}
                      <div style={{ fontSize: '2rem', color: 'rgba(255,255,255,0.5)', margin: '0 10px' }}>...</div>
                      {[4,5,6].map(i => (
                         <motion.div key={i} animate={{ backgroundColor: ['#a855f7', '#ec4899', '#a855f7'] }} transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }} style={{ width: '4px', height: '60px', borderRadius: '4px' }}></motion.div>
                      ))}
                    </div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.6)', marginTop: '10px' }}>Processing Aggregates</motion.div>
                 </div>

                 {/* Output Prediction */}
                 <div style={{ width: '25%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.svg initial={{ rotate: -90, strokeDasharray: "0 283" }} animate={{ strokeDasharray: "232 283" }} transition={{ duration: 2, ease: "easeInOut" }} width="150" height="150" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="rgba(220, 38, 38, 0.1)" stroke="rgba(239, 68, 68, 0.2)" strokeWidth="6" />
                      <circle cx="50" cy="50" r="45" fill="none" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
                    </motion.svg>
                    <div style={{ position: 'absolute', textAlign: 'center' }}>
                       <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5, type: 'spring' }} style={{ fontSize: '3rem', fontWeight: 800, color: '#f87171' }}>82%</motion.div>
                       <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} style={{ fontSize: '1.1rem', color: '#fca5a5' }}>High Risk Flag</motion.div>
                    </div>
                 </div>
               </div>
            </div>
            <button className="btn-primary" style={{ marginTop: '2rem', width: '100%', fontSize: '1.4rem', padding: '24px' }} onClick={() => navigate('/ai-mentor-chat')}>
              <BrainCircuit size={24} /> Talk to AI Mentor About Your Results
            </button>
          </motion.div>

          {/* Sidebar Action Tools */}
          <motion.div variants={itemVariants} className="card" style={{ gridColumn: 'span 4', padding: '3.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <BookOpenCheck color="var(--accent-primary)" size={32} /> Resources Hub
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
              
              <div onClick={() => window.open('https://discord.gg/eFmmg4jn', '_blank')} className="card-hoverable" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem', background: '#e0e7ff', borderRadius: '16px', cursor: 'pointer', border: '1px solid #c7d2fe' }}>
                <div style={{ background: '#4f46e5', padding: '16px', borderRadius: '12px' }}><Users size={28} color="white" /></div>
                <div style={{ flex: 1 }}><span style={{ fontWeight: 700, display: 'block', fontSize: '1.4rem', color: '#312e81', marginBottom: '5px' }}>Discord Peer Support</span><span style={{ fontSize: '1.1rem', color: '#4338ca' }}>Join the official Leap server</span></div>
              </div>

              <div onClick={() => navigate('/motivation-goals')} className="card-hoverable" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem', background: 'var(--bg-secondary)', borderRadius: '16px', cursor: 'pointer' }}>
                <div style={{ background: '#fef3c7', padding: '16px', borderRadius: '12px' }}><Target size={28} color="#d97706" /></div>
                <div style={{ flex: 1 }}><span style={{ fontWeight: 700, display: 'block', fontSize: '1.4rem', marginBottom: '5px' }}>Goal Tracking</span><span style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>Rebuild study habits</span></div>
              </div>

              <div onClick={() => navigate('/study-resources')} className="card-hoverable" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem', background: 'var(--bg-secondary)', borderRadius: '16px', cursor: 'pointer' }}>
                <div style={{ background: '#fce7f3', padding: '16px', borderRadius: '12px' }}><TrendingDown size={28} color="#db2777" /></div>
                <div style={{ flex: 1 }}><span style={{ fontWeight: 700, display: 'block', fontSize: '1.4rem', marginBottom: '5px' }}>Intervention Aids</span><span style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>Get targeted PDF syllabuses</span></div>
              </div>

            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}
