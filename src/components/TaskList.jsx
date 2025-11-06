import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, loading, onUpdateTask, onDeleteTask, onEditTask, filter }) => {
  if (loading) {
    return (
      <div>
        {[...Array(3)].map((_, i) => (
          <div key={i} style={{
            background: 'white',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1rem',
            opacity: 0.6
          }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{
                width: '20px',
                height: '20px',
                backgroundColor: '#f3f4f6',
                borderRadius: '50%'
              }}></div>
              <div style={{ flex: 1 }}>
                <div style={{
                  height: '1rem',
                  backgroundColor: '#f3f4f6',
                  marginBottom: '0.5rem',
                  width: '50%'
                }}></div>
                <div style={{
                  height: '0.75rem',
                  backgroundColor: '#f3f4f6',
                  width: '30%'
                }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
        <h3 style={{ marginBottom: '0.5rem' }}>Aucune tâche</h3>
        <p>
          {filter === 'completed' 
            ? 'Aucune tâche complétée.' 
            : filter === 'active' 
              ? 'Aucune tâche active.' 
              : 'Commencez par créer une nouvelle tâche.'}
        </p>
      </div>
    );
  }

  return (
    <div>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={onUpdateTask}
          onDelete={onDeleteTask}
          onEdit={onEditTask}
        />
      ))}
    </div>
  );
};

export default TaskList;