import React, { useState } from 'react';

const TaskItem = ({ task, onUpdate, onDelete, onEdit }) => {
  const [loading, setLoading] = useState(false);

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      await onUpdate(task.id, { completed: !task.completed });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      setLoading(true);
      try {
        await onDelete(task.id);
      } finally {
        setLoading(false);
      }
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return { background: '#fef2f2', color: '#dc2626' };
      case 'medium': return { background: '#fffbeb', color: '#d97706' };
      case 'low': return { background: '#f0fdf4', color: '#16a34a' };
      default: return { background: '#f3f4f6', color: '#374151' };
    }
  };

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high': return 'Haute';
      case 'medium': return 'Moyenne';
      case 'low': return 'Basse';
      default: return priority;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

  return (
    <div style={{
      background: 'white',
      padding: '1rem',
      borderRadius: '8px',
      marginBottom: '1rem',
      borderLeft: `4px solid ${task.completed ? '#28a745' : isOverdue ? '#dc3545' : '#007bff'}`,
      opacity: task.completed ? 0.7 : 1
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
        <button
          onClick={handleToggleComplete}
          disabled={loading}
          style={{
            width: '20px',
            height: '20px',
            border: '2px solid #ddd',
            borderRadius: '50%',
            backgroundColor: task.completed ? '#28a745' : 'transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            opacity: loading ? 0.5 : 1
          }}
        >
          {task.completed && '✓'}
        </button>

        <div style={{ flex: 1 }}>
          <h3 style={{ 
            margin: '0 0 0.5rem 0',
            textDecoration: task.completed ? 'line-through' : 'none',
            color: task.completed ? '#666' : '#333'
          }}>
            {task.title}
          </h3>
          
          {task.description && (
            <p style={{ color: '#666', margin: '0 0 1rem 0' }}>{task.description}</p>
          )}

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{
              padding: '0.25rem 0.5rem',
              borderRadius: '1rem',
              fontSize: '0.75rem',
              fontWeight: '500',
              ...getPriorityColor(task.priority)
            }}>
              {getPriorityText(task.priority)}
            </span>

            {task.dueDate && (
              <span style={{
                padding: '0.25rem 0.5rem',
                borderRadius: '1rem',
                fontSize: '0.75rem',
                backgroundColor: isOverdue ? '#fef2f2' : '#eff6ff',
                color: isOverdue ? '#dc2626' : '#1d4ed8'
              }}>
                {formatDate(task.dueDate)}
                {isOverdue && ' - En retard'}
              </span>
            )}

            <span style={{
              padding: '0.25rem 0.5rem',
              borderRadius: '1rem',
              fontSize: '0.75rem',
              backgroundColor: '#f3f4f6',
              color: '#374151'
            }}>
              Créé le {formatDate(task.createdAt)}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.25rem' }}>
          <button
            onClick={() => onEdit(task)}
            disabled={loading}
            style={{
              padding: '0.5rem',
              border: 'none',
              borderRadius: '4px',
              backgroundColor: '#6c757d',
              color: 'white',
              cursor: 'pointer',
              opacity: loading ? 0.5 : 1
            }}
            title="Modifier"
          >
            modifier
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            style={{
              padding: '0.5rem',
              border: 'none',
              borderRadius: '4px',
              backgroundColor: '#dc3545',
              color: 'white',
              cursor: 'pointer',
              opacity: loading ? 0.5 : 1
            }}
            title="Supprimer"
          >
            supprimer
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;