import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Alert,
  Tabs,
  Tab,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Save,
  Backup,
  Security,
  Notifications,
  Palette,
  Edit,
  Delete,
  Add,
} from '@mui/icons-material';

function TabPanel({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const Settings = () => {
  const [tabValue, setTabValue] = useState(0);
  const [saveStatus, setSaveStatus] = useState(null);
  const [backupDialog, setBackupDialog] = useState(false);

  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'Brand Gradient',
    siteDescription: 'Creative Digital Agency',
    adminEmail: 'admin@brandgradient.com',
    timezone: 'UTC',
    language: 'en',
    maintenanceMode: false,
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    maxLoginAttempts: 5,
    ipWhitelist: '',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    blogComments: true,
    newUserRegistration: true,
    systemUpdates: true,
  });

  const [themeSettings, setThemeSettings] = useState({
    primaryColor: '#1976d2',
    secondaryColor: '#dc004e',
    darkMode: false,
    customLogo: '',
    favicon: '',
  });

  const [backupSettings, setBackupSettings] = useState({
    autoBackup: true,
    backupFrequency: 'daily',
    retentionPeriod: 30,
    backupLocation: 'cloud',
  });

  const [apiKeys] = useState([
    { id: 1, name: 'Google Analytics', key: 'GA-XXXXXXXXX', status: 'active' },
    { id: 2, name: 'Mailchimp', key: 'mc-XXXXXXXXX', status: 'active' },
    { id: 3, name: 'AWS S3', key: 'AKXXXXXXXXX', status: 'inactive' },
  ]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleGeneralSettingChange = (field, value) => {
    setGeneralSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSecuritySettingChange = (field, value) => {
    setSecuritySettings(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationSettingChange = (field, value) => {
    setNotificationSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleThemeSettingChange = (field, value) => {
    setThemeSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleBackupSettingChange = (field, value) => {
    setBackupSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async (settingType) => {
    try {
      setSaveStatus('saving');
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const handleBackup = async () => {
    try {
      // Simulate backup process
      await new Promise(resolve => setTimeout(resolve, 2000));
      setBackupDialog(false);
      setSaveStatus('backup-success');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
      setSaveStatus('backup-error');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const tabs = ['Settings Management'];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>

      {saveStatus && (
        <Alert 
          severity={
            saveStatus === 'success' || saveStatus === 'backup-success' ? 'success' : 
            saveStatus === 'error' || saveStatus === 'backup-error' ? 'error' : 'info'
          } 
          sx={{ mb: 3 }}
        >
          {saveStatus === 'success' && 'Settings saved successfully!'}
          {saveStatus === 'error' && 'Error saving settings. Please try again.'}
          {saveStatus === 'backup-success' && 'Backup created successfully!'}
          {saveStatus === 'backup-error' && 'Error creating backup. Please try again.'}
          {saveStatus === 'saving' && 'Saving settings...'}
        </Alert>
      )}

      <Paper>
        <Tabs value={tabValue} onChange={handleTabChange}>
          {tabs.map((tab, index) => (
            <Tab key={index} label={tab} />
          ))}
        </Tabs>

        {/* General Settings */}
        <TabPanel value={tabValue} index={0}>
          {/* General Settings Section */}
          <Typography variant="h5" gutterBottom>General Settings</Typography>
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>General Settings</Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Site Name"
                    value={generalSettings.siteName}
                    onChange={(e) => handleGeneralSettingChange('siteName', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Admin Email"
                    value={generalSettings.adminEmail}
                    onChange={(e) => handleGeneralSettingChange('adminEmail', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Site Description"
                    multiline
                    rows={3}
                    value={generalSettings.siteDescription}
                    onChange={(e) => handleGeneralSettingChange('siteDescription', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Timezone"
                    value={generalSettings.timezone}
                    onChange={(e) => handleGeneralSettingChange('timezone', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Language"
                    value={generalSettings.language}
                    onChange={(e) => handleGeneralSettingChange('language', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={generalSettings.maintenanceMode}
                        onChange={(e) => handleGeneralSettingChange('maintenanceMode', e.target.checked)}
                      />
                    }
                    label="Maintenance Mode"
                  />
                </Grid>
              </Grid>
              <Box sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  startIcon={<Save />}
                  onClick={() => handleSave('general')}
                >
                  Save General Settings
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* Security Settings Section */}
          <Typography variant="h5" gutterBottom sx={{ mt: 6 }}>Security Settings</Typography>
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Security Settings</Typography>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={securitySettings.twoFactorAuth}
                        onChange={(e) => handleSecuritySettingChange('twoFactorAuth', e.target.checked)}
                      />
                    }
                    label="Enable Two-Factor Authentication"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Session Timeout (minutes)"
                    type="number"
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => handleSecuritySettingChange('sessionTimeout', parseInt(e.target.value))}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Password Expiry (days)"
                    type="number"
                    value={securitySettings.passwordExpiry}
                    onChange={(e) => handleSecuritySettingChange('passwordExpiry', parseInt(e.target.value))}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Max Login Attempts"
                    type="number"
                    value={securitySettings.maxLoginAttempts}
                    onChange={(e) => handleSecuritySettingChange('maxLoginAttempts', parseInt(e.target.value))}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="IP Whitelist (comma separated)"
                    multiline
                    rows={2}
                    value={securitySettings.ipWhitelist}
                    onChange={(e) => handleSecuritySettingChange('ipWhitelist', e.target.value)}
                  />
                </Grid>
              </Grid>
              <Box sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  startIcon={<Security />}
                  onClick={() => handleSave('security')}
                >
                  Save Security Settings
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* Notification Settings Section */}
          <Typography variant="h5" gutterBottom sx={{ mt: 6 }}>Notification Settings</Typography>
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Notification Settings</Typography>
              <List>
                <ListItem>
                  <ListItemText primary="Email Notifications" />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.emailNotifications}
                      onChange={(e) => handleNotificationSettingChange('emailNotifications', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText primary="Push Notifications" />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.pushNotifications}
                      onChange={(e) => handleNotificationSettingChange('pushNotifications', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText primary="Blog Comments" />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.blogComments}
                      onChange={(e) => handleNotificationSettingChange('blogComments', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText primary="New User Registration" />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.newUserRegistration}
                      onChange={(e) => handleNotificationSettingChange('newUserRegistration', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText primary="System Updates" />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.systemUpdates}
                      onChange={(e) => handleNotificationSettingChange('systemUpdates', e.target.checked)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
              <Box sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  startIcon={<Notifications />}
                  onClick={() => handleSave('notifications')}
                >
                  Save Notification Settings
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* Theme Settings Section */}
          <Typography variant="h5" gutterBottom sx={{ mt: 6 }}>Theme Settings</Typography>
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Theme Settings</Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Primary Color"
                    type="color"
                    value={themeSettings.primaryColor}
                    onChange={(e) => handleThemeSettingChange('primaryColor', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Secondary Color"
                    type="color"
                    value={themeSettings.secondaryColor}
                    onChange={(e) => handleThemeSettingChange('secondaryColor', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={themeSettings.darkMode}
                        onChange={(e) => handleThemeSettingChange('darkMode', e.target.checked)}
                      />
                    }
                    label="Dark Mode"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Custom Logo URL"
                    value={themeSettings.customLogo}
                    onChange={(e) => handleThemeSettingChange('customLogo', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Favicon URL"
                    value={themeSettings.favicon}
                    onChange={(e) => handleThemeSettingChange('favicon', e.target.value)}
                  />
                </Grid>
              </Grid>
              <Box sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  startIcon={<Palette />}
                  onClick={() => handleSave('theme')}
                >
                  Save Theme Settings
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* Backup Settings Section */}
          <Typography variant="h5" gutterBottom sx={{ mt: 6 }}>Backup Settings</Typography>
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Backup Settings</Typography>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={backupSettings.autoBackup}
                        onChange={(e) => handleBackupSettingChange('autoBackup', e.target.checked)}
                      />
                    }
                    label="Enable Automatic Backups"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Backup Frequency"
                    select
                    value={backupSettings.backupFrequency}
                    onChange={(e) => handleBackupSettingChange('backupFrequency', e.target.value)}
                    SelectProps={{ native: true }}
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </TextField>
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Retention Period (days)"
                    type="number"
                    value={backupSettings.retentionPeriod}
                    onChange={(e) => handleBackupSettingChange('retentionPeriod', parseInt(e.target.value))}
                  />
                </Grid>
              </Grid>
              <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                <Button
                  variant="contained"
                  startIcon={<Save />}
                  onClick={() => handleSave('backup')}
                >
                  Save Backup Settings
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Backup />}
                  onClick={() => setBackupDialog(true)}
                >
                  Create Backup Now
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* API Keys Section */}
          <Typography variant="h5" gutterBottom sx={{ mt: 6 }}>API Keys</Typography>
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">API Keys</Typography>
                <Button startIcon={<Add />} variant="outlined">
                  Add API Key
                </Button>
              </Box>
              <List>
                {apiKeys.map((apiKey) => (
                  <ListItem key={apiKey.id}>
                    <ListItemText
                      primary={apiKey.name}
                      secondary={`${apiKey.key.substring(0, 10)}...`}
                    />
                    <ListItemSecondaryAction>
                      <IconButton>
                        <Edit />
                      </IconButton>
                      <IconButton color="error">
                        <Delete />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </TabPanel>
      </Paper>

      {/* Backup Dialog */}
      <Dialog open={backupDialog} onClose={() => setBackupDialog(false)}>
        <DialogTitle>Create Backup</DialogTitle>
        <DialogContent>
          <Typography>
            This will create a full backup of your website data including:
          </Typography>
          <ul>
            <li>All content and pages</li>
            <li>User data</li>
            <li>Images and media</li>
            <li>Settings and configurations</li>
          </ul>
          <Typography variant="body2" color="text.secondary">
            This process may take a few minutes to complete.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBackupDialog(false)}>Cancel</Button>
          <Button onClick={handleBackup} variant="contained">
            Create Backup
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Settings;
