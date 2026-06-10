import api from './api';

export const fetchProjects = (params) => api.get('/projects', { params });
export const fetchSkills = (params) => api.get('/skills', { params });
export const fetchExperience = (params) => api.get('/experience', { params });
export const fetchEducation = (params) => api.get('/education', { params });
export const submitContact = (payload) => api.post('/contact', payload);

export const fetchMessages = (params) => api.get('/contact', { params });
export const deleteMessage = (id) => api.delete(`/contact/${id}`);
export const createProject = (payload) => api.post('/projects', payload);
export const updateProject = (id, payload) => api.put(`/projects/${id}`, payload);
export const deleteProject = (id) => api.delete(`/projects/${id}`);
export const createSkill = (payload) => api.post('/skills', payload);
export const updateSkill = (id, payload) => api.put(`/skills/${id}`, payload);
export const deleteSkill = (id) => api.delete(`/skills/${id}`);
export const createExperience = (payload) => api.post('/experience', payload);
export const updateExperience = (id, payload) => api.put(`/experience/${id}`, payload);
export const deleteExperience = (id) => api.delete(`/experience/${id}`);
export const createEducation = (payload) => api.post('/education', payload);
export const updateEducation = (id, payload) => api.put(`/education/${id}`, payload);
export const deleteEducation = (id) => api.delete(`/education/${id}`);
