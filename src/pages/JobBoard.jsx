import { motion } from 'framer-motion';
import { ArrowLeft, Briefcase, Search, MapPin, Building, GraduationCap, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function JobBoard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [appliedJobs, setAppliedJobs] = useState([]);

  const jobs = [
    { id: 1, title: 'Junior Data Entry Operator', corp: 'Rajasthan State Govt', loc: 'Jaipur, Rajasthan', type: 'Govt Contract', req: 'BCA (Incomplete allowed)', salary: '₹18,000/mo' },
    { id: 2, title: 'L1 Tech Support Engineer', corp: 'Infosys BPO', loc: 'Remote', type: 'Full-time', req: '10+2 & Basic IT Cert', salary: '₹22,000/mo' },
    { id: 3, title: 'Panchayat IT Sahayak', corp: 'Govt of India (Digital India)', loc: 'District Level', type: 'Govt Standard', req: 'Basic Computer Diploma', salary: '₹15,000/mo' },
    { id: 4, title: 'Database Administrator Trainee', corp: 'Wipro', loc: 'Gurgaon, Haryana', type: 'Full-time', req: 'SQL Knowledge', salary: '₹25,000/mo' },
    { id: 5, title: 'State Transport Ticketing IT', corp: 'RSRTC', loc: 'Bikaner', type: 'Govt Contract', req: 'Class 12th + Tech Savvy', salary: '₹14,500/mo' },
  ];

  const handleApply = (jobId) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
    }
  };

  const filteredJobs = jobs.filter(j => j.title.toLowerCase().includes(searchTerm.toLowerCase()) || j.corp.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Opportunity Board</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Explore verified government contracts and entry-level corporate roles curated for your skill level.</p>
        </div>

        <div className="card" style={{ padding: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
           <Search size={24} color="var(--text-muted)" />
           <input 
             type="text" 
             placeholder="Search by role or company (e.g. Govt, Support)..." 
             value={searchTerm}
             onChange={e => setSearchTerm(e.target.value)}
             style={{ flex: 1, padding: '16px', fontSize: '1.3rem', border: 'none', outline: 'none' }} 
           />
           <button className="btn-primary" style={{ padding: '16px 32px' }}>Filter</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '3rem', flex: 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {filteredJobs.map(job => (
              <div key={job.id} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', transition: 'all 0.2s', border: '2px solid transparent' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent-glow)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.5rem' }}>{job.title}</h3>
                    <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Building size={18}/> {job.corp}</span>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><MapPin size={18}/> {job.loc}</span>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Briefcase size={18}/> {job.type}</span>
                    </div>
                  </div>
                  <div style={{ background: '#ecfdf5', color: '#047857', padding: '8px 16px', borderRadius: '30px', fontWeight: 700 }}>{job.salary}</div>
                </div>
                
                <hr style={{ borderTop: '1px solid var(--border-color)', margin: '0' }} />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                     <GraduationCap size={20} /> Requirements: <strong>{job.req}</strong>
                  </div>
                  {appliedJobs.includes(job.id) ? (
                    <button className="btn-secondary" style={{ background: '#f0fdf4', borderColor: '#86efac', color: '#16a34a', pointerEvents: 'none' }}><CheckCircle size={20} /> Application Sent</button>
                  ) : (
                    <button className="btn-primary" onClick={() => handleApply(job.id)}>1-Click Apply</button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
             <div className="card" style={{ padding: '2rem', background: 'var(--bg-secondary)', borderLeft: '4px solid var(--accent-primary)' }}>
               <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>SSO Job Profile</h3>
               <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                 Your SSO ID is linked. You can directly apply to all Rajasthan Government Contractual jobs without re-entering details.
               </p>
               <button className="btn-secondary" style={{ width: '100%' }}>Update SSO Profile</button>
             </div>
             
             <div className="card" style={{ padding: '2rem' }}>
               <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Application Stats</h3>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                 <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Sent Applications</span>
                 <span style={{ fontSize: '1.4rem', fontWeight: 700 }}>{appliedJobs.length}</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                 <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Interview Invites</span>
                 <span style={{ fontSize: '1.4rem', fontWeight: 700 }}>0</span>
               </div>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
