import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { contentAPI } from '../../services/api';

const AdminContext = createContext();

const initialState = {
  user: null,
  content: {},
  images: [],
  blogs: [],
  users: [],
  loading: false,
  error: null,
};

const adminReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_CONTENT':
      return { ...state, content: action.payload };
    case 'UPDATE_CONTENT':
      return { 
        ...state, 
        content: { ...state.content, ...action.payload } 
      };
    case 'SET_IMAGES':
      return { ...state, images: action.payload };
    case 'ADD_IMAGE':
      return { ...state, images: [...state.images, action.payload] };
    case 'DELETE_IMAGE':
      return { 
        ...state, 
        images: state.images.filter(img => img.id !== action.payload) 
      };
    case 'SET_BLOGS':
      return { ...state, blogs: action.payload };
    case 'ADD_BLOG':
      return { ...state, blogs: [...state.blogs, action.payload] };
    case 'UPDATE_BLOG':
      return {
        ...state,
        blogs: state.blogs.map(blog => 
          blog.id === action.payload.id ? action.payload : blog
        )
      };
    case 'DELETE_BLOG':
      return { 
        ...state, 
        blogs: state.blogs.filter(blog => blog.id !== action.payload) 
      };
    case 'SET_USERS':
      return { ...state, users: action.payload };
    default:
      return state;
  }
};

export const AdminProvider = ({ children }) => {
  const [state, dispatch] = useReducer(adminReducer, initialState);

  // Load content on mount
  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      const response = await contentAPI.getContent();
      dispatch({ type: 'SET_CONTENT', payload: response.data.data });
    } catch (error) {
      console.error('Error loading content:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const saveContent = async (contentData) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await contentAPI.updateContent(contentData);
      if (response.data.success) {
        dispatch({ type: 'SET_CONTENT', payload: response.data.data });
        return { success: true, message: 'Content saved successfully!' };
      } else {
        throw new Error(response.data.message || 'Failed to save content');
      }
    } catch (error) {
      console.error('Error saving content:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to save content';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const saveSectionContent = async (section, sectionData) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await contentAPI.updateSectionContent(section, sectionData);
      if (response.data.success) {
        // Update only the specific section in state
        dispatch({ 
          type: 'UPDATE_CONTENT', 
          payload: { [section]: response.data.data }
        });
        return { success: true, message: `${section} content saved successfully!` };
      } else {
        throw new Error(response.data.message || 'Failed to save content');
      }
    } catch (error) {
      console.error('Error saving section content:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to save content';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const updateContent = (content) => {
    dispatch({ type: 'UPDATE_CONTENT', payload: content });
  };

  const addImage = (image) => {
    dispatch({ type: 'ADD_IMAGE', payload: image });
  };

  const deleteImage = (imageId) => {
    dispatch({ type: 'DELETE_IMAGE', payload: imageId });
  };

  const addBlog = (blog) => {
    dispatch({ type: 'ADD_BLOG', payload: blog });
  };

  const updateBlog = (blog) => {
    dispatch({ type: 'UPDATE_BLOG', payload: blog });
  };

  const deleteBlog = (blogId) => {
    dispatch({ type: 'DELETE_BLOG', payload: blogId });
  };

  const value = {
    ...state,
    setLoading,
    setError,
    updateContent,
    addImage,
    deleteImage,
    addBlog,
    updateBlog,
    deleteBlog,
    dispatch,
    loadContent,
    saveContent,
    saveSectionContent,
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
