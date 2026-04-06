import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building, CheckCircle, Calculator, Phone,
  Search, BookOpen, Quote, TrendingUp
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const quotes = [
  "Education is the passport to the future, for tomorrow belongs to those who prepare for it today. - Malcolm X",
  "The beautiful thing about learning is nobody can take it away from you. - B.B. King",
  "An investment in knowledge pays the best interest. - Benjamin Franklin",
  "The only person who is educated is the one who has learned how to learn and change. - Carl Rogers",
  "Your attitude, not your aptitude, will determine your altitude. - Zig Ziglar",
  "It does not matter how slowly you go as long as you do not stop. - Confucius",
  "Success is no accident. It is hard work, perseverance, learning, studying, sacrifice. - Pele",
  "You don't have to be great to start, but you have to start to be great. - Zig Ziglar",
  "The expert in anything was once a beginner. - Helen Hayes",
  "The mind is not a vessel to be filled, but a fire to be kindled. - Plutarch",
  "Live as if you were to die tomorrow. Learn as if you were to live forever. - Mahatma Gandhi",
  "Education is not preparation for life; education is life itself. - John Dewey",
  "Genius is 1% inspiration and 99% perspiration. - Thomas Edison",
  "I find that the harder I work, the more luck I seem to have. - Thomas Jefferson",
  "Do not let what you cannot do interfere with what you can do. - John Wooden",
  "Learning is a treasure that will follow its owner everywhere. - Chinese Proverb",
  "The roots of education are bitter, but the fruit is sweet. - Aristotle",
  "Motivation is what gets you started. Habit is what keeps you going. - Jim Ryun",
  "Success is the sum of small efforts, repeated day in and day out. - Robert Collier",
  "The secret to getting ahead is getting started. - Mark Twain",
  "Believe you can and you're halfway there. - Theodore Roosevelt",
  "A journey of a thousand miles begins with a single step. - Lao Tzu",
  "Fall seven times and stand up eight. - Japanese Proverb",
  "It always seems impossible until it's done. - Nelson Mandela",
  "Start where you are. Use what you have. Do what you can. - Arthur Ashe",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "What we learn with pleasure we never forget. - Alfred Mercier",
  "Experience is a hard teacher because she gives the test first, the lesson afterwards. - Vernon Law",
  "You learn something every day if you pay attention. - Ray LeBlond",
  "You cannot open a book without learning something. - Confucius",
  "A mind is a fire to be kindled, not a vessel to be filled. - Plutarch",
  "Nine-tenths of education is encouragement. - Anatole France",
  "He who opens a school door, closes a prison. - Victor Hugo",
  "They cannot stop me. I will get my education, if it is in the home, school, or anyplace. - Malala Yousafzai",
  "Education is the most powerful weapon which you can use to change the world. - Nelson Mandela",
  "Every student can learn, just not on the same day, or the same way. - George Evans",
  "The giving of love is an education in itself. - Eleanor Roosevelt",
  "Teaching is a very noble profession that shapes the character, caliber, and future of an individual. - APJ Abdul Kalam",
  "The whole purpose of education is to turn mirrors into windows. - Sydney J. Harris",
  "Education without values, as useful as it is, seems rather to make man a more clever devil. - C.S. Lewis",
  "Intellectual growth should commence at birth and cease only at death. - Albert Einstein",
  "To educate a person in the mind but not in morals is to educate a menace to society. - Theodore Roosevelt",
  "Education is not the learning of facts, but the training of the mind to think. - Albert Einstein",
  "Change is the end result of all true learning. - Leo Buscaglia",
  "Education costs money. But then so does ignorance. - Sir Claus Moser",
  "Learning never exhausts the mind. - Leonardo da Vinci",
  "Formal education will make you a living; self-education will make you a fortune. - Jim Rohn",
  "A human being is not attaining his full heights until he is educated. - Horace Mann",
  "Education is the premise of progress, in every society, in every family. - Kofi Annan",
  "The only real failure in life is one not learned from. - Anthony J. D'Angelo"
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function DashboardTransfer() {
  const navigate = useNavigate();
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex(prev => (prev + 1) % quotes.length);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column' }}>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 className="title">Transfer & Continuation Path</h1>
            <p className="subtitle">You have 45 active ABC Credits under NEP. Claim horizontal mobility seamlessly.</p>
          </div>
          <button className="btn-secondary" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)', background: 'white' }} onClick={() => navigate(-1)}>
            <TrendingUp size={24} /> Back to Dashboard
          </button>
        </div>

        {/* 50 Quote Rotator component requested by user */}
        <div className="card" style={{ padding: '2rem 4rem', display: 'flex', alignItems: 'center', gap: '2rem', background: 'var(--bg-secondary)', border: '2px dashed var(--accent-primary)' }}>
           <Quote size={40} color="var(--accent-primary)" style={{ opacity: 0.5 }} />
           <AnimatePresence mode="wait">
             <motion.p key={quoteIndex} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.5 }} style={{ fontSize: '1.6rem', fontWeight: 500, fontStyle: 'italic', margin: 0, flex: 1 }}>
               "{quotes[quoteIndex].split(' - ')[0]}" <strong style={{ color: 'var(--accent-primary)', fontSize: '1.4rem' }}>— {quotes[quoteIndex].split(' - ')[1]}</strong>
             </motion.p>
           </AnimatePresence>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '3rem', flex: 1 }}>
          
          <motion.div variants={itemVariants} className="card" style={{ gridColumn: 'span 8', padding: '3.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '15px' }}><Building color="var(--accent-primary)" size={35}/> Transfer Mapping</h3>
            
            <div style={{ background: '#f8fafc', padding: '2.5rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '1.5rem', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                 <Search size={28} color="var(--text-muted)" />
                 <input type="text" placeholder="Search target colleges..." style={{ flex: 1, padding: '20px', fontSize: '1.4rem', border: 'none', outline: 'none', background: 'transparent' }} />
              </div>
              <button className="btn-primary" style={{ width: '100%', fontSize: '1.4rem' }} onClick={() => navigate('/college-transfer-process')}>Start Compatibility Search</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div className="card-hoverable" onClick={() => navigate('/bridge-courses')} style={{ padding: '2.5rem', borderRadius: '20px', background: 'var(--bg-secondary)', cursor: 'pointer', border: '1px solid transparent' }}>
                <BookOpen size={35} color="var(--accent-primary)" style={{ marginBottom: '1.5rem' }} />
                <h4 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>Short Bridge Courses</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.5 }}>Fill credit gaps (like Math II) to transfer out of BCA directly into BSc IT.</p>
              </div>

              <div className="card-hoverable" onClick={() => navigate('/aid-calculator')} style={{ padding: '2.5rem', borderRadius: '20px', background: 'var(--bg-secondary)', cursor: 'pointer', border: '1px solid transparent' }}>
                <Calculator size={35} color="var(--accent-primary)" style={{ marginBottom: '1.5rem' }} />
                <h4 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>Aid & Fee Calculator</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.5 }}>View exact out-of-pocket costs with CM Scholarships integrated.</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            
            <div className="card" style={{ padding: '3.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>NEP ABC Status</h3>
              <div style={{ background: '#ecfdf5', padding: '2rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', border: '1px solid #10b981' }}>
                 <CheckCircle size={40} color="#10b981" />
                 <div>
                   <div style={{ fontWeight: 800, fontSize: '1.6rem', color: '#064e3b' }}>Validated</div>
                   <div style={{ color: '#047857', fontSize: '1.2rem' }}>45 Core Credits Locked</div>
                 </div>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.6, marginBottom: '2rem' }}>Your credits from Semesters 1 and 2 are frozen securely in the national database.</p>
              <button className="btn-secondary" style={{ marginTop: 'auto', width: '100%', padding: '20px' }} onClick={() => navigate('/college-transfer-process')}>View Timeline Guide</button>
            </div>

            <div className="card" style={{ padding: '3.5rem', background: '#1e1b4b', color: 'white' }}>
               <h3 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}><Phone size={32} /> Transfer Advocate</h3>
               <p style={{ fontSize: '1.3rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, marginBottom: '2.5rem' }}>Bypass the bureaucracy. Message your assigned human advocate to generate NOCs for you.</p>
               <button className="btn-secondary" style={{ width: '100%', padding: '20px', background: 'transparent', borderColor: 'rgba(255,255,255,0.3)', color: 'white' }} onClick={() => navigate('/transfer-advocate')}>Chat with Advocate</button>
            </div>

          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
