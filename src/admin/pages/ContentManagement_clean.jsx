import React, { useState } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Paper,
  Grid,
  TextField,
  Button,
  Card,
  CardContent,
  Divider,
  Alert,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { Save, Preview, Restore, ExpandMore } from '@mui/icons-material';
import { useContent } from '../../context/ContentContext';

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`content-tabpanel-${index}`}
      aria-labelledby={`content-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const ContentManagement = () => {
  const [tabValue, setTabValue] = useState(0);
  const [saveStatus, setSaveStatus] = useState(null);
  
  // Use Content Context
  const {
    content,
    updateContent,
    updateNestedContent,
    updateSectionContent,
    resetContent,
    isLoading,
  } = useContent();

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleContentChange = (section, field, value) => {
    updateSectionContent(section, field, value);
  };

  const handleServiceChange = (serviceKey, field, value) => {
    const newServicesList = {
      ...content.services.servicesList,
      [serviceKey]: {
        ...content.services.servicesList[serviceKey],
        [field]: value,
      },
    };
    updateSectionContent('services', 'servicesList', newServicesList);
  };

  const handleProjectChange = (projectKey, field, value) => {
    const newCategories = {
      ...content.projects.categories,
      [projectKey]: {
        ...content.projects.categories[projectKey],
        [field]: value,
      },
    };
    updateSectionContent('projects', 'categories', newCategories);
  };

  const handleSave = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    }, 1000);
  };

  const tabs = [
    'Homepage Hero', 
    'Services Section', 
    'Work Portfolio', 
    'Process Section',
    'About Section',
    'Contact Info'
  ];

  if (isLoading) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography>Loading content...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Typography variant="h4" gutterBottom>
            📝 Website Content Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your website content organized by homepage sections. Each tab represents a section that appears on your homepage.
          </Typography>
        </div>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={handleSave}
            color={saveStatus === 'success' ? 'success' : 'primary'}
            disabled={saveStatus === 'saving'}
          >
            {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'success' ? 'Saved!' : 'Save Changes'}
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<Restore />}
            onClick={resetContent}
          >
            Reset to Default
          </Button>
        </Box>
      </Box>

      {/* Save Status Alert */}
      {saveStatus === 'success' && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Content saved successfully! Changes will appear on your website immediately.
        </Alert>
      )}

      <Paper sx={{ width: '100%' }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          {tabs.map((tab, index) => (
            <Tab key={index} label={tab} />
          ))}
        </Tabs>

        {/* Homepage Hero Section */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Alert severity="info" sx={{ mb: 3 }}>
                <strong>🏠 Homepage Hero Section</strong><br />
                This controls the main banner that visitors see when they first land on your homepage.
              </Alert>
            </Grid>

            <Grid item xs={12}>
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">🎯 Main Hero Banner</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Main Headline (Hero Title)"
                        value={content.homepage.heroTitle}
                        onChange={(e) => handleContentChange('homepage', 'heroTitle', e.target.value)}
                        variant="outlined"
                        helperText="The big headline visitors see first"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Subtitle"
                        value={content.homepage.heroSubtitle}
                        onChange={(e) => handleContentChange('homepage', 'heroSubtitle', e.target.value)}
                        variant="outlined"
                        helperText="Supporting text under your main headline"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Description"
                        value={content.homepage.heroDescription}
                        onChange={(e) => handleContentChange('homepage', 'heroDescription', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={4}
                        helperText="The detailed paragraph explaining what your business does"
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>

            <Grid item xs={12}>
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">🏢 Brands Section</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Brands Section Title"
                        value={content.homepage.brandsTitle}
                        onChange={(e) => handleContentChange('homepage', 'brandsTitle', e.target.value)}
                        variant="outlined"
                        helperText="Title for the brands/clients section"
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Services Section */}
        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Alert severity="info" sx={{ mb: 3 }}>
                <strong>🔧 Services Section</strong><br />
                This controls the "WHAT WE DO" services section on your homepage.
              </Alert>
            </Grid>

            <Grid item xs={12}>
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">📋 Services Section Header</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Services Section Title"
                        value={content.homepage.servicesTitle}
                        onChange={(e) => handleContentChange('homepage', 'servicesTitle', e.target.value)}
                        variant="outlined"
                        helperText="Main heading (currently: 'WHAT WE DO')"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Services Section Description"
                        value={content.homepage.servicesDescription}
                        onChange={(e) => handleContentChange('homepage', 'servicesDescription', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                        helperText="Description under the services title"
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>

            <Grid item xs={12}>
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">🎨 Individual Services</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Paper sx={{ p: 2 }} elevation={2}>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>🎯 Branding</Typography>
                        <TextField
                          fullWidth
                          label="Title"
                          value={content.services.servicesList.branding.title}
                          onChange={(e) => handleServiceChange('branding', 'title', e.target.value)}
                          variant="outlined"
                          sx={{ mb: 2 }}
                        />
                        <TextField
                          fullWidth
                          label="Short Description"
                          value={content.services.servicesList.branding.shortDescription}
                          onChange={(e) => handleServiceChange('branding', 'shortDescription', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={2}
                        />
                      </Paper>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Paper sx={{ p: 2 }} elevation={2}>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>📱 Social Media</Typography>
                        <TextField
                          fullWidth
                          label="Title"
                          value={content.services.servicesList.socialMedia.title}
                          onChange={(e) => handleServiceChange('socialMedia', 'title', e.target.value)}
                          variant="outlined"
                          sx={{ mb: 2 }}
                        />
                        <TextField
                          fullWidth
                          label="Short Description"
                          value={content.services.servicesList.socialMedia.shortDescription}
                          onChange={(e) => handleServiceChange('socialMedia', 'shortDescription', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={2}
                        />
                      </Paper>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Paper sx={{ p: 2 }} elevation={2}>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>📸 Photography</Typography>
                        <TextField
                          fullWidth
                          label="Title"
                          value={content.services.servicesList.photography.title}
                          onChange={(e) => handleServiceChange('photography', 'title', e.target.value)}
                          variant="outlined"
                          sx={{ mb: 2 }}
                        />
                        <TextField
                          fullWidth
                          label="Short Description"
                          value={content.services.servicesList.photography.shortDescription}
                          onChange={(e) => handleServiceChange('photography', 'shortDescription', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={2}
                        />
                      </Paper>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Paper sx={{ p: 2 }} elevation={2}>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>📱 App Development</Typography>
                        <TextField
                          fullWidth
                          label="Title"
                          value={content.services.servicesList.appDevelopment.title}
                          onChange={(e) => handleServiceChange('appDevelopment', 'title', e.target.value)}
                          variant="outlined"
                          sx={{ mb: 2 }}
                        />
                        <TextField
                          fullWidth
                          label="Short Description"
                          value={content.services.servicesList.appDevelopment.shortDescription}
                          onChange={(e) => handleServiceChange('appDevelopment', 'shortDescription', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={2}
                        />
                      </Paper>
                    </Grid>

                    <Grid item xs={12}>
                      <Paper sx={{ p: 2 }} elevation={2}>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>🌐 Web Development</Typography>
                        <TextField
                          fullWidth
                          label="Title"
                          value={content.services.servicesList.webDevelopment.title}
                          onChange={(e) => handleServiceChange('webDevelopment', 'title', e.target.value)}
                          variant="outlined"
                          sx={{ mb: 2 }}
                        />
                        <TextField
                          fullWidth
                          label="Short Description"
                          value={content.services.servicesList.webDevelopment.shortDescription}
                          onChange={(e) => handleServiceChange('webDevelopment', 'shortDescription', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={2}
                        />
                      </Paper>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Work Portfolio Section */}
        <TabPanel value={tabValue} index={2}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Alert severity="info" sx={{ mb: 3 }}>
                <strong>💼 Work Portfolio Section</strong><br />
                This controls the "SELECTED WORK" portfolio section on your homepage.
              </Alert>
            </Grid>

            <Grid item xs={12}>
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">📋 Portfolio Header</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Portfolio Section Title"
                        value={content.projects.title}
                        onChange={(e) => handleContentChange('projects', 'title', e.target.value)}
                        variant="outlined"
                        helperText="Main heading (currently: 'SELECTED WORK')"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Portfolio Description"
                        value={content.projects.description}
                        onChange={(e) => handleContentChange('projects', 'description', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={2}
                        helperText="Brief description of your portfolio"
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>

            <Grid item xs={12}>
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">🎨 Featured Projects</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Paper sx={{ p: 2 }} elevation={2}>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>🌅 Horizon</Typography>
                        <TextField
                          fullWidth
                          label="Project Title"
                          value={content.projects.categories.horizon.title}
                          onChange={(e) => handleProjectChange('horizon', 'title', e.target.value)}
                          variant="outlined"
                          sx={{ mb: 2 }}
                        />
                        <TextField
                          fullWidth
                          label="Description"
                          value={content.projects.categories.horizon.description}
                          onChange={(e) => handleProjectChange('horizon', 'description', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={2}
                        />
                      </Paper>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Paper sx={{ p: 2 }} elevation={2}>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>💎 Estee Design</Typography>
                        <TextField
                          fullWidth
                          label="Project Title"
                          value={content.projects.categories.esteeDesign.title}
                          onChange={(e) => handleProjectChange('esteeDesign', 'title', e.target.value)}
                          variant="outlined"
                          sx={{ mb: 2 }}
                        />
                        <TextField
                          fullWidth
                          label="Description"
                          value={content.projects.categories.esteeDesign.description}
                          onChange={(e) => handleProjectChange('esteeDesign', 'description', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={2}
                        />
                      </Paper>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Paper sx={{ p: 2 }} elevation={2}>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>💍 Catherine De Meur</Typography>
                        <TextField
                          fullWidth
                          label="Project Title"
                          value={content.projects.categories.catherineDeMeur.title}
                          onChange={(e) => handleProjectChange('catherineDeMeur', 'title', e.target.value)}
                          variant="outlined"
                          sx={{ mb: 2 }}
                        />
                        <TextField
                          fullWidth
                          label="Description"
                          value={content.projects.categories.catherineDeMeur.description}
                          onChange={(e) => handleProjectChange('catherineDeMeur', 'description', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={2}
                        />
                      </Paper>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Paper sx={{ p: 2 }} elevation={2}>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>👑 Monarch</Typography>
                        <TextField
                          fullWidth
                          label="Project Title"
                          value={content.projects.categories.monarch.title}
                          onChange={(e) => handleProjectChange('monarch', 'title', e.target.value)}
                          variant="outlined"
                          sx={{ mb: 2 }}
                        />
                        <TextField
                          fullWidth
                          label="Description"
                          value={content.projects.categories.monarch.description}
                          onChange={(e) => handleProjectChange('monarch', 'description', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={2}
                        />
                      </Paper>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Process Section */}
        <TabPanel value={tabValue} index={3}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Alert severity="info" sx={{ mb: 3 }}>
                <strong>⚙️ Process Section</strong><br />
                This controls the process section that shows your work methodology.
              </Alert>
            </Grid>

            <Grid item xs={12}>
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">📋 Process Header</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Process Section Title"
                        value={content.process.title}
                        onChange={(e) => handleContentChange('process', 'title', e.target.value)}
                        variant="outlined"
                        helperText="Main heading for the process section"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Process Subtitle"
                        value={content.process.subtitle}
                        onChange={(e) => handleContentChange('process', 'subtitle', e.target.value)}
                        variant="outlined"
                        helperText="Subtitle for the process section"
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        </TabPanel>

        {/* About Section */}
        <TabPanel value={tabValue} index={4}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Alert severity="info" sx={{ mb: 3 }}>
                <strong>ℹ️ About Section</strong><br />
                This controls the about section on your homepage.
              </Alert>
            </Grid>

            <Grid item xs={12}>
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">📋 About Content</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="About Section Title"
                        value={content.homepage.aboutTitle}
                        onChange={(e) => handleContentChange('homepage', 'aboutTitle', e.target.value)}
                        variant="outlined"
                        helperText="Title for the about section on homepage"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="About Section Description"
                        value={content.homepage.aboutDescription}
                        onChange={(e) => handleContentChange('homepage', 'aboutDescription', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={4}
                        helperText="Description text for the about section"
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Contact Info */}
        <TabPanel value={tabValue} index={5}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Alert severity="info" sx={{ mb: 3 }}>
                <strong>📞 Contact Information</strong><br />
                This controls your contact information that appears throughout the website.
              </Alert>
            </Grid>

            <Grid item xs={12}>
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">📋 Contact Details</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Contact Section Title"
                        value={content.contact.title}
                        onChange={(e) => handleContentChange('contact', 'title', e.target.value)}
                        variant="outlined"
                        helperText="Main heading for contact section"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Address"
                        value={content.contact.address}
                        onChange={(e) => handleContentChange('contact', 'address', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                        helperText="Your business address"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Phone"
                        value={content.contact.phone}
                        onChange={(e) => handleContentChange('contact', 'phone', e.target.value)}
                        variant="outlined"
                        helperText="Contact phone number"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Email"
                        value={content.contact.email}
                        onChange={(e) => handleContentChange('contact', 'email', e.target.value)}
                        variant="outlined"
                        helperText="Contact email address"
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        </TabPanel>
      </Paper>
    </Box>
  );
};

export default ContentManagement;
