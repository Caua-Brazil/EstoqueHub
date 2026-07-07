import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // Mantendo sua API da Etapa I
});

export default api;