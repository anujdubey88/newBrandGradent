import React, { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Alert,
  LinearProgress,
  Tabs,
  Tab,
  Paper,
} from '@mui/material';
import {
  CloudUpload,
  Delete,
  Edit,
  MoreVert,
  Search,
  Visibility,
} from '@mui/icons-material';

function TabPanel({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const ImageCard = ({ image, onEdit, onDelete, onView }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    onEdit(image);
    handleMenuClose();
  };

  const handleDelete = () => {
    onDelete(image.id);
    handleMenuClose();
  };

  const handleView = () => {
    onView(image);
    handleMenuClose();
  };

  return (
    <Card>
      <CardMedia
        component="img"
        height="200"
        image={image.url}
        alt={image.alt}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
          <Typography variant="subtitle1" noWrap sx={{ flexGrow: 1, mr: 1 }}>
            {image.name}
          </Typography>
          <IconButton size="small" onClick={handleMenuOpen}>
            <MoreVert />
          </IconButton>
        </Box>
        
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {image.category}
        </Typography>
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1 }}>
          {image.tags.map((tag, index) => (
            <Chip key={index} label={tag} size="small" />
          ))}
        </Box>
        
        <Typography variant="caption" color="text.secondary">
          {image.size} • {image.dimensions}
        </Typography>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={handleView}>
            <Visibility sx={{ mr: 1 }} /> View
          </MenuItem>
          <MenuItem onClick={handleEdit}>
            <Edit sx={{ mr: 1 }} /> Edit
          </MenuItem>
          <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
            <Delete sx={{ mr: 1 }} /> Delete
          </MenuItem>
        </Menu>
      </CardContent>
    </Card>
  );
};

const ImageManagement = () => {
  const [tabValue, setTabValue] = useState(0);
  const [images, setImages] = useState([
    {
      id: 1,
      name: 'hero-banner.jpg',
      url: '/src/assets/slider/1.png',
      category: 'Hero',
      tags: ['banner', 'homepage'],
      size: '2.3 MB',
      dimensions: '1920x1080',
      alt: 'Hero banner image',
      uploadDate: '2024-01-15',
    },
    {
      id: 2,
      name: 'about-us.webp',
      url: '/src/assets/logo/about.webp',
      category: 'About',
      tags: ['about', 'team'],
      size: '890 KB',
      dimensions: '1200x800',
      alt: 'About us image',
      uploadDate: '2024-01-14',
    },
    {
      id: 3,
      name: 'service-web.jpg',
      url: '/src/assets/logo/service.webp',
      category: 'Services',
      tags: ['services', 'web-design'],
      size: '1.2 MB',
      dimensions: '800x600',
      alt: 'Web design service',
      uploadDate: '2024-01-13',
    },
    // Add more sample images
  ]);
  
  const [filteredImages, setFilteredImages] = useState(images);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [uploadDialog, setUploadDialog] = useState(false);
  const [editDialog, setEditDialog] = useState(false);
  const [viewDialog, setViewDialog] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const categories = ['All', 'Hero', 'About', 'Services', 'Portfolio', 'Team', 'Blog'];

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleSearch = (event) => {
    const term = event.target.value.toLowerCase();
    setSearchTerm(term);
    filterImages(term, selectedCategory);
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    filterImages(searchTerm, category);
  };

  const filterImages = (term, category) => {
    let filtered = images;
    
    if (category !== 'All') {
      filtered = filtered.filter(image => image.category === category);
    }
    
    if (term) {
      filtered = filtered.filter(image =>
        image.name.toLowerCase().includes(term) ||
        image.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }
    
    setFilteredImages(filtered);
  };

  const handleFileUpload = (event) => {
    const selectedFiles = Array.from(event.target.files);
    setUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          setUploadDialog(false);
          // Here you would actually upload the files
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleEditImage = (image) => {
    setSelectedImage(image);
    setEditDialog(true);
  };

  const handleViewImage = (image) => {
    setSelectedImage(image);
    setViewDialog(true);
  };

  const handleDeleteImage = (imageId) => {
    setImages(prev => prev.filter(img => img.id !== imageId));
    setFilteredImages(prev => prev.filter(img => img.id !== imageId));
  };

  const handleSaveEdit = (updatedImage) => {
    setImages(prev => prev.map(img => 
      img.id === updatedImage.id ? updatedImage : img
    ));
    setFilteredImages(prev => prev.map(img => 
      img.id === updatedImage.id ? updatedImage : img
    ));
    setEditDialog(false);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Image Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<CloudUpload />}
          onClick={() => setUploadDialog(true)}
        >
          Upload Images
        </Button>
      </Box>

      <Paper>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Image Management" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          {/* All Images Section */}
          <Typography variant="h6" gutterBottom>All Images</Typography>
          
          {/* Search and Filter Section */}
          <Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
            <TextField
              placeholder="Search images..."
              value={searchTerm}
              onChange={handleSearch}
              InputProps={{
                startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />,
              }}
              sx={{ flexGrow: 1 }}
            />
            <Box sx={{ display: 'flex', gap: 1 }}>
              {categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  onClick={() => handleCategoryFilter(category)}
                  color={selectedCategory === category ? 'primary' : 'default'}
                  variant={selectedCategory === category ? 'filled' : 'outlined'}
                />
              ))}
            </Box>
          </Box>

          {/* Images Grid */}
          <Grid container spacing={3} sx={{ mb: 6 }}>
            {filteredImages.map((image) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={image.id}>
                <ImageCard
                  image={image}
                  onEdit={handleEditImage}
                  onDelete={handleDeleteImage}
                  onView={handleViewImage}
                />
              </Grid>
            ))}
          </Grid>

          {filteredImages.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 4, mb: 6 }}>
              <Typography variant="h6" color="text.secondary">
                No images found
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Try adjusting your search or filter criteria
              </Typography>
            </Box>
          )}

          {/* Categories Section */}
          <Typography variant="h6" gutterBottom sx={{ mt: 6 }}>Image Categories</Typography>
          <Grid container spacing={3} sx={{ mb: 6 }}>
            {categories.slice(1).map((category) => (
              <Grid item xs={12} sm={6} md={4} key={category}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {category}
                    </Typography>
                    <Typography variant="h4" color="primary">
                      {images.filter(img => img.category === category).length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      images
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Usage Report Section */}
          <Typography variant="h6" gutterBottom sx={{ mt: 6 }}>Usage Report</Typography>
          <Alert severity="info" sx={{ mb: 3 }}>
            Usage tracking will be implemented with backend integration.
          </Alert>
          <Typography variant="body1" color="text.secondary">
            This section will show which images are being used where on the website,
            helping you identify unused images and optimize storage.
          </Typography>
        </TabPanel>
      </Paper>

      {/* Upload Dialog */}
      <Dialog open={uploadDialog} onClose={() => setUploadDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Upload Images</DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
              ref={fileInputRef}
            />
            <Button
              variant="outlined"
              size="large"
              startIcon={<CloudUpload />}
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              Select Images
            </Button>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Supported formats: JPG, PNG, WebP, GIF
            </Typography>
            
            {uploading && (
              <Box sx={{ mt: 3 }}>
                <LinearProgress variant="determinate" value={uploadProgress} />
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Uploading... {uploadProgress}%
                </Typography>
              </Box>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUploadDialog(false)}>Cancel</Button>
        </DialogActions>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Image</DialogTitle>
        <DialogContent>
          {selectedImage && (
            <Box>
              <img
                src={selectedImage.url}
                alt={selectedImage.alt}
                style={{ width: '100%', height: '200px', objectFit: 'cover', marginBottom: '16px' }}
              />
              <TextField
                fullWidth
                label="Image Name"
                defaultValue={selectedImage.name}
                margin="dense"
              />
              <TextField
                fullWidth
                label="Alt Text"
                defaultValue={selectedImage.alt}
                margin="dense"
              />
              <TextField
                fullWidth
                label="Category"
                defaultValue={selectedImage.category}
                margin="dense"
              />
              <TextField
                fullWidth
                label="Tags (comma separated)"
                defaultValue={selectedImage.tags.join(', ')}
                margin="dense"
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialog(false)}>Cancel</Button>
          <Button onClick={() => handleSaveEdit(selectedImage)} variant="contained">
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewDialog} onClose={() => setViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Image Details</DialogTitle>
        <DialogContent>
          {selectedImage && (
            <Box>
              <img
                src={selectedImage.url}
                alt={selectedImage.alt}
                style={{ width: '100%', maxHeight: '400px', objectFit: 'contain', marginBottom: '16px' }}
              />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">Name:</Typography>
                  <Typography variant="body2">{selectedImage.name}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">Category:</Typography>
                  <Typography variant="body2">{selectedImage.category}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">Size:</Typography>
                  <Typography variant="body2">{selectedImage.size}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">Dimensions:</Typography>
                  <Typography variant="body2">{selectedImage.dimensions}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2">Tags:</Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                    {selectedImage.tags.map((tag, index) => (
                      <Chip key={index} label={tag} size="small" />
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ImageManagement;
