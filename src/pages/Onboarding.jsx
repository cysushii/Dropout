import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, Milestone, Briefcase, GraduationCap, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isDropout, setIsDropout] = useState(null);
  const [subPath, setSubPath] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3 } }
  };

  const handleNext = () => {
    if (step === 1) {
      if (isDropout === false) {
        navigate('/dashboard-counseling');
      } else if (isDropout === true) {
        setStep(2);
      }
    } else if (step === 2) {
      if (subPath === 'job') {
        navigate('/dashboard-job');
      } else if (subPath === 'transfer') {
        navigate('/dashboard-transfer');
      }
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', width: '100%', background: 'var(--bg-primary)' }}>
      <AnimatePresence mode="wait">
        <motion.div 
          key={step}
          className="card" 
          style={{ padding: '4rem 3rem', maxWidth: '650px', width: '100%', boxShadow: 'var(--shadow-lg)' }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {step === 1 && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '50%', display: 'inline-block', marginBottom: '1rem', border: '1px solid var(--border-color)' }}>
                  <BrainCircuit size={48} color="var(--accent-primary)" />
                </div>
                <h2 className="title" style={{ fontSize: '2.5rem', color: 'var(--text-primary)' }}>Personalize Journey</h2>
                <p className="subtitle" style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Let's tailor Leap exactly to your current situation.</p>
              </div>

              <h3 style={{ fontSize: '1.2rem', marginBottom: '2rem', fontWeight: 600, textAlign: 'center', color: 'var(--text-primary)' }}>
                Are you considering leaving your current educational path?
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
                <div 
                  onClick={() => setIsDropout(false)}
                  style={{
                    padding: '2.5rem 1.5rem',
                    border: isDropout === false ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    background: isDropout === false ? 'var(--bg-secondary)' : 'white',
                    transition: 'all 0.2s',
                    textAlign: 'center',
                    boxShadow: isDropout === false ? 'var(--shadow-md)' : 'none'
                  }}
                >
                  <ShieldCheck size={40} color={isDropout === false ? 'var(--accent-primary)' : 'var(--text-muted)'} style={{ marginBottom: '1.5rem' }} />
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>No, I want to stay</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>I need mentorship & support.</p>
                </div>

                <div 
                  onClick={() => setIsDropout(true)}
                  style={{
                    padding: '2.5rem 1.5rem',
                    border: isDropout === true ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    background: isDropout === true ? 'var(--bg-secondary)' : 'white',
                    transition: 'all 0.2s',
                    textAlign: 'center',
                    boxShadow: isDropout === true ? 'var(--shadow-md)' : 'none'
                  }}
                >
                  <Milestone size={40} color={isDropout === true ? 'var(--accent-primary)' : 'var(--text-muted)'} style={{ marginBottom: '1.5rem' }} />
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Yes, I am leaving</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>I want to explore other paths.</p>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button 
                  className="btn-primary" 
                  onClick={handleNext}
                  disabled={isDropout === null}
                  style={{ opacity: isDropout === null ? 0.5 : 1, padding: '16px 32px', fontSize: '1.1rem' }}
                >
                  Continue <ArrowRight size={20} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '50%', display: 'inline-block', marginBottom: '1rem', border: '1px solid var(--border-color)' }}>
                  <Milestone size={48} color="var(--accent-primary)" />
                </div>
                <h2 className="title" style={{ fontSize: '2.5rem', color: 'var(--text-primary)' }}>Choose Your Pivot</h2>
                <p className="subtitle" style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Where would you like to direct your focus?</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
                <div 
                  onClick={() => setSubPath('job')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '1.5rem 2rem',
                    border: subPath === 'job' ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    background: subPath === 'job' ? 'var(--bg-secondary)' : 'white',
                    transition: 'all 0.2s',
                    boxShadow: subPath === 'job' ? 'var(--shadow-md)' : 'none'
                  }}
                >
                  <Briefcase size={36} color={subPath === 'job' ? 'var(--accent-primary)' : 'var(--text-muted)'} style={{ marginRight: '1.5rem' }} />
                  <div>
                    <h4 style={{ fontSize: '1.3rem', marginBottom: '0.2rem', color: 'var(--text-primary)' }}>Exit to Job / Skill Path</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Certifications, Job Readiness, Networking.</p>
                  </div>
                </div>

                <div 
                  onClick={() => setSubPath('transfer')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '1.5rem 2rem',
                    border: subPath === 'transfer' ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    background: subPath === 'transfer' ? 'var(--bg-secondary)' : 'white',
                    transition: 'all 0.2s',
                    boxShadow: subPath === 'transfer' ? 'var(--shadow-md)' : 'none'
                  }}
                >
                  <GraduationCap size={36} color={subPath === 'transfer' ? 'var(--accent-primary)' : 'var(--text-muted)'} style={{ marginRight: '1.5rem' }} />
                  <div>
                    <h4 style={{ fontSize: '1.3rem', marginBottom: '0.2rem', color: 'var(--text-primary)' }}>Transfer College / Course</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Guidance, Course Switch, Scholarship Comparisons.</p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button className="btn-secondary" onClick={() => setStep(1)} style={{ padding: '16px 32px', fontSize: '1.1rem' }}>Back</button>
                <button 
                  className="btn-primary" 
                  onClick={handleNext}
                  disabled={subPath === null}
                  style={{ opacity: subPath === null ? 0.5 : 1, padding: '16px 32px', fontSize: '1.1rem' }}
                >
                  Go to Dashboard <ArrowRight size={20} />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
