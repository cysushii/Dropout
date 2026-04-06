import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, HeartHandshake, Milestone } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <header style={{ padding: '2rem 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'var(--accent-primary)', padding: '8px', borderRadius: '12px' }}>
            <BookOpen size={28} color="#fff" />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>Leap</h1>
        </div>
        <button className="btn-secondary" onClick={() => navigate('/login')}>
          Login to Dashboard
        </button>
      </header>

      {/* Hero Section */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '4rem 5%' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: '800px' }}
        >
          <span style={{ padding: '6px 16px', background: 'var(--bg-secondary)', color: 'var(--accent-primary)', borderRadius: '20px', fontWeight: 600, fontSize: '0.9rem', marginBottom: '2rem', display: 'inline-block' }}>
            Govt. of Rajasthan Smart Education
          </span>
          <h2 style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1, marginBottom: '2rem' }}>
            Your Educational Journey, <br/> <span style={{ color: 'var(--accent-primary)' }}>Reimagined.</span>
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '3rem' }}>
            Leap is an AI-powered counseling and dropout prediction system. 
            Whether you need help staying on track, switching courses, or pivoting to the workforce, 
            we provide the roadmap you need.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <button className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }} onClick={() => navigate('/login')}>
              Get Started <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Features Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '6rem', maxWidth: '1000px', width: '100%' }}
        >
          <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
            <HeartHandshake size={32} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Personalized Counseling</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Connect with AI Mentors and academic advisors who understand your unique challenges.</p>
          </div>
          <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
            <BookOpen size={32} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Course Switching</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Seamless tools to transfer colleges or find better internet courses tailored for you.</p>
          </div>
           <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
            <Milestone size={32} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Job & Skill Exits</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>If you decide to leave, we provide immediate pathways to micro-certifications and jobs.</p>
          </div>
        </motion.div>
      </main>

    </div>
  );
}
