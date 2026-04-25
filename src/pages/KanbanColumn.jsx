import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import SortableIssueCard from './SortableIssueCard';

export default function KanbanColumn({ column, issues }) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <div className="kanban-col-wrapper glass-panel">
      <div className="col-header">
        <h3 className={`glow-text glow-${column.color}`}>{column.title}</h3>
        <span className="col-count">{issues.length}</span>
      </div>
      
      <div 
        className={`col-content ${isOver ? 'drag-over' : ''}`}
        ref={setNodeRef}
      >
        <SortableContext 
          items={issues.map(i => i.id)} 
          strategy={verticalListSortingStrategy}
        >
          {issues.map(issue => (
            <SortableIssueCard key={issue.id} issue={issue} />
          ))}
        </SortableContext>
        
        {issues.length === 0 && (
          <div className="empty-state">Drop issues here</div>
        )}
      </div>
    </div>
  );
}
