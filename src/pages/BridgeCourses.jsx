import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BridgeCourses() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Requisite Bridge Courses</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Complete these courses to ensure full credit transfer compatibility.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', flex: 1 }}>
          {[
            { title: 'Intro to Design Principles', provider: 'Target Institute B', duration: '4 Weeks', status: 'Pending' },
            { title: 'Advanced Calculus Refresher', provider: 'SWAYAM Portal', duration: '6 Weeks', status: 'Enrolled' }
          ].map((course, idx) => (
            <div key={idx} className="card" style={{ padding: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '20px' }}>
                  <BookOpen size={48} color="var(--accent-primary)" />
                </div>
                <div>
                  <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{course.title}</h3>
                  <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)' }}>{course.provider} • {course.duration}</p>
                </div>
              </div>
              <button className="btn-primary" style={{ padding: '20px 40px', fontSize: '1.4rem', background: course.status === 'Enrolled' ? '#16a34a' : '' }}>
                {course.status === 'Enrolled' ? <><CheckCircle /> Enrolled</> : 'Enroll Now'}
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
