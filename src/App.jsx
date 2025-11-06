import React, { useState, useEffect } from 'react';
import { taskService } from './services/api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import SearchBar from './components/SearchBar';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Charger les tâches
  const loadTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const tasksData = await taskService.getAll();
      setTasks(tasksData);
    } catch (err) {
      setError('Erreur lors du chargement des tâches');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Filtrer les tâches
  useEffect(() => {
    let result = tasks;

    if (filter === 'active') {
      result = result.filter(task => !task.completed);
    } else if (filter === 'completed') {
      result = result.filter(task => task.completed);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(task => 
        task.title.toLowerCase().includes(term) ||
        (task.description && task.description.toLowerCase().includes(term))
      );
    }

    setFilteredTasks(result);
  }, [tasks, filter, searchTerm]);

  // Statistiques
  const taskStats = {
    total: tasks.length,
    active: tasks.filter(task => !task.completed).length,
    completed: tasks.filter(task => task.completed).length
  };

  // Gestion des tâches
  const handleCreateTask = async (taskData) => {
    setLoading(true);
    setError('');
    try {
      await taskService.create(taskData);
      await loadTasks();
      setShowForm(false);
      setSuccess('Tâche créée avec succès');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Erreur lors de la création de la tâche');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTask = async (id, updates) => {
    setError('');
    try {
      await taskService.update(id, updates);
      await loadTasks();
      setSuccess('Tâche mise à jour avec succès');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Erreur lors de la mise à jour de la tâche');
    }
  };

  const handleDeleteTask = async (id) => {
    setError('');
    try {
      await taskService.delete(id);
      await loadTasks();
      setSuccess('Tâche supprimée avec succès');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Erreur lors de la suppression de la tâche');
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setShowForm(false);
  };

  const handleSubmitForm = (formData) => {
    if (editingTask) {
      handleUpdateTask(editingTask.id, formData);
      setEditingTask(null);
    } else {
      handleCreateTask(formData);
    }
    setShowForm(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <header style={{
        backgroundColor: 'white',
        padding: '1rem 0',
        borderBottom: '1px solid #e0e0e0',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <h1 style={{ margin: 0, color: '#333' }}>Todo App</h1>
          <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>
            Gestionnaire de tâches
          </p>
        </div>
      </header>

      <main style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '2rem 1rem'
      }}>
        {/* Messages */}
        {error && (
          <div style={{
            padding: '1rem',
            borderRadius: '4px',
            marginBottom: '1rem',
            backgroundColor: '#f8d7da',
            color: '#721c24',
            border: '1px solid #f5c6cb'
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            padding: '1rem',
            borderRadius: '4px',
            marginBottom: '1rem',
            backgroundColor: '#d4edda',
            color: '#155724',
            border: '1px solid #c3e6cb'
          }}>
            {success}
          </div>
        )}

        {/* Bouton nouvelle tâche */}
        {!showForm && (
          <div style={{ marginBottom: '2rem' }}>
            <button
              onClick={() => setShowForm(true)}
              style={{
                padding: '0.5rem 1rem',
                border: 'none',
                borderRadius: '4px',
                backgroundColor: '#007bff',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <span>+</span>
              <span>Nouvelle tâche</span>
            </button>
          </div>
        )}

        {/* Formulaire */}
        {showForm && (
          <TaskForm
            onSubmit={handleSubmitForm}
            initialData={editingTask || {}}
            onCancel={handleCancelEdit}
            loading={loading}
          />
        )}

        {/* Barre de recherche et filtres */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filter={filter}
          onFilterChange={setFilter}
          taskStats={taskStats}
        />

        {/* Liste des tâches */}
        <TaskList
          tasks={filteredTasks}
          loading={loading}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
          onEditTask={handleEditTask}
          filter={filter}
        />
      </main>
    </div>
  );
}

export default App;