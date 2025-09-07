# Brand Gradient Admin Panel

A comprehensive Content Management System (CMS) for the Brand Gradient website, built with React and Material-UI.

## Features

### 🏠 Dashboard
- Overview statistics and analytics
- Recent activity monitoring
- Quick action buttons
- System health indicators

### 📝 Content Management
- Edit homepage content (hero, about, services sections)
- Manage page content for About, Services, Contact pages
- Update footer information and social links
- Real-time preview of changes
- Content versioning and rollback

### 🖼️ Image Management
- Upload and organize images by categories
- Image optimization and resizing
- Bulk upload functionality
- Usage tracking (which images are used where)
- Tag-based search and filtering
- Responsive image gallery

### 📰 Blog Management
- Create, edit, and publish blog posts
- Rich text editor with formatting options
- Draft and scheduled post support
- Category and tag management
- SEO optimization fields
- Comment management
- Analytics and view tracking

### 👥 User Management
- Create and manage admin users
- Role-based access control (Super Admin, Admin, Editor)
- User activity monitoring
- Account activation/deactivation
- Password reset functionality

### ⚙️ Settings
- General site settings
- Security configurations
- Backup and restore functionality
- API key management
- Theme customization
- Notification preferences

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- React 18+
- Material-UI 5+

### Installation

1. The admin panel is already integrated into the main project
2. Navigate to `/admin` to access the admin login
3. Use demo credentials:
   - Email: `admin@brandgradient.com`
   - Password: `admin123`

### Project Structure

```
src/admin/
├── AdminApp.jsx              # Main admin application
├── components/
│   ├── AdminSidebar.jsx      # Navigation sidebar
│   ├── AdminNavbar.jsx       # Top navigation bar
│   ├── FileUploadDialog.jsx  # File upload component
│   └── ConfirmDialog.jsx     # Confirmation dialogs
├── pages/
│   ├── AdminLogin.jsx        # Login page
│   ├── Dashboard.jsx         # Main dashboard
│   ├── ContentManagement.jsx # Content editing
│   ├── ImageManagement.jsx   # Image upload/management
│   ├── BlogManagement.jsx    # Blog creation/editing
│   ├── UserManagement.jsx    # User administration
│   └── Settings.jsx          # System settings
└── context/
    └── AdminContext.jsx      # Global state management
```

## Admin Panel Sections

### 1. Dashboard
- **Statistics**: Total visitors, published blogs, images, active users
- **Recent Activity**: Latest actions performed on the site
- **Quick Actions**: Direct links to common tasks
- **System Status**: Server health and performance metrics

### 2. Content Management
Organized into tabs for different page sections:

#### Homepage Tab
- Hero section (title, subtitle, description)
- About section preview
- Services overview
- Call-to-action buttons

#### About Page Tab
- Company description
- Mission and vision statements
- Team introduction
- Company history

#### Services Tab
- Service categories
- Individual service descriptions
- Pricing information
- Feature highlights

#### Contact Tab
- Contact information
- Office addresses
- Social media links
- Business hours

#### Footer Tab
- Copyright information
- Quick links
- Newsletter signup
- Legal pages

### 3. Image Management
- **Categories**: Hero, About, Services, Portfolio, Team, Blog
- **Bulk Upload**: Multiple file selection with progress tracking
- **Image Optimization**: Automatic compression and format conversion
- **Usage Tracking**: See where each image is being used
- **Search & Filter**: Find images by name, category, or tags

### 4. Blog Management
- **WYSIWYG Editor**: Rich text editing with formatting options
- **SEO Tools**: Meta descriptions, keywords, URL slugs
- **Publishing Options**: Draft, scheduled, published states
- **Categories & Tags**: Organize content for better navigation
- **Analytics**: View counts, engagement metrics
- **Media Integration**: Embed images and videos

### 5. User Management
- **Role Management**: 
  - Super Admin: Full access to all features
  - Admin: Can manage content and users
  - Editor: Can create and edit content only
- **Account Security**: Password policies, two-factor authentication
- **Activity Logs**: Track user actions and login history
- **Bulk Operations**: Mass user import/export

### 6. Settings
- **General**: Site name, description, timezone, maintenance mode
- **Security**: Authentication settings, IP restrictions, session timeouts
- **Backup**: Automated backups, manual backup creation
- **API Keys**: Third-party service integrations
- **Theme**: Color schemes, logo uploads, custom CSS

## Security Features

### Authentication
- Secure login with email and password
- Role-based access control
- Session management
- Password encryption

### Access Control
- Protected admin routes
- Permission-based feature access
- IP whitelisting support
- Activity logging

### Data Protection
- CSRF protection
- XSS prevention
- SQL injection prevention
- Secure file uploads

## API Integration

### Future Backend Integration
The admin panel is designed to work with RESTful APIs:

```javascript
// Example API endpoints
GET    /api/content        # Fetch all content
PUT    /api/content        # Update content
POST   /api/images         # Upload images
DELETE /api/images/:id     # Delete image
GET    /api/blogs          # Fetch blogs
POST   /api/blogs          # Create blog
PUT    /api/blogs/:id      # Update blog
DELETE /api/blogs/:id      # Delete blog
```

### State Management
Uses React Context for global state management:
- Content data
- User information
- Images and media
- Blog posts
- System settings

## Responsive Design

The admin panel is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices (limited functionality)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development

### Running in Development Mode
```bash
npm start
```

### Building for Production
```bash
npm run build
```

### Environment Variables
```env
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_UPLOAD_URL=http://localhost:3001/uploads
```

## Customization

### Adding New Features
1. Create new page components in `src/admin/pages/`
2. Add routes in `AdminApp.jsx`
3. Update sidebar navigation in `AdminSidebar.jsx`
4. Add state management in `AdminContext.jsx`

### Styling
The admin panel uses Material-UI with custom theme:
- Primary color: #1976d2
- Secondary color: #dc004e
- Dark mode support
- Custom component styling

## Deployment

### Production Build
```bash
npm run build
```

### Environment Setup
1. Configure API endpoints
2. Set up authentication service
3. Configure file upload storage
4. Set up database connections

## Support

For technical support or feature requests:
- Email: dev@brandgradient.com
- Documentation: [Admin Panel Docs](docs/admin-panel.md)
- Issues: [GitHub Issues](https://github.com/brandgradient/issues)

## License

This admin panel is proprietary software developed for Brand Gradient.
Unauthorized distribution or modification is prohibited.

---

**Version**: 1.0.0  
**Last Updated**: January 2024  
**Developed by**: Brand Gradient Development Team
