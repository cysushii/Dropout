import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BookOpen, LayoutDashboard, Settings, 
  UserCircle, LogOut, Bell
} from 'lucide-react';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = () => {
    if (location.pathname.includes('transfer')) return 'Transfer';
    if (location.pathname.includes('job')) return 'Job Path';
    return 'Counseling';
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '3rem', cursor: 'pointer' }} onClick={() => navigate('/')}>
          <div style={{ background: 'var(--accent-primary)', padding: '8px', borderRadius: '12px' }}>
            <BookOpen size={24} color="#fff" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>Leap</h2>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div 
            style={{ 
              display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', 
              borderRadius: '12px', cursor: 'pointer',
              background: 'var(--bg-secondary)', color: 'var(--accent-primary)',
              fontWeight: 600
            }}
          >
            <LayoutDashboard size={20} />
            {getActiveTab()}
          </div>
          
          <div 
            style={{ 
              display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', 
              borderRadius: '12px', cursor: 'pointer',
              color: 'var(--text-muted)'
            }}
          >
            <Settings size={20} />
            Settings
          </div>
        </nav>

        <div 
          onClick={() => navigate('/')}
          style={{ 
            display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', 
            borderRadius: '12px', cursor: 'pointer', color: '#ef4444',
            marginTop: 'auto'
          }}
        >
          <LogOut size={20} />
          Sign Out
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        <div className="topbar">
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', position: 'relative' }}>
              <Bell size={24} color="var(--text-muted)" />
              <span style={{ 
                position: 'absolute', top: 0, right: 0, width: 8, height: 8, 
                background: '#ef4444', borderRadius: '50%' 
              }}/>
            </button>
            <div style={{ width: '1px', height: '32px', background: 'var(--border-color)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UserCircle size={28} color="var(--accent-primary)" />
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Student Profile</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>BCA 2nd Year</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Child dashboard pages injection */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          style={{ flex: 1, display: 'flex' }}
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
}
