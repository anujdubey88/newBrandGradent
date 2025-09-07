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
  const [content, setContent] = useState({
    homepage: {
      heroTitle: 'Welcome to Brand Gradient',
      heroSubtitle: 'Creating Amazing Digital Experiences',
      heroDescription: 'We are a creative agency specializing in branding, web design, and digital marketing.',
      aboutTitle: 'About Our Company',
      aboutDescription: 'Brand Gradient is a leading creative agency...',
      servicesTitle: 'Our Services',
      servicesDescription: 'We offer comprehensive digital solutions...',
    },
    about: {
      title: 'About Us',
      subtitle: 'Who We Are',
      description: 'Brand Gradient has been creating exceptional digital experiences...',
      mission: 'Our mission is to help brands create meaningful connections...',
      vision: 'We envision a world where every brand tells a unique story...',
    },
    services: {
      title: 'Our Services',
      subtitle: 'What We Do',
      description: 'We provide comprehensive digital solutions...',
      webDesign: {
        title: 'Web Design',
        description: 'Creating beautiful and functional websites...',
        features: ['Responsive Design', 'User Experience', 'Modern UI'],
      },
      branding: {
        title: 'Branding',
        description: 'Building strong brand identities...',
        features: ['Logo Design', 'Brand Guidelines', 'Visual Identity'],
      },
      marketing: {
        title: 'Digital Marketing',
        description: 'Promoting your brand online...',
        features: ['SEO', 'Social Media', 'Content Marketing'],
      },
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Get In Touch',
      description: 'Ready to start your next project? Contact us today!',
      address: '123 Business Street, City, Country',
      phone: '+1 (555) 123-4567',
      email: 'hello@brandgradient.com',
    },
    footer: {
      companyName: 'Brand Gradient',
      tagline: 'Creating Digital Excellence',
      copyright: '© 2024 Brand Gradient. All rights reserved.',
      socialLinks: {
        facebook: 'https://facebook.com/brandgradient',
        twitter: 'https://twitter.com/brandgradient',
        instagram: 'https://instagram.com/brandgradient',
        linkedin: 'https://linkedin.com/company/brandgradient',
      },
    },
  });

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleContentChange = (section, field, value) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleNestedContentChange = (section, subsection, field, value) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [subsection]: {
          ...prev[section][subsection],
          [field]: value,
        },
      },
    }));
  };

  const handleSave = async () => {
    try {
      // Simulate API call
      setSaveStatus('saving');
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const handlePreview = () => {
    window.open('/', '_blank');
  };

  const handleReset = () => {
    // Reset to original values
    setSaveStatus('reset');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const tabs = ['Homepage', 'About', 'Services', 'Contact', 'Footer'];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Content Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Preview />}
            onClick={handlePreview}
          >
            Preview Site
          </Button>
          <Button
            variant="outlined"
            startIcon={<Restore />}
            onClick={handleReset}
          >
            Reset Changes
          </Button>
          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={handleSave}
            disabled={saveStatus === 'saving'}
          >
            {saveStatus === 'saving' ? 'Saving...' : 'Save Changes'}
          </Button>
        </Box>
      </Box>

      {saveStatus && (
        <Alert 
          severity={saveStatus === 'success' ? 'success' : saveStatus === 'error' ? 'error' : 'info'} 
          sx={{ mb: 3 }}
        >
          {saveStatus === 'success' && 'Content saved successfully!'}
          {saveStatus === 'error' && 'Error saving content. Please try again.'}
          {saveStatus === 'reset' && 'Content reset to original values.'}
        </Alert>
      )}

      <Paper>
        <Tabs value={tabValue} onChange={handleTabChange}>
          {tabs.map((tab, index) => (
            <Tab key={index} label={tab} />
          ))}
        </Tabs>

        {/* Homepage Content */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Hero Section</Typography>
              <Card>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Hero Title"
                        value={content.homepage.heroTitle}
                        onChange={(e) => handleContentChange('homepage', 'heroTitle', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Hero Subtitle"
                        value={content.homepage.heroSubtitle}
                        onChange={(e) => handleContentChange('homepage', 'heroSubtitle', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Hero Description"
                        value={content.homepage.heroDescription}
                        onChange={(e) => handleContentChange('homepage', 'heroDescription', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>About Section</Typography>
              <Card>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="About Title"
                        value={content.homepage.aboutTitle}
                        onChange={(e) => handleContentChange('homepage', 'aboutTitle', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="About Description"
                        value={content.homepage.aboutDescription}
                        onChange={(e) => handleContentChange('homepage', 'aboutDescription', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={4}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* About Content */}
        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Page Title"
                        value={content.about.title}
                        onChange={(e) => handleContentChange('about', 'title', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Subtitle"
                        value={content.about.subtitle}
                        onChange={(e) => handleContentChange('about', 'subtitle', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Description"
                        value={content.about.description}
                        onChange={(e) => handleContentChange('about', 'description', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={4}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Mission"
                        value={content.about.mission}
                        onChange={(e) => handleContentChange('about', 'mission', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Vision"
                        value={content.about.vision}
                        onChange={(e) => handleContentChange('about', 'vision', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Services Content */}
        <TabPanel value={tabValue} index={2}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>General Information</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Services Title"
                        value={content.services.title}
                        onChange={(e) => handleContentChange('services', 'title', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Services Description"
                        value={content.services.description}
                        onChange={(e) => handleContentChange('services', 'description', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Service Items */}
            {Object.entries(content.services).filter(([key]) => typeof content.services[key] === 'object').map(([serviceKey, service]) => (
              <Grid item xs={12} md={4} key={serviceKey}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {serviceKey.charAt(0).toUpperCase() + serviceKey.slice(1).replace(/([A-Z])/g, ' $1')}
                    </Typography>
                    <TextField
                      fullWidth
                      label="Title"
                      value={service.title}
                      onChange={(e) => handleNestedContentChange('services', serviceKey, 'title', e.target.value)}
                      variant="outlined"
                      margin="dense"
                    />
                    <TextField
                      fullWidth
                      label="Description"
                      value={service.description}
                      onChange={(e) => handleNestedContentChange('services', serviceKey, 'description', e.target.value)}
                      variant="outlined"
                      multiline
                      rows={2}
                      margin="dense"
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </TabPanel>

        {/* Contact Content */}
        <TabPanel value={tabValue} index={3}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Contact Title"
                        value={content.contact.title}
                        onChange={(e) => handleContentChange('contact', 'title', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Contact Description"
                        value={content.contact.description}
                        onChange={(e) => handleContentChange('contact', 'description', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Address"
                        value={content.contact.address}
                        onChange={(e) => handleContentChange('contact', 'address', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Phone"
                        value={content.contact.phone}
                        onChange={(e) => handleContentChange('contact', 'phone', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Email"
                        value={content.contact.email}
                        onChange={(e) => handleContentChange('contact', 'email', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Footer Content */}
        <TabPanel value={tabValue} index={4}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Footer Information</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Company Name"
                        value={content.footer.companyName}
                        onChange={(e) => handleContentChange('footer', 'companyName', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Tagline"
                        value={content.footer.tagline}
                        onChange={(e) => handleContentChange('footer', 'tagline', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Copyright Text"
                        value={content.footer.copyright}
                        onChange={(e) => handleContentChange('footer', 'copyright', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                  </Grid>
                  
                  <Divider sx={{ my: 3 }} />
                  
                  <Typography variant="h6" gutterBottom>Social Media Links</Typography>
                  <Grid container spacing={2}>
                    {Object.entries(content.footer.socialLinks).map(([platform, url]) => (
                      <Grid item xs={12} md={6} key={platform}>
                        <TextField
                          fullWidth
                          label={platform.charAt(0).toUpperCase() + platform.slice(1)}
                          value={url}
                          onChange={(e) => handleNestedContentChange('footer', 'socialLinks', platform, e.target.value)}
                          variant="outlined"
                        />
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>
      </Paper>
    </Box>
  );
};

export default ContentManagement;
