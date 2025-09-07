import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
} from '@mui/material';
import {
  TrendingUp,
  People,
  Article,
  Image,
  Visibility,
  Edit,
} from '@mui/icons-material';

const StatCard = ({ title, value, icon, color, change }) => (
  <Card>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography color="text.secondary" gutterBottom variant="h6">
            {title}
          </Typography>
          <Typography variant="h4" component="div">
            {value}
          </Typography>
          {change && (
            <Typography variant="body2" color={change > 0 ? 'success.main' : 'error.main'}>
              {change > 0 ? '+' : ''}{change}% from last month
            </Typography>
          )}
        </Box>
        <Box
          sx={{
            backgroundColor: `${color}.light`,
            borderRadius: '50%',
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {React.cloneElement(icon, { sx: { color: `${color}.main`, fontSize: 32 } })}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Visitors',
      value: '12,345',
      icon: <Visibility />,
      color: 'primary',
      change: 12.5,
    },
    {
      title: 'Published Blogs',
      value: '24',
      icon: <Article />,
      color: 'success',
      change: 8.2,
    },
    {
      title: 'Images',
      value: '156',
      icon: <Image />,
      color: 'info',
      change: -2.4,
    },
    {
      title: 'Active Users',
      value: '3',
      icon: <People />,
      color: 'warning',
      change: 0,
    },
  ];

  const recentActivities = [
    { action: 'Blog published', item: 'New Design Trends 2024', time: '2 hours ago', status: 'success' },
    { action: 'Image uploaded', item: 'hero-banner.jpg', time: '4 hours ago', status: 'info' },
    { action: 'Content updated', item: 'About page', time: '6 hours ago', status: 'primary' },
    { action: 'User created', item: 'john@example.com', time: '1 day ago', status: 'success' },
    { action: 'Blog draft saved', item: 'React Best Practices', time: '2 days ago', status: 'default' },
  ];

  const quickActions = [
    { title: 'Add New Blog', icon: <Article />, color: 'primary' },
    { title: 'Upload Images', icon: <Image />, color: 'success' },
    { title: 'Edit Content', icon: <Edit />, color: 'info' },
    { title: 'Manage Users', icon: <People />, color: 'warning' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      
      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Activity */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: '400px' }}>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            <List>
              {recentActivities.map((activity, index) => (
                <ListItem key={index}>
                  <ListItemIcon>
                    <TrendingUp />
                  </ListItemIcon>
                  <ListItemText
                    primary={activity.action}
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                        <Typography variant="body2">{activity.item}</Typography>
                        <Chip
                          label={activity.status}
                          size="small"
                          color={activity.status}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {activity.time}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '400px' }}>
            <Typography variant="h6" gutterBottom>
              Quick Actions
            </Typography>
            <Grid container spacing={2}>
              {quickActions.map((action, index) => (
                <Grid item xs={12} key={index}>
                  <Card 
                    sx={{ 
                      cursor: 'pointer',
                      '&:hover': {
                        boxShadow: 3,
                        transform: 'translateY(-2px)',
                        transition: 'all 0.3s ease',
                      }
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box
                          sx={{
                            backgroundColor: `${action.color}.light`,
                            borderRadius: '50%',
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {React.cloneElement(action.icon, { sx: { color: `${action.color}.main` } })}
                        </Box>
                        <Typography variant="body1">
                          {action.title}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
