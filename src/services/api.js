import axios from 'axios';

// Base API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Include cookies for authentication
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth token and redirect to login
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

// User Authentication APIs
export const authAPI = {
  // User registration
  signin: (userData) => api.post('/api/v2/user/signin', userData),
  
  // User login
  login: (credentials) => api.post('/api/v2/user/login', credentials),
  
  // User logout
  logout: () => api.get('/api/v2/user/logout'),
  
  // Get user data
  getUserData: () => api.get('/api/v2/user/getUserData'),
  
  // Update user
  updateUser: (userData) => api.post('/api/v2/user/update', userData),
  
  // Delete user
  deleteUser: () => api.post('/api/v2/user/delete'),
  
  // Google OAuth
  googleAuth: () => process.env.REACT_APP_GOOGLE_AUTH_URL || `${API_BASE_URL}/auth/google`,
};

// Admin APIs
export const adminAPI = {
  // Get all users (admin only)
  getAllUsers: () => api.get('/api/v2/admin/getAllUserData'),
  
  // Add new user (admin only)
  addUser: (userData) => api.post('/api/v2/admin/addUser', userData),
  
  // Update user (admin only)
  updateUser: (userData) => api.post('/api/v2/admin/updateUser', userData),
  
  // Delete user (admin only)
  deleteUser: (userData) => api.post('/api/v2/admin/deleteUser', userData),
};

// Super Admin APIs
export const superAdminAPI = {
  // Get all admin data
  getAllAdmins: () => api.get('/api/v2/superadmin/getAllAdminData'),
  
  // Update user (super admin only)
  updateUser: (userData) => api.post('/api/v2/superadmin/updateUser', userData),
};

// Content Management APIs
export const contentAPI = {
  // Get all content
  getContent: () => api.get('/api/v2/content'),
  
  // Update all content
  updateContent: (content) => api.put('/api/v2/content', content),
  
  // Get specific section content
  getSectionContent: (section) => api.get(`/api/v2/content/${section}`),
  
  // Update specific section content
  updateSectionContent: (section, content) => api.put(`/api/v2/content/${section}`, content),
  
  // Upload image (for future implementation)
  uploadImage: (formData) => api.post('/api/v2/images', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  
  // Delete image (for future implementation)
  deleteImage: (imageId) => api.delete(`/api/v2/images/${imageId}`),
};

// Blog APIs (Future implementation)
export const blogAPI = {
  // Get all blogs
  getBlogs: () => api.get('/api/v2/blogs'),
  
  // Create blog
  createBlog: (blogData) => api.post('/api/v2/blogs', blogData),
  
  // Update blog
  updateBlog: (blogId, blogData) => api.put(`/api/v2/blogs/${blogId}`, blogData),
  
  // Delete blog
  deleteBlog: (blogId) => api.delete(`/api/v2/blogs/${blogId}`),
};

export default api;
