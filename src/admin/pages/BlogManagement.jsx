import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Avatar,
  Menu,
  Tabs,
  Tab,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  MoreVert,
  Schedule,
  Publish,
  ArticleOutlined,
} from '@mui/icons-material';

function TabPanel({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const BlogCard = ({ blog, onEdit, onDelete, onView, onPublish }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'published': return 'success';
      case 'draft': return 'default';
      case 'scheduled': return 'warning';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'published': return <Publish />;
      case 'draft': return <ArticleOutlined />;
      case 'scheduled': return <Schedule />;
      default: return <ArticleOutlined />;
    }
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1, mr: 1 }}>
            {blog.title}
          </Typography>
          <IconButton size="small" onClick={handleMenuOpen}>
            <MoreVert />
          </IconButton>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {blog.excerpt}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ width: 24, height: 24, mr: 1 }} src={blog.author.avatar}>
            {blog.author.name[0]}
          </Avatar>
          <Typography variant="caption" color="text.secondary">
            {blog.author.name} • {blog.publishDate}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            {blog.tags.map((tag, index) => (
              <Chip key={index} label={tag} size="small" />
            ))}
          </Box>
          <Chip
            icon={getStatusIcon(blog.status)}
            label={blog.status}
            color={getStatusColor(blog.status)}
            size="small"
          />
        </Box>

        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <MenuItem onClick={() => { onView(blog); handleMenuClose(); }}>
            <Visibility sx={{ mr: 1 }} /> View
          </MenuItem>
          <MenuItem onClick={() => { onEdit(blog); handleMenuClose(); }}>
            <Edit sx={{ mr: 1 }} /> Edit
          </MenuItem>
          {blog.status === 'draft' && (
            <MenuItem onClick={() => { onPublish(blog); handleMenuClose(); }}>
              <Publish sx={{ mr: 1 }} /> Publish
            </MenuItem>
          )}
          <MenuItem onClick={() => { onDelete(blog.id); handleMenuClose(); }} sx={{ color: 'error.main' }}>
            <Delete sx={{ mr: 1 }} /> Delete
          </MenuItem>
        </Menu>
      </CardContent>
    </Card>
  );
};

const BlogManagement = () => {
  const [tabValue, setTabValue] = useState(0);
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: 'The Future of Web Design Trends 2024',
      excerpt: 'Exploring the latest trends in web design and user experience that will shape the digital landscape in 2024.',
      content: '<p>Full blog content here...</p>',
      status: 'published',
      author: { name: 'John Doe', avatar: null },
      publishDate: '2024-01-15',
      tags: ['web design', 'trends', 'UX'],
      category: 'Design',
      featured: true,
      views: 1250,
    },
    {
      id: 2,
      title: 'Building Responsive Layouts with CSS Grid',
      excerpt: 'A comprehensive guide to creating modern, responsive layouts using CSS Grid and Flexbox.',
      content: '<p>Full blog content here...</p>',
      status: 'draft',
      author: { name: 'Jane Smith', avatar: null },
      publishDate: '2024-01-20',
      tags: ['CSS', 'responsive', 'tutorial'],
      category: 'Development',
      featured: false,
      views: 0,
    },
    {
      id: 3,
      title: 'Brand Identity Design Process',
      excerpt: 'Step-by-step process of creating a strong brand identity from concept to implementation.',
      content: '<p>Full blog content here...</p>',
      status: 'scheduled',
      author: { name: 'Mike Johnson', avatar: null },
      publishDate: '2024-01-25',
      tags: ['branding', 'identity', 'process'],
      category: 'Branding',
      featured: false,
      views: 0,
    },
  ]);

  const [editDialog, setEditDialog] = useState(false);
  const [viewDialog, setViewDialog] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [newBlog, setNewBlog] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    tags: [],
    featured: false,
    status: 'draft',
  });

  const categories = ['All', 'Design', 'Development', 'Branding', 'Marketing', 'Tutorial'];

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleCreateBlog = () => {
    setSelectedBlog(null);
    setNewBlog({
      title: '',
      excerpt: '',
      content: '',
      category: '',
      tags: [],
      featured: false,
      status: 'draft',
    });
    setEditDialog(true);
  };

  const handleEditBlog = (blog) => {
    setSelectedBlog(blog);
    setNewBlog({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      tags: blog.tags,
      featured: blog.featured,
      status: blog.status,
    });
    setEditDialog(true);
  };

  const handleViewBlog = (blog) => {
    setSelectedBlog(blog);
    setViewDialog(true);
  };

  const handleDeleteBlog = (blogId) => {
    setBlogs(prev => prev.filter(blog => blog.id !== blogId));
  };

  const handlePublishBlog = (blog) => {
    setBlogs(prev => prev.map(b => 
      b.id === blog.id ? { ...b, status: 'published', publishDate: new Date().toISOString().split('T')[0] } : b
    ));
  };

  const handleSaveBlog = () => {
    if (selectedBlog) {
      // Update existing blog
      setBlogs(prev => prev.map(blog => 
        blog.id === selectedBlog.id ? { ...blog, ...newBlog } : blog
      ));
    } else {
      // Create new blog
      const blogData = {
        ...newBlog,
        id: Date.now(),
        author: { name: 'Current User', avatar: null },
        publishDate: new Date().toISOString().split('T')[0],
        views: 0,
      };
      setBlogs(prev => [...prev, blogData]);
    }
    setEditDialog(false);
  };

  const handleInputChange = (field, value) => {
    setNewBlog(prev => ({ ...prev, [field]: value }));
  };

  const getBlogsByStatus = (status) => {
    return blogs.filter(blog => blog.status === status);
  };

  const getTotalViews = () => {
    return blogs.reduce((total, blog) => total + blog.views, 0);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Blog Management</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreateBlog}
        >
          Create New Blog
        </Button>
      </Box>

      <Paper>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Blog Management" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          {/* All Blogs Section */}
          <Typography variant="h6" gutterBottom>All Blogs</Typography>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {blogs.map((blog) => (
              <Grid item xs={12} md={6} lg={4} key={blog.id}>
                <BlogCard
                  blog={blog}
                  onEdit={handleEditBlog}
                  onDelete={handleDeleteBlog}
                  onView={handleViewBlog}
                  onPublish={handlePublishBlog}
                />
              </Grid>
            ))}
          </Grid>

          {blogs.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h6" color="text.secondary">
                No blogs found
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleCreateBlog}
                sx={{ mt: 2 }}
              >
                Create Your First Blog
              </Button>
            </Box>
          )}

          {/* Analytics Section */}
          <Typography variant="h6" gutterBottom sx={{ mt: 6 }}>Blog Analytics</Typography>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography variant="h6" color="text.secondary">Total Blogs</Typography>
                  <Typography variant="h3" color="primary">{blogs.length}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography variant="h6" color="text.secondary">Published</Typography>
                  <Typography variant="h3" color="success.main">
                    {getBlogsByStatus('published').length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography variant="h6" color="text.secondary">Drafts</Typography>
                  <Typography variant="h3" color="warning.main">
                    {getBlogsByStatus('draft').length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography variant="h6" color="text.secondary">Total Views</Typography>
                  <Typography variant="h3" color="info.main">{getTotalViews()}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Title</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Views</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Author</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {blogs.map((blog) => (
                  <TableRow key={blog.id}>
                    <TableCell>{blog.title}</TableCell>
                    <TableCell>
                      <Chip
                        label={blog.status}
                        color={blog.status === 'published' ? 'success' : 'default'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{blog.views}</TableCell>
                    <TableCell>{blog.publishDate}</TableCell>
                    <TableCell>{blog.author.name}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Categories Section */}
          <Typography variant="h6" gutterBottom sx={{ mt: 6 }}>Blog Categories</Typography>
          <Grid container spacing={3}>
            {categories.slice(1).map((category) => (
              <Grid item xs={12} sm={6} md={4} key={category}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>{category}</Typography>
                    <Typography variant="h4" color="primary">
                      {blogs.filter(blog => blog.category === category).length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">blogs</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </TabPanel>
      </Paper>

      {/* Edit/Create Dialog */}
      <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedBlog ? 'Edit Blog' : 'Create New Blog'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Title"
                value={newBlog.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Excerpt"
                multiline
                rows={2}
                value={newBlog.excerpt}
                onChange={(e) => handleInputChange('excerpt', e.target.value)}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Content"
                multiline
                rows={8}
                value={newBlog.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                placeholder="Write your blog content here..."
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={newBlog.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  label="Category"
                >
                  {categories.slice(1).map((category) => (
                    <MenuItem key={category} value={category}>{category}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={newBlog.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  label="Status"
                >
                  <MenuItem value="draft">Draft</MenuItem>
                  <MenuItem value="published">Published</MenuItem>
                  <MenuItem value="scheduled">Scheduled</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Tags (comma separated)"
                value={newBlog.tags.join(', ')}
                onChange={(e) => handleInputChange('tags', e.target.value.split(', ').filter(Boolean))}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={newBlog.featured}
                    onChange={(e) => handleInputChange('featured', e.target.checked)}
                  />
                }
                label="Featured Blog"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveBlog} variant="contained">
            {selectedBlog ? 'Update' : 'Create'} Blog
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewDialog} onClose={() => setViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Blog Preview</DialogTitle>
        <DialogContent>
          {selectedBlog && (
            <Box>
              <Typography variant="h5" gutterBottom>{selectedBlog.title}</Typography>
              <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                {selectedBlog.excerpt}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  By {selectedBlog.author.name} • {selectedBlog.publishDate}
                </Typography>
                <Chip label={selectedBlog.status} size="small" sx={{ ml: 2 }} />
              </Box>
              <div dangerouslySetInnerHTML={{ __html: selectedBlog.content }} />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialog(false)}>Close</Button>
          {selectedBlog && (
            <Button onClick={() => handleEditBlog(selectedBlog)} variant="contained">
              Edit Blog
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BlogManagement;
