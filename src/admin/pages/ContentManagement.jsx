import React, { useState, useEffect } from 'react';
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
  Alert,
} from '@mui/material';
import { Save, Preview, Restore } from '@mui/icons-material';
import { useAdmin } from '../context/AdminContext';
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
  const { content: adminContent, loading: adminLoading, error, saveContent: adminSaveContent, saveSectionContent, loadContent: adminLoadContent } = useAdmin();
  const { content, updateContent, updateSectionContent, resetContent, isLoading: contentLoading } = useContent();
  const [tabValue, setTabValue] = useState(0);
  const [saveStatus, setSaveStatus] = useState(null);
  
  // Use the content from ContentContext instead of local state
  const loading = adminLoading || contentLoading;

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleContentChange = (section, field, value) => {
    // Handle nested field paths like 'steps.step1.title'
    if (field.includes('.')) {
      const fieldParts = field.split('.');
      const newContent = { ...content };
      let current = newContent[section] = { ...newContent[section] };
      
      // Navigate to the parent of the target field
      for (let i = 0; i < fieldParts.length - 1; i++) {
        current[fieldParts[i]] = { ...current[fieldParts[i]] };
        current = current[fieldParts[i]];
      }
      
      // Set the final field value
      current[fieldParts[fieldParts.length - 1]] = value;
      
      // Update content using ContentContext
      updateContent(newContent);
    } else {
      // Handle simple field paths
      updateSectionContent(section, field, value);
    }
  };

  const handleSave = async () => {
    try {
      setSaveStatus('saving');
      
      // Save using the admin context's saveContent function, but pass the ContentContext content
      const result = await adminSaveContent(content);
      
      if (result.success) {
        setSaveStatus('success');
        setTimeout(() => setSaveStatus(null), 3000);
      } else {
        setSaveStatus('error');
        setTimeout(() => setSaveStatus(null), 3000);
      }
    } catch (error) {
      console.error('Save error:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const handleSaveSection = async (section) => {
    try {
      setSaveStatus('saving');
      
      const result = await saveSectionContent(section, content[section]);
      
      if (result.success) {
        setSaveStatus('success');
        setTimeout(() => setSaveStatus(null), 3000);
      } else {
        setSaveStatus('error');
        setTimeout(() => setSaveStatus(null), 3000);
      }
    } catch (error) {
      console.error('Save section error:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const handlePreview = () => {
    window.open('/', '_blank');
  };

  const handleReset = async () => {
    try {
      setSaveStatus('loading');
      // Reset content using ContentContext
      resetContent();
      // Also reload from admin context if available
      if (adminLoadContent) {
        await adminLoadContent();
      }
      setSaveStatus('reset');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  // Show loading state
  if (loading && Object.keys(content).length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Typography>Loading content...</Typography>
      </Box>
    );
  }

  // Single Homepage tab containing all homepage sections
  const tabs = ['Homepage', 'About', 'Services', 'Projects', 'Process', 'Contact'];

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

        {/* Homepage - All Sections */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={4}>
            
            {/* Hero Section */}
            <Grid item xs={12}>
              <Typography variant="h5" gutterBottom color="primary" sx={{ fontWeight: 'bold', mb: 2 }}>
                Hero Section
              </Typography>
              <Card>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Hero Title"
                        value={content.homepage?.heroTitle || ''}
                        onChange={(e) => handleContentChange('homepage', 'heroTitle', e.target.value)}
                        variant="outlined"
                        placeholder="e.g., CREATIVE DIGITAL AGENCY"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Hero Description"
                        value={content.homepage?.heroDescription || ''}
                        onChange={(e) => handleContentChange('homepage', 'heroDescription', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                        placeholder="e.g., We are a creative digital agency specializing in branding..."
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Logo Slider Section */}
            <Grid item xs={12}>
              <Typography variant="h5" gutterBottom color="primary" sx={{ fontWeight: 'bold', mb: 2 }}>
                Logo Slider
              </Typography>
              <Card>
                <CardContent>
                  <Alert severity="info" sx={{ mb: 2 }}>
                    Logo Slider displays client logos automatically. Images are managed in the Image Management section.
                  </Alert>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Animation Speed (ms)"
                        value={content.logoSlider?.speed || 3000}
                        onChange={(e) => handleContentChange('logoSlider', 'speed', parseInt(e.target.value) || 3000)}
                        variant="outlined"
                        type="number"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Auto Play Enabled"
                        value={content.logoSlider?.autoPlay ? 'Yes' : 'No'}
                        onChange={(e) => handleContentChange('logoSlider', 'autoPlay', e.target.value === 'Yes')}
                        variant="outlined"
                        select
                        SelectProps={{ native: true }}
                      >
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </TextField>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Services Section */}
            <Grid item xs={12}>
              <Typography variant="h5" gutterBottom color="primary" sx={{ fontWeight: 'bold', mb: 2 }}>
                Services Section
              </Typography>
              <Card sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>General Information</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Services Title"
                        value={content.homepage?.servicesTitle || ''}
                        onChange={(e) => handleContentChange('homepage', 'servicesTitle', e.target.value)}
                        variant="outlined"
                        placeholder="e.g., WHAT WE DO"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Services Description"
                        value={content.homepage?.servicesDescription || ''}
                        onChange={(e) => handleContentChange('homepage', 'servicesDescription', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                        placeholder="e.g., We are passionate about creating beautiful and dynamic brands, with a purpose. We know branding doesn't end at a logo and we offer brand identity services to fit all your brand needs and beyond."
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

              {/* Service Items */}
              <Grid container spacing={2}>
                {Object.entries(content.services?.servicesList || {}).map(([serviceKey, service]) => (
                  <Grid item xs={12} md={4} key={serviceKey}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          {serviceKey.charAt(0).toUpperCase() + serviceKey.slice(1).replace(/([A-Z])/g, ' $1')}
                        </Typography>
                        <TextField
                          fullWidth
                          label="Title"
                          value={service.title || ''}
                          onChange={(e) => {
                            const updatedServices = {
                              ...content.services?.servicesList,
                              [serviceKey]: { ...service, title: e.target.value }
                            };
                            handleContentChange('services', 'servicesList', updatedServices);
                          }}
                          variant="outlined"
                          margin="dense"
                        />
                        <TextField
                          fullWidth
                          label="Description"
                          value={service.shortDescription || ''}
                          onChange={(e) => {
                            const updatedServices = {
                              ...content.services?.servicesList,
                              [serviceKey]: { ...service, shortDescription: e.target.value }
                            };
                            handleContentChange('services', 'servicesList', updatedServices);
                          }}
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
            </Grid>

            {/* Selected Work Section */}
            <Grid item xs={12}>
              <Typography variant="h5" gutterBottom color="primary" sx={{ fontWeight: 'bold', mb: 2 }}>
                Selected Work Section
              </Typography>
              <Card>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Projects Section Title"
                        value={content.projects?.title || ''}
                        onChange={(e) => handleContentChange('projects', 'title', e.target.value)}
                        variant="outlined"
                        placeholder="e.g., SELECTED WORK"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Projects Description"
                        value={content.projects?.description || ''}
                        onChange={(e) => handleContentChange('projects', 'description', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                        placeholder="e.g., Explore our creative solutions..."
                      />
                    </Grid>
                  </Grid>
                  <Alert severity="info" sx={{ mt: 2 }}>
                    Project images and details are managed in the Image Management section. 
                    This section controls the title and description text shown above the portfolio grid.
                  </Alert>
                </CardContent>
              </Card>
            </Grid>

            {/* Process Section */}
            <Grid item xs={12}>
              <Typography variant="h5" gutterBottom color="primary" sx={{ fontWeight: 'bold', mb: 2 }}>
                Process Section
              </Typography>
              <Card>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Process Title"
                        value={content.process?.title || ''}
                        onChange={(e) => handleContentChange('process', 'title', e.target.value)}
                        variant="outlined"
                        placeholder="e.g., OUR PROCESS"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Process Description"
                        value={content.process?.description || ''}
                        onChange={(e) => handleContentChange('process', 'description', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                        placeholder="e.g., We follow a systematic approach..."
                      />
                    </Grid>
                  </Grid>
                  <Alert severity="info" sx={{ mt: 2 }}>
                    Process steps and details are typically hardcoded in the component. 
                    This section controls the main heading and description text.
                  </Alert>
                </CardContent>
              </Card>
            </Grid>

            {/* About Section */}
            <Grid item xs={12}>
              <Typography variant="h5" gutterBottom color="primary" sx={{ fontWeight: 'bold', mb: 2 }}>
                About Section
              </Typography>
              <Card>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="About Title"
                        value={content.about?.title || ''}
                        onChange={(e) => handleContentChange('about', 'title', e.target.value)}
                        variant="outlined"
                        placeholder="e.g., About Brand Gradient"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="About Subtitle"
                        value={content.about?.subtitle || ''}
                        onChange={(e) => handleContentChange('about', 'subtitle', e.target.value)}
                        variant="outlined"
                        placeholder="e.g., 21+ years of experience"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="About Description"
                        value={content.about?.description || ''}
                        onChange={(e) => handleContentChange('about', 'description', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={4}
                        placeholder="e.g., At Brand Gradient, we are passionate about creating beautiful..."
                      />
                    </Grid>
                  </Grid>
                  <Alert severity="info" sx={{ mt: 2 }}>
                    This content appears in the About section on the homepage. 
                    For full about page content, use the dedicated About page management.
                  </Alert>
                </CardContent>
              </Card>
            </Grid>

          </Grid>
        </TabPanel>

        {/* About Page Tab */}
        <TabPanel value={tabValue} index={1}>
          <Typography variant="h5" gutterBottom>About Page Content</Typography>
          
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Hero Section</Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Hero Title"
                        value={content.aboutPage?.heroTitle || ''}
                        onChange={(e) => handleContentChange('aboutPage', 'heroTitle', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Hero Subtitle"
                        value={content.aboutPage?.heroSubtitle || ''}
                        onChange={(e) => handleContentChange('aboutPage', 'heroSubtitle', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Hero Description"
                        value={content.aboutPage?.heroDescription || ''}
                        onChange={(e) => handleContentChange('aboutPage', 'heroDescription', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Mission Section</Typography>
                  <TextField
                    fullWidth
                    label="Mission Title"
                    value={content.aboutPage?.missionTitle || ''}
                    onChange={(e) => handleContentChange('aboutPage', 'missionTitle', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Mission Description"
                    value={content.aboutPage?.missionDescription || ''}
                    onChange={(e) => handleContentChange('aboutPage', 'missionDescription', e.target.value)}
                    margin="normal"
                  />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Vision Section</Typography>
                  <TextField
                    fullWidth
                    label="Vision Title"
                    value={content.aboutPage?.visionTitle || ''}
                    onChange={(e) => handleContentChange('aboutPage', 'visionTitle', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Vision Description"
                    value={content.aboutPage?.visionDescription || ''}
                    onChange={(e) => handleContentChange('aboutPage', 'visionDescription', e.target.value)}
                    margin="normal"
                  />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Team Section</Typography>
                  <TextField
                    fullWidth
                    label="Team Title"
                    value={content.aboutPage?.teamTitle || ''}
                    onChange={(e) => handleContentChange('aboutPage', 'teamTitle', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    label="Team Description"
                    value={content.aboutPage?.teamDescription || ''}
                    onChange={(e) => handleContentChange('aboutPage', 'teamDescription', e.target.value)}
                    margin="normal"
                  />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Services Page Tab */}
        <TabPanel value={tabValue} index={2}>
          <Typography variant="h5" gutterBottom>Services Page Content</Typography>
          
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Hero Section</Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Hero Title"
                        value={content.servicesPage?.heroTitle || ''}
                        onChange={(e) => handleContentChange('servicesPage', 'heroTitle', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Hero Description"
                        value={content.servicesPage?.heroDescription || ''}
                        onChange={(e) => handleContentChange('servicesPage', 'heroDescription', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Branding Service</Typography>
                  <TextField
                    fullWidth
                    label="Branding Title"
                    value={content.servicesPage?.brandingTitle || ''}
                    onChange={(e) => handleContentChange('servicesPage', 'brandingTitle', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Branding Description"
                    value={content.servicesPage?.brandingDescription || ''}
                    onChange={(e) => handleContentChange('servicesPage', 'brandingDescription', e.target.value)}
                    margin="normal"
                  />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Web Development Service</Typography>
                  <TextField
                    fullWidth
                    label="Web Development Title"
                    value={content.servicesPage?.webDevTitle || ''}
                    onChange={(e) => handleContentChange('servicesPage', 'webDevTitle', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Web Development Description"
                    value={content.servicesPage?.webDevDescription || ''}
                    onChange={(e) => handleContentChange('servicesPage', 'webDevDescription', e.target.value)}
                    margin="normal"
                  />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Digital Marketing Service</Typography>
                  <TextField
                    fullWidth
                    label="Digital Marketing Title"
                    value={content.servicesPage?.digitalMarketingTitle || ''}
                    onChange={(e) => handleContentChange('servicesPage', 'digitalMarketingTitle', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Digital Marketing Description"
                    value={content.servicesPage?.digitalMarketingDescription || ''}
                    onChange={(e) => handleContentChange('servicesPage', 'digitalMarketingDescription', e.target.value)}
                    margin="normal"
                  />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Process Page Tab */}
        <TabPanel value={tabValue} index={4}>
          <Typography variant="h5" gutterBottom>Process Page Content</Typography>
          
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Process Header</Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Process Title"
                        value={content.process?.title || ''}
                        onChange={(e) => handleContentChange('process', 'title', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Process Subtitle"
                        value={content.process?.subtitle || ''}
                        onChange={(e) => handleContentChange('process', 'subtitle', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Process Steps */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Process Steps</Typography>
                  
                  {/* Step 1 */}
                  <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>Step 1</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Step 1 Title"
                        value={content.process?.steps?.step1?.title || ''}
                        onChange={(e) => handleContentChange('process', 'steps.step1.title', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Step 1 Subtitle"
                        value={content.process?.steps?.step1?.subtitle || ''}
                        onChange={(e) => handleContentChange('process', 'steps.step1.subtitle', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                  </Grid>

                  {/* Step 2 */}
                  <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>Step 2</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Step 2 Title"
                        value={content.process?.steps?.step2?.title || ''}
                        onChange={(e) => handleContentChange('process', 'steps.step2.title', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Step 2 Subtitle"
                        value={content.process?.steps?.step2?.subtitle || ''}
                        onChange={(e) => handleContentChange('process', 'steps.step2.subtitle', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                  </Grid>

                  {/* Step 3 */}
                  <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>Step 3</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Step 3 Title"
                        value={content.process?.steps?.step3?.title || ''}
                        onChange={(e) => handleContentChange('process', 'steps.step3.title', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Step 3 Subtitle"
                        value={content.process?.steps?.step3?.subtitle || ''}
                        onChange={(e) => handleContentChange('process', 'steps.step3.subtitle', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                  </Grid>

                  {/* Step 4 */}
                  <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>Step 4</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Step 4 Title"
                        value={content.process?.steps?.step4?.title || ''}
                        onChange={(e) => handleContentChange('process', 'steps.step4.title', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Step 4 Subtitle"
                        value={content.process?.steps?.step4?.subtitle || ''}
                        onChange={(e) => handleContentChange('process', 'steps.step4.subtitle', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Call to Action</Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="CTA Button Text"
                        value={content.process?.ctaText || ''}
                        onChange={(e) => handleContentChange('process', 'ctaText', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="CTA Button Link"
                        value={content.process?.ctaLink || ''}
                        onChange={(e) => handleContentChange('process', 'ctaLink', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Contact Page Tab */}
        <TabPanel value={tabValue} index={5}>
          <Typography variant="h5" gutterBottom>Contact Page Content</Typography>
          
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Hero Section</Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Hero Title"
                        value={content.contactPage?.heroTitle || ''}
                        onChange={(e) => handleContentChange('contactPage', 'heroTitle', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Hero Description"
                        value={content.contactPage?.heroDescription || ''}
                        onChange={(e) => handleContentChange('contactPage', 'heroDescription', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Contact Information</Typography>
                  <TextField
                    fullWidth
                    label="Address Title"
                    value={content.contactPage?.addressTitle || ''}
                    onChange={(e) => handleContentChange('contactPage', 'addressTitle', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    label="Address"
                    value={content.contactPage?.address || ''}
                    onChange={(e) => handleContentChange('contactPage', 'address', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    label="Phone Title"
                    value={content.contactPage?.phoneTitle || ''}
                    onChange={(e) => handleContentChange('contactPage', 'phoneTitle', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    label="Phone"
                    value={content.contactPage?.phone || ''}
                    onChange={(e) => handleContentChange('contactPage', 'phone', e.target.value)}
                    margin="normal"
                  />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Additional Information</Typography>
                  <TextField
                    fullWidth
                    label="Email Title"
                    value={content.contactPage?.emailTitle || ''}
                    onChange={(e) => handleContentChange('contactPage', 'emailTitle', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    label="Email"
                    value={content.contactPage?.email || ''}
                    onChange={(e) => handleContentChange('contactPage', 'email', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    label="Office Hours Title"
                    value={content.contactPage?.hoursTitle || ''}
                    onChange={(e) => handleContentChange('contactPage', 'hoursTitle', e.target.value)}
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    label="Office Hours"
                    value={content.contactPage?.hours || ''}
                    onChange={(e) => handleContentChange('contactPage', 'hours', e.target.value)}
                    margin="normal"
                  />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Projects Page Tab */}
        <TabPanel value={tabValue} index={3}>
          <Typography variant="h5" gutterBottom>Projects Page Content</Typography>
          
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Hero Section</Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Hero Title"
                        value={content.projectsPage?.heroTitle || ''}
                        onChange={(e) => handleContentChange('projectsPage', 'heroTitle', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Hero Description"
                        value={content.projectsPage?.heroDescription || ''}
                        onChange={(e) => handleContentChange('projectsPage', 'heroDescription', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Filter Options</Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6} md={3}>
                      <TextField
                        fullWidth
                        label="All Projects Filter"
                        value={content.projectsPage?.filterAllText || ''}
                        onChange={(e) => handleContentChange('projectsPage', 'filterAllText', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <TextField
                        fullWidth
                        label="Branding Filter"
                        value={content.projectsPage?.filterBrandingText || ''}
                        onChange={(e) => handleContentChange('projectsPage', 'filterBrandingText', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <TextField
                        fullWidth
                        label="Web Design Filter"
                        value={content.projectsPage?.filterWebText || ''}
                        onChange={(e) => handleContentChange('projectsPage', 'filterWebText', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <TextField
                        fullWidth
                        label="Mobile Apps Filter"
                        value={content.projectsPage?.filterAppText || ''}
                        onChange={(e) => handleContentChange('projectsPage', 'filterAppText', e.target.value)}
                        margin="normal"
                      />
                    </Grid>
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
