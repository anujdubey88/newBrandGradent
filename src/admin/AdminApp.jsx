import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, CssBaseline } from '@mui/material';
import AdminSidebar from './components/AdminSidebar';
import AdminNavbar from './components/AdminNavbar';
import AdminLogin from './pages/AdminLogin';
import Dashboard from './pages/Dashboard';
import ContentManagement from './pages/ContentManagement';
import ImageManagement from './pages/ImageManagement';
import BlogManagement from './pages/BlogManagement';
import UserManagement from './pages/UserManagement';
import Settings from './pages/Settings';
import { AdminProvider } from './context/AdminContext';

const AdminApp = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <AdminProvider>
      <Box sx={{ display: 'flex', height: '100vh' }}>
        <CssBaseline />
        <AdminNavbar 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen}
        />
        <AdminSidebar 
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            bgcolor: 'background.default',
            marginTop: '64px',
            marginLeft: '20px',
            transition: 'margin-left 0.3s ease',
            height: 'calc(100vh - 64px)',
            overflow: 'auto',
          }}
        >
          <Box sx={{ p: 3, height: '100%' }}>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/content" element={<ContentManagement />} />
              <Route path="/images" element={<ImageManagement />} />
              <Route path="/blogs" element={<BlogManagement />} />
              <Route path="/users" element={<UserManagement />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
            </Routes>
          </Box>
        </Box>
      </Box>
    </AdminProvider>
  );
};

export default AdminApp;
