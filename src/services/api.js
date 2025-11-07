import axios from 'axios';

// URL complète de votre API
const API_BASE_URL = 'https://todo-api-yubz.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const taskService = {
  getAll: async () => {
    const response = await api.get('/tasks');
    return response.data;
  },

  create: async (taskData) => {
    const response = await api.post('/tasks', taskData);
    return response.data;
  },

  update: async (id, updates) => {
    const response = await api.put(`/tasks/${id}`, updates);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  }
};