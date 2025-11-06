import React from 'react';

const SearchBar = ({ searchTerm, onSearchChange, filter, onFilterChange, taskStats }) => {
  return (
    <div style={{
      background: 'white',
      padding: '1rem',
      borderRadius: '8px',
      marginBottom: '1rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Barre de recherche */}
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute',
            left: '0.75rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#9ca3af'
          }}>
            
          </div>
          <input
            type="text"
            placeholder="Rechercher une tâche..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem 0.5rem 0.5rem 2.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.375rem',
              fontSize: '1rem'
            }}
          />
        </div>

        {/* Filtres */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>Filtrer:</span>
          {[
            { value: 'all', label: 'Toutes', count: taskStats.total },
            { value: 'active', label: 'Actives', count: taskStats.active },
            { value: 'completed', label: 'Complétées', count: taskStats.completed }
          ].map(({ value, label, count }) => (
            <button
              key={value}
              onClick={() => onFilterChange(value)}
              style={{
                padding: '0.25rem 0.75rem',
                border: 'none',
                borderRadius: '1rem',
                fontSize: '0.75rem',
                fontWeight: '500',
                cursor: 'pointer',
                backgroundColor: filter === value ? '#007bff' : '#f3f4f6',
                color: filter === value ? 'white' : '#374151'
              }}
            >
              {label} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Statistiques */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        marginTop: '1rem', 
        fontSize: '0.875rem',
        color: '#6b7280',
        flexWrap: 'wrap'
      }}>
        <span>Total: {taskStats.total}</span>
        <span style={{ color: '#16a34a' }}>Complétées: {taskStats.completed}</span>
        <span style={{ color: '#007bff' }}>Actives: {taskStats.active}</span>
        {taskStats.total > 0 && (
          <span style={{ color: '#8b5cf6' }}>
            Progression: {Math.round((taskStats.completed / taskStats.total) * 100)}%
          </span>
        )}
      </div>
    </div>
  );
};

export default SearchBar;