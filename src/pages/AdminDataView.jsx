import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Database, ShieldAlert, CheckCircle, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AdminDataView() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  
  useEffect(() => {
    const fetchBulk = async () => {
      try {
        const resp = await fetch('http://127.0.0.1:8000/api/students/bulk?n=150');
        const data = await resp.json();
        if (resp.ok) {
          setStudents(data.data);
        } else {
          setErrorMsg('Failed to load data. Is backend running?');
        }
      } catch (e) {
        setErrorMsg('Network error connecting to AI Model API.');
      }
      setLoading(false);
    };
    fetchBulk();
  }, []);

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <div>
             <h1 className="title" style={{ fontSize: '3.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
               <Database color="var(--accent-primary)" size={48} /> 
               Bulk AI Prediction Analysis
             </h1>
             <p className="subtitle" style={{ fontSize: '1.5rem' }}>Viewing {students.length} synthetic records modeled via Random Forest.</p>
           </div>
           
           <div style={{ display: 'flex', gap: '1rem' }}>
             <button className="btn-secondary" style={{ padding: '16px 24px' }}><Filter size={20} /> Filter Risk</button>
             <button className="btn-primary" style={{ padding: '16px 24px' }}>Export CSV</button>
           </div>
        </div>

        {errorMsg && <div style={{ color: 'red', fontSize: '1.2rem' }}>{errorMsg}</div>}
        
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, fontSize: '2rem', color: 'var(--text-muted)' }}>
             Running Models on 150 records... Please wait.
          </div>
        ) : (
          <div className="card" style={{ padding: '0', overflow: 'hidden', flex: 1, display: 'flex', flexDirection: 'column' }}>
             <div style={{ overflowY: 'auto', maxHeight: '700px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead style={{ position: 'sticky', top: 0, background: 'var(--bg-secondary)', zIndex: 10 }}>
                    <tr>
                      <th style={{ padding: '20px', fontWeight: 600, fontSize: '1.1rem', borderBottom: '2px solid var(--border-color)' }}>Student ID</th>
                      <th style={{ padding: '20px', fontWeight: 600, fontSize: '1.1rem', borderBottom: '2px solid var(--border-color)' }}>Attendance</th>
                      <th style={{ padding: '20px', fontWeight: 600, fontSize: '1.1rem', borderBottom: '2px solid var(--border-color)' }}>Avg Grades</th>
                      <th style={{ padding: '20px', fontWeight: 600, fontSize: '1.1rem', borderBottom: '2px solid var(--border-color)' }}>Income / Delay</th>
                      <th style={{ padding: '20px', fontWeight: 600, fontSize: '1.1rem', borderBottom: '2px solid var(--border-color)' }}>Predicted Risk</th>
                      <th style={{ padding: '20px', fontWeight: 600, fontSize: '1.1rem', borderBottom: '2px solid var(--border-color)' }}>AI Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, idx) => (
                      <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)', background: student.is_at_risk ? '#fef2f2' : 'white' }}>
                        <td style={{ padding: '20px', fontWeight: 600 }}>{student.student_id}</td>
                        <td style={{ padding: '20px', color: student.attendance < 65 ? '#dc2626' : 'inherit' }}>{student.attendance.toFixed(1)}%</td>
                        <td style={{ padding: '20px', color: student.grades_avg < 45 ? '#dc2626' : 'inherit' }}>{student.grades_avg.toFixed(1)}%</td>
                        <td style={{ padding: '20px' }}>₹{student.parent_income.toFixed(0)} <br/> {student.scholarship_delayed ? '(Delayed)' : ''}</td>
                        <td style={{ padding: '20px' }}>
                           <span style={{ 
                             padding: '8px 16px', borderRadius: '30px', fontWeight: 600,
                             background: student.is_at_risk ? '#fee2e2' : '#ecfdf5',
                             color: student.is_at_risk ? '#b91c1c' : '#047857'
                           }}>
                             {student.is_at_risk ? 'High Risk' : 'Safe'} ({student.risk_score_percentage}%)
                           </span>
                        </td>
                        <td style={{ padding: '20px', fontSize: '1rem', color: 'var(--text-muted)' }}>{student.explanation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
