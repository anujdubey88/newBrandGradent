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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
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
      // Hero Section
      heroTitle: 'Welcome to Brand Gradient',
      heroSubtitle: 'Creating Amazing Digital Experiences',
      heroDescription: 'We are a creative agency specializing in branding, web design, and digital marketing.',
      
      // About Preview Section
      aboutTitle: 'About Our Company',
      aboutDescription: 'Brand Gradient is a leading creative agency with expertise in digital solutions.',
      
      // Services Preview Section
      servicesTitle: 'Our Services',
      servicesDescription: 'We offer comprehensive digital solutions to help your business grow.',
      
      // CTA Section
      ctaTitle: 'Ready to Start Your Project?',
      ctaDescription: 'Let\'s create something amazing together',
      ctaButtonText: 'Get Started',
    },
    
    about: {
      title: 'About Us',
      subtitle: 'Who We Are',
      heroDescription: 'Brand Gradient has been creating exceptional digital experiences for businesses worldwide.',
      mission: 'Our mission is to help brands create meaningful connections with their audiences through innovative digital solutions.',
      vision: 'We envision a world where every brand tells a unique story through compelling digital experiences.',
      values: 'Our core values drive everything we do: creativity, innovation, collaboration, and excellence.',
      history: 'Founded in 2020, Brand Gradient started as a small team of passionate designers and developers.',
      
      // Team Section
      teamTitle: 'Meet Our Team',
      teamDescription: 'Our talented team of creatives and strategists brings your vision to life.',
    },
    
    projects: {
      title: 'Our Portfolio',
      subtitle: 'Selected Work',
      description: 'Explore our latest projects and creative solutions across various industries.',
      
      // Project Categories
      categories: {
        oldeStories: {
          title: 'Olde Stories',
          description: 'Brand identity and packaging design for heritage storytelling brand.',
          featured: true,
        },
        jewellery: {
          title: 'Jewellery Photography',
          description: 'Professional product photography showcasing luxury jewelry pieces.',
          featured: true,
        },
        webDesign: {
          title: 'Web Design',
          description: 'Modern and responsive website designs that convert visitors into customers.',
          featured: true,
        },
        webDev: {
          title: 'Web Development',
          description: 'Full-stack development solutions with cutting-edge technologies.',
          featured: true,
        },
        branding: {
          title: 'Brand Identity',
          description: 'Complete branding solutions from concept to implementation.',
          featured: true,
        },
        banners: {
          title: 'Digital Banners',
          description: 'Eye-catching digital advertisements for social media and web.',
          featured: true,
        },
      },
    },
    
    services: {
      title: 'Our Services',
      subtitle: 'What We Do',
      description: 'We provide comprehensive digital solutions tailored to meet your business needs.',
      
      servicesList: {
        webDesign: {
          title: 'Web Design & Development',
          shortDescription: 'Creating beautiful and functional websites that drive results.',
          fullDescription: 'Our web design and development services combine aesthetics with functionality to create websites that not only look great but also perform exceptionally well.',
          features: ['Responsive Design', 'User Experience Optimization', 'Modern UI/UX', 'SEO Optimized'],
          price: 'Starting from $2,500',
        },
        branding: {
          title: 'Brand Identity Design',
          shortDescription: 'Building strong brand identities that resonate with your audience.',
          fullDescription: 'Complete brand identity solutions including logo design, brand guidelines, and visual identity systems that help your business stand out.',
          features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Strategy'],
          price: 'Starting from $1,500',
        },
        photography: {
          title: 'Product Photography',
          shortDescription: 'Professional product and lifestyle photography services.',
          fullDescription: 'High-quality photography services for products, lifestyle, and commercial use with professional retouching and creative direction.',
          features: ['Product Shoots', 'Lifestyle Photography', 'Professional Retouching', 'Creative Direction'],
          price: 'Starting from $800',
        },
        digitalMarketing: {
          title: 'Digital Marketing',
          shortDescription: 'Comprehensive digital marketing strategies that drive growth.',
          fullDescription: 'Full-service digital marketing solutions including SEO, social media marketing, content creation, and paid advertising campaigns.',
          features: ['SEO Optimization', 'Social Media Marketing', 'Content Marketing', 'PPC Campaigns'],
          price: 'Starting from $1,200/month',
        },
      },
    },
    
    contact: {
      title: 'Contact Us',
      subtitle: 'Get In Touch',
      description: 'Ready to start your next project? We\'d love to hear from you and discuss how we can help bring your vision to life.',
      
      // Contact Information
      address: '123 Creative Street, Design District, City 12345, Country',
      phone: '+1 (555) 123-4567',
      email: 'hello@brandgradient.com',
      
      // Business Hours
      businessHours: {
        monday: '9:00 AM - 6:00 PM',
        tuesday: '9:00 AM - 6:00 PM',
        wednesday: '9:00 AM - 6:00 PM',
        thursday: '9:00 AM - 6:00 PM',
        friday: '9:00 AM - 6:00 PM',
        saturday: 'Closed',
        sunday: 'Closed',
      },
    },
    
    // Team Member Pages
    team: {
      astha: {
        name: 'Astha',
        position: 'Creative Director',
        bio: 'Astha leads our creative team with over 8 years of experience in brand strategy and visual design. She has worked with numerous Fortune 500 companies to create compelling brand identities.',
        expertise: ['Brand Strategy', 'Creative Direction', 'Visual Design', 'Design Thinking'],
        email: 'astha@brandgradient.com',
      },
      rahul: {
        name: 'Rahul',
        position: 'Lead Developer',
        bio: 'Rahul is our technical lead with expertise in modern web technologies. He specializes in creating scalable web applications and has a passion for clean, efficient code.',
        expertise: ['Full-stack Development', 'React', 'Node.js', 'Cloud Architecture'],
        email: 'rahul@brandgradient.com',
      },
      jeremy: {
        name: 'Jeremy',
        position: 'UX Designer',
        bio: 'Jeremy focuses on creating intuitive user experiences that delight users. With a background in psychology and design, he bridges the gap between user needs and business goals.',
        expertise: ['UX Design', 'User Research', 'Prototyping', 'Interaction Design'],
        email: 'jeremy@brandgradient.com',
      },
      ankit: {
        name: 'Ankit',
        position: 'Marketing Specialist',
        bio: 'Ankit drives our digital marketing strategies with data-driven approaches. He has helped numerous clients achieve significant growth through targeted marketing campaigns.',
        expertise: ['Digital Marketing', 'SEO', 'Content Strategy', 'Analytics'],
        email: 'ankit@brandgradient.com',
      },
    },
    
    // Global/Shared Content
    global: {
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
    
    footer: {
      description: 'Brand Gradient is your partner in digital success. We create innovative solutions that help your business grow and thrive in the digital landscape.',
      quickLinks: ['About', 'Services', 'Portfolio', 'Contact'],
      services: ['Web Design', 'Branding', 'Photography', 'Marketing'],
      copyright: '© 2024 Brand Gradient. All rights reserved.',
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

  const handleNestedContentChange = (section, subsection, key, value) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [subsection]: {
          ...prev[section][subsection],
          [key]: value,
        },
      },
    }));
  };

  const handleServiceChange = (serviceKey, field, value) => {
    setContent(prev => ({
      ...prev,
      services: {
        ...prev.services,
        servicesList: {
          ...prev.services.servicesList,
          [serviceKey]: {
            ...prev.services.servicesList[serviceKey],
            [field]: value,
          },
        },
      },
    }));
  };

  const handleTeamMemberChange = (memberKey, field, value) => {
    setContent(prev => ({
      ...prev,
      team: {
        ...prev.team,
        [memberKey]: {
          ...prev.team[memberKey],
          [field]: value,
        },
      },
    }));
  };

  const handleSave = () => {
    setSaveStatus('saving');
    // Simulate API call
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    }, 1000);
  };

  const handlePreview = () => {
    window.open('/', '_blank');
  };

  const handleRestore = () => {
    setSaveStatus('restoring');
    // Simulate restore operation
    setTimeout(() => {
      setSaveStatus('restored');
      setTimeout(() => setSaveStatus(null), 3000);
    }, 1000);
  };

  const tabs = [
    'Homepage', 
    'About', 
    'Projects', 
    'Services', 
    'Contact', 
    'Team Members', 
    'Global Settings'
  ];

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Typography variant="h4" gutterBottom>
            Content Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage all website content from this centralized dashboard
          </Typography>
        </div>
        <Box sx={{ display: 'flex', gap: 1 }}>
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
            onClick={handleRestore}
          >
            Restore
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

      {/* Status Alert */}
      {saveStatus && (
        <Alert 
          severity={
            saveStatus === 'success' || saveStatus === 'restored' ? 'success' : 
            saveStatus === 'saving' || saveStatus === 'restoring' ? 'info' : 'error'
          } 
          sx={{ mb: 2 }}
        >
          {saveStatus === 'success' && 'Content saved successfully!'}
          {saveStatus === 'saving' && 'Saving changes...'}
          {saveStatus === 'restored' && 'Content restored to last saved version!'}
          {saveStatus === 'restoring' && 'Restoring content...'}
        </Alert>
      )}

      <Paper>
        <Tabs value={tabValue} onChange={handleTabChange} variant="scrollable" scrollButtons="auto">
          {tabs.map((tab, index) => (
            <Tab key={index} label={tab} />
          ))}
        </Tabs>

        {/* Homepage Content */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={3}>
            {/* Hero Section */}
            <Grid item xs={12}>
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">Hero Section</Typography>
                </AccordionSummary>
                <AccordionDetails>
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
                </AccordionDetails>
              </Accordion>
            </Grid>

            {/* About Preview Section */}
            <Grid item xs={12}>
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">About Preview Section</Typography>
                </AccordionSummary>
                <AccordionDetails>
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
                </AccordionDetails>
              </Accordion>
            </Grid>

            {/* Services Preview Section */}
            <Grid item xs={12}>
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">Services Preview Section</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Services Title"
                        value={content.homepage.servicesTitle}
                        onChange={(e) => handleContentChange('homepage', 'servicesTitle', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Services Description"
                        value={content.homepage.servicesDescription}
                        onChange={(e) => handleContentChange('homepage', 'servicesDescription', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>

            {/* CTA Section */}
            <Grid item xs={12}>
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">Call to Action Section</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="CTA Title"
                        value={content.homepage.ctaTitle}
                        onChange={(e) => handleContentChange('homepage', 'ctaTitle', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="CTA Button Text"
                        value={content.homepage.ctaButtonText}
                        onChange={(e) => handleContentChange('homepage', 'ctaButtonText', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="CTA Description"
                        value={content.homepage.ctaDescription}
                        onChange={(e) => handleContentChange('homepage', 'ctaDescription', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={2}
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        </TabPanel>

        {/* About Content */}
        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>About Page Header</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Page Title"
                        value={content.about.title}
                        onChange={(e) => handleContentChange('about', 'title', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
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
                        label="Hero Description"
                        value={content.about.heroDescription}
                        onChange={(e) => handleContentChange('about', 'heroDescription', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Mission</Typography>
                  <TextField
                    fullWidth
                    label="Mission Statement"
                    value={content.about.mission}
                    onChange={(e) => handleContentChange('about', 'mission', e.target.value)}
                    variant="outlined"
                    multiline
                    rows={4}
                  />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Vision</Typography>
                  <TextField
                    fullWidth
                    label="Vision Statement"
                    value={content.about.vision}
                    onChange={(e) => handleContentChange('about', 'vision', e.target.value)}
                    variant="outlined"
                    multiline
                    rows={4}
                  />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Values & History</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Our Values"
                        value={content.about.values}
                        onChange={(e) => handleContentChange('about', 'values', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={4}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Company History"
                        value={content.about.history}
                        onChange={(e) => handleContentChange('about', 'history', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={4}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Team Section</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Team Title"
                        value={content.about.teamTitle}
                        onChange={(e) => handleContentChange('about', 'teamTitle', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Team Description"
                        value={content.about.teamDescription}
                        onChange={(e) => handleContentChange('about', 'teamDescription', e.target.value)}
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

        {/* Projects Content */}
        <TabPanel value={tabValue} index={2}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Portfolio Header</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Page Title"
                        value={content.projects.title}
                        onChange={(e) => handleContentChange('projects', 'title', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Subtitle"
                        value={content.projects.subtitle}
                        onChange={(e) => handleContentChange('projects', 'subtitle', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Description"
                        value={content.projects.description}
                        onChange={(e) => handleContentChange('projects', 'description', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Project Categories */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Project Categories</Typography>
              <Grid container spacing={2}>
                {Object.entries(content.projects.categories).map(([key, category]) => (
                  <Grid item xs={12} md={6} key={key}>
                    <Card>
                      <CardContent>
                        <Typography variant="subtitle1" gutterBottom>
                          {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                        </Typography>
                        <TextField
                          fullWidth
                          label="Title"
                          value={category.title}
                          onChange={(e) => handleNestedContentChange('projects', 'categories', key, {...category, title: e.target.value})}
                          variant="outlined"
                          margin="dense"
                        />
                        <TextField
                          fullWidth
                          label="Description"
                          value={category.description}
                          onChange={(e) => handleNestedContentChange('projects', 'categories', key, {...category, description: e.target.value})}
                          variant="outlined"
                          multiline
                          rows={2}
                          margin="dense"
                        />
                        <FormControlLabel
                          control={
                            <Switch
                              checked={category.featured}
                              onChange={(e) => handleNestedContentChange('projects', 'categories', key, {...category, featured: e.target.checked})}
                            />
                          }
                          label="Featured Project"
                        />
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Services Content */}
        <TabPanel value={tabValue} index={3}>
          <Grid container spacing={3}>
            {/* Services Header */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Services Header</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Services Title"
                        value={content.services.title}
                        onChange={(e) => handleContentChange('services', 'title', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Services Subtitle"
                        value={content.services.subtitle}
                        onChange={(e) => handleContentChange('services', 'subtitle', e.target.value)}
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

            {/* Individual Services */}
            {Object.entries(content.services.servicesList).map(([serviceKey, service]) => (
              <Grid item xs={12} key={serviceKey}>
                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="h6">
                      {serviceKey.charAt(0).toUpperCase() + serviceKey.slice(1).replace(/([A-Z])/g, ' $1')}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Service Title"
                          value={service.title}
                          onChange={(e) => handleServiceChange(serviceKey, 'title', e.target.value)}
                          variant="outlined"
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Price"
                          value={service.price}
                          onChange={(e) => handleServiceChange(serviceKey, 'price', e.target.value)}
                          variant="outlined"
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Short Description"
                          value={service.shortDescription}
                          onChange={(e) => handleServiceChange(serviceKey, 'shortDescription', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={2}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Full Description"
                          value={service.fullDescription}
                          onChange={(e) => handleServiceChange(serviceKey, 'fullDescription', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={4}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Features (comma separated)"
                          value={service.features.join(', ')}
                          onChange={(e) => handleServiceChange(serviceKey, 'features', e.target.value.split(', ').filter(f => f.trim()))}
                          variant="outlined"
                          helperText="Enter features separated by commas"
                        />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Grid>
            ))}
          </Grid>
        </TabPanel>

        {/* Contact Content */}
        <TabPanel value={tabValue} index={4}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Contact Page Header</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Page Title"
                        value={content.contact.title}
                        onChange={(e) => handleContentChange('contact', 'title', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Subtitle"
                        value={content.contact.subtitle}
                        onChange={(e) => handleContentChange('contact', 'subtitle', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Description"
                        value={content.contact.description}
                        onChange={(e) => handleContentChange('contact', 'description', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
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
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Address"
                        value={content.contact.address}
                        onChange={(e) => handleContentChange('contact', 'address', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={2}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Phone Number"
                        value={content.contact.phone}
                        onChange={(e) => handleContentChange('contact', 'phone', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Email Address"
                        value={content.contact.email}
                        onChange={(e) => handleContentChange('contact', 'email', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Business Hours</Typography>
                  <Grid container spacing={1}>
                    {Object.entries(content.contact.businessHours).map(([day, hours]) => (
                      <Grid item xs={12} key={day}>
                        <TextField
                          fullWidth
                          label={day.charAt(0).toUpperCase() + day.slice(1)}
                          value={hours}
                          onChange={(e) => setContent(prev => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              businessHours: {
                                ...prev.contact.businessHours,
                                [day]: e.target.value,
                              },
                            },
                          }))}
                          variant="outlined"
                          size="small"
                        />
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Team Members Content */}
        <TabPanel value={tabValue} index={5}>
          <Grid container spacing={3}>
            {Object.entries(content.team).map(([memberKey, member]) => (
              <Grid item xs={12} md={6} key={memberKey}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {member.name}
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Name"
                          value={member.name}
                          onChange={(e) => handleTeamMemberChange(memberKey, 'name', e.target.value)}
                          variant="outlined"
                          margin="dense"
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Position"
                          value={member.position}
                          onChange={(e) => handleTeamMemberChange(memberKey, 'position', e.target.value)}
                          variant="outlined"
                          margin="dense"
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Bio"
                          value={member.bio}
                          onChange={(e) => handleTeamMemberChange(memberKey, 'bio', e.target.value)}
                          variant="outlined"
                          multiline
                          rows={3}
                          margin="dense"
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Email"
                          value={member.email}
                          onChange={(e) => handleTeamMemberChange(memberKey, 'email', e.target.value)}
                          variant="outlined"
                          margin="dense"
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Expertise (comma separated)"
                          value={member.expertise.join(', ')}
                          onChange={(e) => handleTeamMemberChange(memberKey, 'expertise', e.target.value.split(', ').filter(e => e.trim()))}
                          variant="outlined"
                          margin="dense"
                          helperText="Enter expertise areas separated by commas"
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </TabPanel>

        {/* Global Settings */}
        <TabPanel value={tabValue} index={6}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Company Information</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Company Name"
                        value={content.global.companyName}
                        onChange={(e) => handleContentChange('global', 'companyName', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Tagline"
                        value={content.global.tagline}
                        onChange={(e) => handleContentChange('global', 'tagline', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Copyright Text"
                        value={content.global.copyright}
                        onChange={(e) => handleContentChange('global', 'copyright', e.target.value)}
                        variant="outlined"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Social Media Links</Typography>
                  <Grid container spacing={2}>
                    {Object.entries(content.global.socialLinks).map(([platform, url]) => (
                      <Grid item xs={12} key={platform}>
                        <TextField
                          fullWidth
                          label={platform.charAt(0).toUpperCase() + platform.slice(1)}
                          value={url}
                          onChange={(e) => setContent(prev => ({
                            ...prev,
                            global: {
                              ...prev.global,
                              socialLinks: {
                                ...prev.global.socialLinks,
                                [platform]: e.target.value,
                              },
                            },
                          }))}
                          variant="outlined"
                        />
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Footer Content</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Footer Description"
                        value={content.footer.description}
                        onChange={(e) => handleContentChange('footer', 'description', e.target.value)}
                        variant="outlined"
                        multiline
                        rows={3}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Quick Links (comma separated)"
                        value={content.footer.quickLinks.join(', ')}
                        onChange={(e) => handleContentChange('footer', 'quickLinks', e.target.value.split(', ').filter(l => l.trim()))}
                        variant="outlined"
                        helperText="Enter links separated by commas"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Services List (comma separated)"
                        value={content.footer.services.join(', ')}
                        onChange={(e) => handleContentChange('footer', 'services', e.target.value.split(', ').filter(s => s.trim()))}
                        variant="outlined"
                        helperText="Enter services separated by commas"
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
