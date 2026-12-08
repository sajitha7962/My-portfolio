import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function fetchProjects() {
  const response = await apiClient.get('/projects');
  return response.data;
}

export async function fetchProjectBySlug(slug) {
  const response = await apiClient.get(`/projects/${encodeURIComponent(slug)}`);
  return response.data;
}

export async function fetchAchievements() {
  const response = await apiClient.get('/achievements');
  return response.data;
}

export async function sendContactMessage(payload) {
  const response = await apiClient.post('/contact', payload);
  return response.data;
}

export default apiClient;
