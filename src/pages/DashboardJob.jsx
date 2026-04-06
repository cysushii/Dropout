import { motion } from 'framer-motion';
import { 
  GraduationCap, Briefcase, FileText, ChevronRight, CheckCircle, 
  TrendingUp, Award, Network, HeartHandshake, Link as LinkIcon 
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

export default function DashboardJob() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column' }}>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 className="title">Job & Skill Path</h1>
            <p className="subtitle">Transition safely into the workforce. Your skills are valid, and opportunities await.</p>
          </div>
          <div style={{ background: '#ecfdf5', border: '1px solid #10b981', color: '#047857', padding: '16px 24px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle size={24} /> <span style={{ fontWeight: 700, fontSize: '1.2rem' }}>State-Certified Pathway</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '3rem', flex: 1 }}>
          
          {/* Main Action Path */}
          <motion.div variants={itemVariants} className="card" style={{ gridColumn: 'span 8', padding: '3.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
              <TrendingUp size={40} color="var(--accent-primary)" style={{ marginRight: '1.5rem' }} />
              <h3 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Workforce Preparation</h3>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', flex: 1 }}>
              <div className="card-hoverable" onClick={() => navigate('/resume-builder')} style={{ background: 'var(--bg-secondary)', padding: '2.5rem', borderRadius: '24px', cursor: 'pointer', border: '1px solid transparent', display: 'flex', flexDirection: 'column' }}>
                <div style={{ background: 'var(--accent-glow)', width: '70px', height: '70px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <FileText size={32} color="var(--accent-primary)" />
                </div>
                <h4 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>AI Resume Builder</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.6, flex: 1 }}>Auto-translate your incomplete semesters into highly employable technical skills.</p>
                <div style={{ color: 'var(--accent-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', marginTop: '1.5rem', fontSize: '1.2rem' }}>Open Builder <ChevronRight size={20} /></div>
              </div>

              <div className="card-hoverable" onClick={() => navigate('/interview-mock')} style={{ background: 'var(--bg-secondary)', padding: '2.5rem', borderRadius: '24px', cursor: 'pointer', border: '1px solid transparent', display: 'flex', flexDirection: 'column' }}>
                <div style={{ background: 'var(--accent-glow)', width: '70px', height: '70px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <Briefcase size={32} color="var(--accent-primary)" />
                </div>
                <h4 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>AI Interview Sim</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.6, flex: 1 }}>Practice responses with our live NLP camera model before your real interviews.</p>
                <div style={{ color: 'var(--accent-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', marginTop: '1.5rem', fontSize: '1.2rem' }}>Start Simulator <ChevronRight size={20} /></div>
              </div>
            </div>

            <div style={{ background: '#f8fafc', border: '2px solid #e2e8f0', borderRadius: '24px', padding: '3.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
               <div>
                 <h4 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: '#0f172a' }}>Opportunity Board</h4>
                 <p style={{ fontSize: '1.3rem', color: 'var(--text-muted)' }}>Browse 50+ government and private sector jobs aligned to your background.</p>
               </div>
               <button className="btn-primary" onClick={() => navigate('/job-board')} style={{ padding: '24px 48px', fontSize: '1.4rem' }}>Explore Jobs</button>
            </div>
          </motion.div>

          {/* Micro-certs & Grants Sidebar */}
          <motion.div variants={itemVariants} style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            
            <div className="card" style={{ padding: '3.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem' }}>
                <Award color="var(--accent-primary)" size={32} /> Micro-Certs
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.3rem', lineHeight: 1.6, marginBottom: '2rem' }}>Convert your active BCA credits into official employable certificates.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
                 <div style={{ background: '#ecfdf5', border: '1px solid #10b981', padding: '1.5rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 600, color: '#064e3b', fontSize: '1.2rem' }}>Data Entry Tier 1</span>
                    <CheckCircle size={20} color="#10b981"/>
                 </div>
                 <div style={{ background: '#fffbeb', border: '1px solid #f59e0b', padding: '1.5rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 600, color: '#b45309', fontSize: '1.2rem' }}>Database Basics</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#d97706' }}>65%</span>
                 </div>
              </div>
              
              <button className="btn-secondary" style={{ width: '100%', marginTop: 'auto', padding: '20px' }} onClick={() => navigate('/micro-certifications')}>Manage Certificates</button>
            </div>

            <div className="card" style={{ padding: '3.5rem', background: 'var(--bg-secondary)', border: '2px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                 <HeartHandshake size={32} color="var(--accent-primary)"/>
                 <h3 style={{ fontSize: '2rem', fontWeight: 800 }}>Financial Aid</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.3rem', lineHeight: 1.5, marginBottom: '2rem' }}>Access Bhamashah Gov grants for vocational shifting.</p>
              <button className="btn-primary" style={{ width: '100%', padding: '20px' }} onClick={() => navigate('/financial-grants')}>Check Eligibility</button>
            </div>

          </motion.div>
          
          {/* Bottom Full Row */}
          <motion.div variants={itemVariants} className="card" style={{ gridColumn: 'span 12', padding: '4rem', display: 'flex', gap: '4rem', background: '#1e1b4b', color: 'white' }}>
             <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Alumni Success Spotlight</h3>
                <p style={{ fontSize: '1.4rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, marginBottom: '2rem' }}>Rohit left his BSc in Year 2 due to financial strain. Through Leap, he obtained a Database Tier 1 Micro-cert and immediately secured an entry role at Infosys.</p>
                <div style={{ display: 'flex', gap: '2rem' }}>
                   <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem 2rem', borderRadius: '12px' }}>
                      <div style={{ fontSize: '1.2rem', color: '#a855f7' }}>Current Role</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>SysAdmin, Wipro</div>
                   </div>
                   <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem 2rem', borderRadius: '12px' }}>
                      <div style={{ fontSize: '1.2rem', color: '#22c55e' }}>Timeline</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>4 Months</div>
                   </div>
                </div>
             </div>
             
             <div style={{ width: '350px', background: 'rgba(255,255,255,0.1)', borderRadius: '24px', padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', justifyContent: 'center' }}>
                <Network size={48} color="#a855f7" />
                <h4 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Peer Network</h4>
                <p style={{ textAlign: 'center', fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)' }}>Talk to 500+ transitioners.</p>
                <button className="btn-primary" onClick={() => window.open('https://discord.gg/eFmmg4jn', '_blank')} style={{ width: '100%', padding: '16px', fontSize: '1.2rem', background: 'white', color: '#1e1b4b' }}><LinkIcon size={20} /> Join Leap Discord</button>
             </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}
