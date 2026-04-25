import { motion } from 'framer-motion';
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors 
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useState } from 'react';
import { useIssues } from '../context/IssueContext';
import IssueCard from '../components/IssueCard';
import KanbanColumn from './KanbanColumn';
import './KanbanPage.css';

export default function KanbanPage() {
  const { issues, updateIssueStatus } = useIssues();
  const [activeId, setActiveId] = useState(null);

  const columns = [
    { id: 'new', title: 'New Issues', color: 'cyan' },
    { id: 'in_progress', title: 'In Progress', color: 'purple' },
    { id: 'resolved', title: 'Resolved', color: 'teal' }
  ];

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    setActiveId(null);
    const { active, over } = event;

    if (!over) return;

    // The over id could be a column id (if dropping on empty column)
    // or an issue id (if dropping on another card)
    const activeIssue = issues.find(i => i.id === active.id);
    let destinationStatus = over.id;

    // If dropped over an issue, find that issue's status
    const overIssue = issues.find(i => i.id === over.id);
    if (overIssue) {
      destinationStatus = overIssue.status;
    }

    if (activeIssue && activeIssue.status !== destinationStatus) {
      updateIssueStatus(activeIssue.id, destinationStatus);
    }
  };

  const activeIssue = activeId ? issues.find(i => i.id === activeId) : null;

  return (
    <motion.div 
      className="page-container kanban-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <DndContext 
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-board">
          {columns.map(column => {
            const columnIssues = issues.filter(issue => issue.status === column.id);
            
            return (
              <KanbanColumn 
                key={column.id} 
                column={column} 
                issues={columnIssues} 
              />
            );
          })}
        </div>

        <DragOverlay>
          {activeIssue ? <IssueCard issue={activeIssue} isOverlay /> : null}
        </DragOverlay>
      </DndContext>
    </motion.div>
  );
}
