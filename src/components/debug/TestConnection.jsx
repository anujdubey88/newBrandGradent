import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { adminAPI } from '../../services/api';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Alert,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
} from '@mui/material';

const TestConnection = () => {
  const { user, isAuthenticated } = useAuth();
  const [connectionStatus, setConnectionStatus] = useState('Not tested');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const testServerConnection = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('http://localhost:4000/api/v2/admin/getAllUserData', {
        method: 'GET',
        credentials: 'include', // Include cookies
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setConnectionStatus('Connected ✅');
        setUsers(data.users || []);
      } else {
        setConnectionStatus('Connection failed ❌');
        setError(`Error: ${response.status} - ${response.statusText}`);
      }
    } catch (error) {
      setConnectionStatus('Connection failed ❌');
      setError(`Network error: ${error.message}`);
    }
    
    setLoading(false);
  };

  const testWithAPI = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await adminAPI.getAllUsers();
      setConnectionStatus('API Connected ✅');
      setUsers(response.data.users || []);
    } catch (error) {
      setConnectionStatus('API Connection failed ❌');
      setError(`API error: ${error.message}`);
    }
    
    setLoading(false);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Server Connection Test
        </Typography>

        <Box mb={3}>
          <Typography variant="h6">Authentication Status:</Typography>
          <Typography color={isAuthenticated ? 'success.main' : 'error.main'}>
            {isAuthenticated ? 'Authenticated ✅' : 'Not Authenticated ❌'}
          </Typography>
          {user && (
            <Typography variant="body2">
              Logged in as: {user.email} ({user.role || 'user'})
            </Typography>
          )}
        </Box>

        <Box mb={3}>
          <Typography variant="h6">Server Connection:</Typography>
          <Typography>{connectionStatus}</Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box mb={3}>
          <Button
            variant="contained"
            onClick={testServerConnection}
            disabled={loading}
            sx={{ mr: 2 }}
          >
            {loading ? <CircularProgress size={24} /> : 'Test Direct Connection'}
          </Button>
          
          <Button
            variant="outlined"
            onClick={testWithAPI}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Test API Connection'}
          </Button>
        </Box>

        {users.length > 0 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Users from Server:
            </Typography>
            <List>
              {users.slice(0, 5).map((user, index) => (
                <ListItem key={user._id || index}>
                  <ListItemText
                    primary={user.userName || user.email}
                    secondary={`Email: ${user.email} | Role: ${user.role || 'user'}`}
                  />
                </ListItem>
              ))}
            </List>
            {users.length > 5 && (
              <Typography variant="body2" color="text.secondary">
                ... and {users.length - 5} more users
              </Typography>
            )}
          </Box>
        )}

        <Box mt={4}>
          <Typography variant="h6" gutterBottom>
            Connection Details:
          </Typography>
          <Typography variant="body2">
            • Client URL: http://localhost:3001 (or current port)
          </Typography>
          <Typography variant="body2">
            • Server URL: http://localhost:4000
          </Typography>
          <Typography variant="body2">
            • CORS Origin: {window.location.origin}
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default TestConnection;
