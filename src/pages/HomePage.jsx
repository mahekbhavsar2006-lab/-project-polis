import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Map, Kanban, RefreshCw, ThumbsUp, ChevronRight } from 'lucide-react';
import { useIssues } from '../context/IssueContext';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();
  const { stats } = useIssues();

  const features = [
    {
      icon: <Map className="feat-icon glow-cyan" />,
      title: 'Interactive Map Reporting',
      desc: 'Pinpoint precise locations of civic issues using our grid-based spatial interface.'
    },
    {
      icon: <Kanban className="feat-icon glow-purple" />,
      title: 'Kanban Workflow',
      desc: 'Track the lifecycle of every reported issue from New to Resolved via drag-and-drop.'
    },
    {
      icon: <RefreshCw className="feat-icon glow-teal" />,
      title: 'Real-Time Sync',
      desc: 'Global state ensures the map and kanban boards are always perfectly synchronized.'
    },
    {
      icon: <ThumbsUp className="feat-icon glow-orange" />,
      title: 'Community Voting',
      desc: 'Prioritize the most critical infrastructure problems through community upvoting.'
    }
  ];

  const steps = [
    { step: 1, title: 'Report', desc: 'Click on the map to drop a pin' },
    { step: 2, title: 'Track', desc: 'Monitor the card in the Kanban board' },
    { step: 3, title: 'Resolve', desc: 'City officials update the status to Resolved' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="home-page page-container">
      {/* Hero Section */}
      <motion.section 
        className="hero-section"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Project <span className="text-gradient">Polis</span>
          </motion.h1>
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Smart Civic Issue Tracking & Resolution Platform
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Report, track, and resolve community issues in real time with spatial intelligence.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <button className="btn-primary" onClick={() => navigate('/map')}>
              <Map size={18} /> View Map
            </button>
            <button className="btn-secondary" onClick={() => navigate('/kanban')}>
              <Kanban size={18} /> Open Kanban Board
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Live Stats Preview */}
      <motion.section 
        className="stats-preview"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div variants={itemVariants} className="stat-box glass-panel">
          <span className="stat-label">Total Issues</span>
          <span className="stat-number glow-cyan-text">{stats.totalIssues}</span>
        </motion.div>
        <motion.div variants={itemVariants} className="stat-box glass-panel">
          <span className="stat-label">Resolution Rate</span>
          <span className="stat-number glow-teal-text">{stats.resolutionRate}%</span>
        </motion.div>
        <motion.div variants={itemVariants} className="stat-box glass-panel">
          <span className="stat-label">Active Zones</span>
          <span className="stat-number glow-purple-text">1</span>
        </motion.div>
      </motion.section>

      {/* Features Grid */}
      <motion.section 
        className="features-section"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {features.map((feat, idx) => (
          <motion.div key={idx} variants={itemVariants} className="feature-card glass-panel">
            {feat.icon}
            <h4>{feat.title}</h4>
            <p>{feat.desc}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* How it Works */}
      <motion.section 
        className="how-it-works"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2>How It Works</h2>
        <div className="steps-container">
          {steps.map((step, idx) => (
            <motion.div key={idx} variants={itemVariants} className="step-item">
              <div className="step-number glass-panel">{step.step}</div>
              <div className="step-content">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
              {idx < steps.length - 1 && <ChevronRight className="step-arrow" />}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="home-footer glass-panel">
        <p>&copy; {new Date().getFullYear()} Project Polis. Empowering smart cities.</p>
      </footer>
    </div>
  );
}
