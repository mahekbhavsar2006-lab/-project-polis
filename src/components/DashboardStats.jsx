import { motion } from 'framer-motion';
import { useIssues } from '../context/IssueContext';
import { Activity, CheckCircle, MapPin, TrendingUp } from 'lucide-react';
import './DashboardStats.css';

export default function DashboardStats() {
  const { stats } = useIssues();

  const statCards = [
    { label: 'Total Issues', value: stats.totalIssues, icon: <MapPin size={20} />, color: 'cyan' },
    { label: 'Resolution Rate', value: `${stats.resolutionRate}%`, icon: <CheckCircle size={20} />, color: 'teal' },
    { label: 'Top Category', value: stats.topCategory, icon: <TrendingUp size={20} />, color: 'purple' },
    { label: 'Active Zones', value: 'Alpha', icon: <Activity size={20} />, color: 'orange' }, // Dummy active zone
  ];

  return (
    <div className="dashboard-stats">
      {statCards.map((stat, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={`stat-card glass-panel glow-${stat.color}`}
        >
          <div className="stat-icon-wrapper">
            {stat.icon}
          </div>
          <div className="stat-content">
            <p className="stat-label">{stat.label}</p>
            <h3 className="stat-value">{stat.value}</h3>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
