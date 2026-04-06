import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Download, FileText, Video, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function StudyResources() {
  const navigate = useNavigate();
  
  const handleDownload = () => {
    // Uses standard browser print to simulate downloading a document when no backend storage is configured
    window.print();
  };

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary no-print" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="no-print">
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Intervention Aids & Syllabus</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Customized study materials generated to target your specific academic friction points.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem', flex: 1 }}>
          <div className="card no-print" style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column' }}>
             <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '15px' }}><BookOpen color="var(--accent-primary)" /> Required Materials</h2>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ padding: '2rem', background: '#f8fafc', border: '2px solid var(--border-color)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <div style={{ background: 'var(--accent-glow)', padding: '15px', borderRadius: '12px' }}><FileText size={32} color="var(--accent-primary)" /></div>
                      <div>
                        <h4 style={{ fontSize: '1.6rem', fontWeight: 700, margin: '0 0 5px 0' }}>Data Structures Bridge Syllabus</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', margin: 0 }}>PDF • 2.4 MB • Essential for Sem 3 transfer</p>
                      </div>
                   </div>
                   <button className="btn-secondary" onClick={handleDownload} style={{ padding: '16px' }}><Download size={24} /></button>
                </div>

                <div style={{ padding: '2rem', background: '#f8fafc', border: '2px solid var(--border-color)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <div style={{ background: '#e0e7ff', padding: '15px', borderRadius: '12px' }}><Video size={32} color="#4f46e5" /></div>
                      <div>
                        <h4 style={{ fontSize: '1.6rem', fontWeight: 700, margin: '0 0 5px 0' }}>Normalization Sub-queries Guide</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', margin: 0 }}>Video Lecture • 45 Mins • High Priority</p>
                      </div>
                   </div>
                   <button className="btn-secondary" onClick={() => window.open('https://www.youtube.com/', '_blank')} style={{ padding: '16px', background: 'white' }}><ExternalLink size={24} /></button>
                </div>
             </div>
             
             <div style={{ marginTop: '3rem', background: 'var(--bg-secondary)', padding: '2.5rem', borderRadius: '16px' }}>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '1rem' }}>AI Study Recommendation</h3>
                <p style={{ fontSize: '1.3rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>Based on your recent drops in Data Structures, the model strongly suggests mastering the `Trees` and `Graphs` chapters before attempting the Bridge Exam.</p>
             </div>
          </div>

          <div className="card" style={{ padding: 0, background: '#1e1b4b', display: 'flex', flexDirection: 'column', color: 'white', position: 'relative', overflow: 'hidden' }}>
             <div id="print-view" style={{ flex: 1, padding: '4rem', zIndex: 10, position: 'relative' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem', borderBottom: '2px solid rgba(255,255,255,0.2)', paddingBottom: '1rem' }}>Data Structures Syllabus (Bridge)</h2>
                
                <h3 style={{ fontSize: '1.6rem', color: '#a855f7', marginBottom: '1rem' }}>Module 1: Non-Linear Structures</h3>
                <ul style={{ fontSize: '1.3rem', lineHeight: 1.8, marginBottom: '2rem', paddingLeft: '20px', color: 'rgba(255,255,255,0.8)' }}>
                  <li>Introduction to Binary Trees</li>
                  <li>Binary Search Trees and Traversals</li>
                  <li>AVL Trees: Rotations and Balancing</li>
                </ul>

                <h3 style={{ fontSize: '1.6rem', color: '#a855f7', marginBottom: '1rem' }}>Module 2: Graph Theory</h3>
                <ul style={{ fontSize: '1.3rem', lineHeight: 1.8, marginBottom: '2rem', paddingLeft: '20px', color: 'rgba(255,255,255,0.8)' }}>
                  <li>Graph Adjacency Matrices and Lists</li>
                  <li>Breadth-First and Depth-First Search</li>
                  <li>Dijkstra's Shortest Path Algorithm</li>
                </ul>

                <h3 style={{ fontSize: '1.6rem', color: '#a855f7', marginBottom: '1rem' }}>Module 3: Optimization</h3>
                <ul style={{ fontSize: '1.3rem', lineHeight: 1.8, paddingLeft: '20px', color: 'rgba(255,255,255,0.8)' }}>
                  <li>Time/Space Big O Complexity Analysis</li>
                  <li>Dynamic Programming Fundamentals</li>
                </ul>
             </div>
             
             <style>
               {`
                 @media print {
                   body * { visibility: hidden; }
                   #print-view, #print-view * { visibility: visible; color: black !important; }
                   #print-view { position: absolute; left: 0; top: 0; width: 100%; height: 100vh; background: white !important; margin: 0; padding: 40px; }
                   .no-print { display: none !important; }
                 }
               `}
             </style>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
