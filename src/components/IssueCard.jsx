import { motion } from 'framer-motion';
import { ArrowUpCircle, Clock, ChevronRight, Check } from 'lucide-react';
import { useIssues } from '../context/IssueContext';
import './IssueCard.css';

export default function IssueCard({ issue, isDragging, isOverlay }) {
  const { upvoteIssue, updateIssueStatus } = useIssues();

  const getCategoryColor = (category) => {
    switch (category) {
      case 'infrastructure': return 'var(--status-new)';
      case 'sanitation': return 'var(--status-progress)';
      case 'safety': return 'var(--category-safety)';
      case 'greenery': return 'var(--status-resolved)';
      default: return 'var(--text-muted)';
    }
  };

  const formattedDate = new Date(issue.createdAt).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric'
  });

  const cardClasses = [
    'issue-card',
    'glass-panel',
    isDragging ? 'dragging' : '',
    isOverlay ? 'overlay' : ''
  ].filter(Boolean).join(' ');

  return (
    <motion.div
      layout
      className={cardClasses}
      style={{
        borderLeft: `4px solid ${getCategoryColor(issue.category)}`,
        opacity: isDragging && !isOverlay ? 0.3 : 1,
      }}
    >
      <div className="card-top">
        <span className="category-tag" style={{ color: getCategoryColor(issue.category), backgroundColor: `${getCategoryColor(issue.category)}20` }}>
          {issue.category}
        </span>
        <div className="date-tag">
          <Clock size={12} />
          <span>{formattedDate}</span>
        </div>
      </div>
      
      <h4 className="card-title">{issue.title}</h4>
      
      <div className="card-bottom">
        <div className="card-actions-left">
          {issue.status === 'new' && (
            <button 
              className="action-btn btn-progress"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                updateIssueStatus(issue.id, 'in_progress');
              }}
            >
              <ChevronRight size={14} />
              Start
            </button>
          )}
          {issue.status === 'in_progress' && (
            <button 
              className="action-btn btn-resolve"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                updateIssueStatus(issue.id, 'resolved');
              }}
            >
              <Check size={14} />
              Resolve
            </button>
          )}
        </div>

        <button 
          className="upvote-btn" 
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            upvoteIssue(issue.id);
          }}
        >
          <ArrowUpCircle size={18} />
          <span>{issue.votes}</span>
        </button>
      </div>
    </motion.div>
  );
}
