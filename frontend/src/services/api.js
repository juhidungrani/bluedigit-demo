import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const imageAPI = {
  generate: (prompt, headerText, footerText) => 
    api.post('/generate', { prompt, headerText, footerText }),
  
  list: (limit = 50, offset = 0) => 
    api.get('/images', { params: { limit, offset } }),
  
  get: (id) => 
    api.get(`/images/${id}`),
  
  getImageUrl: (date, filename) => 
    `/api/images/${date}/${filename}`,

  deleteImage(date, filename) {
    return api.delete(`/images/${date}/${filename}`);
  }
};

export const configAPI = {
  get: () => 
    api.get('/config'),
  
  update: (config) => 
    api.put('/config', config)
};

export const scheduleAPI = {
  get: () => 
    api.get('/schedule'),
  
  update: (schedule) => 
    api.post('/schedule', schedule)
};

export default api;

