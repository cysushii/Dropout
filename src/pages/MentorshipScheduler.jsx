import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CalendarDays, Clock, User, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MentorshipScheduler() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [reason, setReason] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  const handleBooking = (e) => {
    e.preventDefault();
    setIsBooked(true);
  };

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 className="title" style={{ fontSize: '3.5rem' }}>Human Counselor Booking</h1>
          <p className="subtitle" style={{ fontSize: '1.5rem' }}>Schedule a private, secure session with a verified academic psychologist or counselor.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', flex: 1 }}>
          <AnimatePresence mode="wait">
            {!isBooked ? (
              <motion.div key="form" exit={{ opacity: 0, x: -50 }} className="card" style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column' }}>
                <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                   
                   <div>
                     <label style={{ fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}><CalendarDays size={20}/> Select Date</label>
                     <input type="date" required value={selectedDate} onChange={e => setSelectedDate(e.target.value)} style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', fontSize: '1.2rem', outline: 'none' }} />
                   </div>

                   <div>
                     <label style={{ fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}><Clock size={20}/> Select Time Slot</label>
                     <select required value={selectedTime} onChange={e => setSelectedTime(e.target.value)} style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', fontSize: '1.2rem', outline: 'none', background: 'white' }}>
                        <option value="">-- Choose a slot --</option>
                        <option value="10:00 AM">10:00 AM - 10:45 AM (Dr. Sharma)</option>
                        <option value="11:30 AM">11:30 AM - 12:15 PM (Dr. Reddy)</option>
                        <option value="02:00 PM">02:00 PM - 02:45 PM (Mr. Gupta)</option>
                     </select>
                   </div>

                   <div>
                     <label style={{ fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}><User size={20}/> Primary Reason (Optional)</label>
                     <textarea placeholder="Tell the counselor what's on your mind securely..." value={reason} onChange={e => setReason(e.target.value)} style={{ width: '100%', height: '120px', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', fontSize: '1.2rem', resize: 'none', outline: 'none' }}></textarea>
                   </div>

                   <button type="submit" className="btn-primary" style={{ padding: '20px', fontSize: '1.3rem' }}>Confirm Booking Selection</button>
                </form>
              </motion.div>
            ) : (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="card" style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: '#ecfdf5', borderColor: '#a7f3d0' }}>
                 <CheckCircle size={80} color="#059669" style={{ marginBottom: '2rem' }} />
                 <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#064e3b', marginBottom: '1rem' }}>Session Booked!</h2>
                 <p style={{ fontSize: '1.4rem', color: '#065f46', lineHeight: 1.6 }}>
                   Your private counseling session has been scheduled for <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>.<br/><br/>
                   A secure Google Meet link has been sent to your student email.
                 </p>
                 <button className="btn-secondary" style={{ marginTop: '2.5rem', borderColor: '#059669', color: '#059669' }} onClick={() => navigate('/dashboard-counseling')}>Return to Dashboard</button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="card" style={{ background: 'var(--bg-secondary)', padding: '3.5rem' }}>
             <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>State-Certified Professionals</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ padding: '1.5rem', background: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-sm)' }}>
                   <h4 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 5px 0' }}>Dr. Anjali Sharma</h4>
                   <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>PhD Clinical Psychology. 12 years experience treating academic anxiety and career transition friction.</p>
                </div>
                <div style={{ padding: '1.5rem', background: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-sm)' }}>
                   <h4 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 5px 0' }}>Mr. Rahul Gupta</h4>
                   <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>M.A. Counseling. Specializes in financial stress management and family integration for students.</p>
                </div>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
