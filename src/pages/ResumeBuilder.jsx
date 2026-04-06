import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, CheckCircle, Download, PlusCircle, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ResumeBuilder() {
  const navigate = useNavigate();
  const [name, setName] = useState('Rahul Singh');
  const [email, setEmail] = useState('rahul.singh@rajasthan.edu');
  const [phone, setPhone] = useState('+91 98765 43210');
  
  const [skills, setSkills] = useState(['Java Programming', 'Database Management (SQL)', 'Data Structures']);
  const [newSkill, setNewSkill] = useState('');
  
  const [summary, setSummary] = useState("Highly motivated Computer Applications student with foundational knowledge in Java and SQL. Seeking entry-level roles in data analysis or backend development to apply academic projects into real-world scaling solutions.");
  
  const [projects, setProjects] = useState([
    { title: "Library Database System", desc: "Built a fully normalization-compliant SQL database tracking 500+ books." }
  ]);
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (sk) => {
    setSkills(skills.filter(s => s !== sk));
  };

  const handleAddProject = () => {
    if (newProjTitle.trim()) {
      setProjects([...projects, { title: newProjTitle, desc: newProjDesc }]);
      setNewProjTitle('');
      setNewProjDesc('');
    }
  }

  const downloadPDF = () => {
    window.print();
  };

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <style>
        {`
          @media print {
            body * { visibility: hidden; }
            #resume-preview, #resume-preview * { visibility: visible; }
            #resume-preview { position: absolute; left: 0; top: 0; width: 100%; height: 100vh; background: white !important; margin: 0; padding: 40px; box-shadow: none !important; border: none !important; }
            .no-print { display: none !important; }
          }
        `}
      </style>

      <button className="btn-secondary no-print" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="no-print">
          <h1 className="title" style={{ fontSize: '3.5rem' }}>AI Resume Builder</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Translate your BCA coursework and personal projects into employable industry skills.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.3fr', gap: '3rem', flex: 1 }}>
          <div className="card no-print" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', overflowY: 'auto', maxHeight: '800px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <FileText color="var(--accent-primary)" /> Content Editor
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem' }}>Full Name</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem' }}>Phone</label>
                  <input type="text" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Professional Summary</label>
                <textarea 
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  style={{ width: '100%', height: '120px', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)', fontSize: '1.1rem', resize: 'none' }}
                />
              </div>

              <hr style={{ borderTop: '1px solid var(--border-color)' }} />

              <div>
                <label style={{ display: 'block', fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Extracted Skills</label>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  {skills.map((skill, idx) => (
                    <span key={idx} style={{ background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0', padding: '10px 20px', borderRadius: '30px', fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <CheckCircle size={16} /> {skill}
                      <Trash2 size={16} style={{ cursor: 'pointer', marginLeft: '5px' }} onClick={() => removeSkill(skill)} />
                    </span>
                  ))}
                  
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '10px', width: '100%' }}>
                    <input 
                      type="text" 
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                      placeholder="Type a new skill..."
                      style={{ flex: 1, padding: '12px 15px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }}
                    />
                    <button className="btn-secondary" onClick={handleAddSkill} style={{ padding: '12px 20px', borderRadius: '8px' }}><PlusCircle size={16} /></button>
                  </div>
                </div>
              </div>

              <hr style={{ borderTop: '1px solid var(--border-color)' }} />

              <div>
                <label style={{ display: 'block', fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-muted)' }}>Academic / Personal Projects</label>
                <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column', marginBottom: '1rem' }}>
                   <input type="text" value={newProjTitle} onChange={e => setNewProjTitle(e.target.value)} placeholder="Project Title" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }} />
                   <textarea value={newProjDesc} onChange={e => setNewProjDesc(e.target.value)} placeholder="Description of what you built and tech used..." style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}></textarea>
                   <button className="btn-secondary" onClick={handleAddProject} style={{ alignSelf: 'flex-start', padding: '10px 20px' }}>Add Project to Resume</button>
                </div>
              </div>

            </div>
          </div>

          <div className="card" style={{ padding: '0', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', height: '800px' }}>
            <div id="resume-preview" style={{ flex: 1, background: 'white', borderTopLeftRadius: '16px', borderTopRightRadius: '16px', padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
               <h1 style={{ fontSize: '2.5rem', margin: 0, textAlign: 'center', color: '#111' }}>{name}</h1>
               <div style={{ fontSize: '1.2rem', color: '#555', textAlign: 'center' }}>{email} | {phone}</div>
               
               <hr style={{ borderTop: '2px solid #222', margin: '1rem 0' }} />
               
               <h2 style={{ fontSize: '1.4rem', color: '#111', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Professional Summary</h2>
               <p style={{ fontSize: '1.1rem', color: '#333', lineHeight: 1.6 }}>{summary}</p>
               
               <h2 style={{ fontSize: '1.4rem', color: '#111', textTransform: 'uppercase', marginBottom: '0.5rem', marginTop: '1.5rem' }}>Technical Skills</h2>
               <ul style={{ paddingLeft: '20px', columnCount: 2 }}>
                 {skills.map(skill => <li key={skill} style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{skill}</li>)}
               </ul>

               <h2 style={{ fontSize: '1.4rem', color: '#111', textTransform: 'uppercase', marginBottom: '0.5rem', marginTop: '1.5rem' }}>Projects & Experience</h2>
               {projects.map((p, i) => (
                 <div key={i} style={{ marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{p.title}</h3>
                    <p style={{ fontSize: '1.1rem' }}>{p.desc}</p>
                 </div>
               ))}

               <h2 style={{ fontSize: '1.4rem', color: '#111', textTransform: 'uppercase', marginBottom: '0.5rem', marginTop: '1.5rem' }}>Education</h2>
               <p style={{ fontSize: '1.1rem', color: '#333' }}><strong>Bachelor of Computer Applications (BCA)</strong><br/>Rajasthan University — Partially Completed</p>
            </div>
            <div className="no-print" style={{ padding: '2rem', borderTop: '1px solid var(--border-color)', background: 'white', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px' }}>
                <button className="btn-primary" onClick={downloadPDF} style={{ width: '100%', padding: '20px', fontSize: '1.4rem' }}><Download size={24} /> Generate High-Res PDF</button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
