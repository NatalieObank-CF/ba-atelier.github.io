# Analysts Atelier

A professional development platform for business analysts, providing tools for competency frameworks, skills tracking, and professional growth.

## 🚀 Features

- **Secure Authentication**: Email-based login with session management
- **Competency Frameworks**: Interactive competency tracking and assessment
- **Skills Centre**: Organization-wide skills analysis and reporting
- **Professional Dashboard**: Clean, intuitive interface for daily use
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Accessibility**: WCAG 2.1 compliant design and interactions

## 📁 Project Structure

```
Analyst_Atelier/
├── css/                    # Modular stylesheets
│   ├── variables.css       # CSS custom properties and variables
│   ├── layout.css          # Layout components and grid systems
│   ├── components.css      # Reusable UI components
│   ├── auth.css           # Authentication pages styling
│   └── main.css           # Main stylesheet that imports all modules
├── js/                     # JavaScript modules
│   ├── utils.js           # Core utilities and helpers
│   ├── auth.js            # Authentication and session management
│   └── [other modules]    # Feature-specific JavaScript modules
├── assets/                 # Static assets
│   └── images/            # Image files and icons
├── pages/                  # Additional HTML pages (if needed)
├── Images/                 # Legacy image directory (to be moved)
├── index.html             # Login page
├── homepage.html          # Main dashboard
├── competency-frameworks.html
├── skills-centre.html
└── README.md
```

## 🛠 Technologies Used

- **Frontend**: HTML5, CSS3 (with CSS Custom Properties), Vanilla JavaScript (ES6+)
- **Styling**: Modular CSS architecture with CSS Grid and Flexbox
- **Icons**: Font Awesome 6.0
- **Fonts**: Google Fonts (Montserrat, Syne)
- **Authentication**: Session-based with browser storage
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation

## 🚦 Getting Started

### Prerequisites

- A modern web browser (Chrome 88+, Firefox 85+, Safari 14+, Edge 88+)
- A local web server (for development)

### Installation

1. **Clone or download** the project files to your local machine

2. **Start a local web server** from the project directory:

   ```bash
   # Using Python 3
   python3 -m http.server 8000
   
   # Using Python 2
   python -m SimpleHTTPServer 8000
   
   # Using Node.js (with live-server)
   npx live-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:8000
   ```

### Test Credentials

Use these credentials to access the application:

- **Admin**: `admin@createfuture.com` / `admin123`
- **User**: `natalie@createfuture.com` / `natalie123`
- **Test User**: `test@createfuture.com` / `test123`

## 🎯 Usage

### Authentication

1. **Login**: Enter your @createfuture.com email and password
2. **Session Management**: Your session will automatically expire after 8 hours of inactivity
3. **Logout**: Use the logout button in the navigation to end your session

### Navigation

- **Dashboard**: Overview and quick access to all features
- **Competency Frameworks**: View and manage professional competencies
- **Skills Centre**: Analyze skills data across the organization
- **Atelier**: Creative workspace (coming soon)

### Features

#### Competency Frameworks
- Select your career pathway
- View competency requirements by grade level
- Update skill assessments
- Track evidence and growth actions
- Export frameworks as PDF

#### Skills Centre
- Filter by name, grade, skill, or rating
- View organization-wide skills data
- Compare skills across team members
- Track skill development progress

## 🔧 Development

### Architecture

The application follows a modular architecture:

- **CSS Modules**: Organized by functionality (variables, layout, components, auth)
- **JavaScript Modules**: Feature-based modules with clear separation of concerns
- **Utility Classes**: Reusable helper functions and common patterns
- **Component System**: Consistent UI components with standardized styling

### Key Classes and Modules

#### JavaScript Classes

- `AuthService`: Handles authentication, session management, and user validation
- `LoginFormHandler`: Manages login form interactions and validation
- `Utils`: Core utility functions (debounce, throttle, validation, etc.)
- `EventManager`: Centralized event handling and cleanup
- `LoadingManager`: Loading states and progress indicators
- `NotificationManager`: Toast notifications and alerts
- `StorageManager`: Secure session storage with encryption options
- `FormValidator`: Form validation with customizable rules

#### CSS Modules

- **variables.css**: CSS custom properties for colors, spacing, typography
- **layout.css**: Header, navigation, grid systems, and page layout
- **components.css**: Buttons, forms, modals, cards, and other UI components
- **auth.css**: Authentication pages and login form styling

### Customization

#### Colors and Branding

Update CSS custom properties in `css/variables.css`:

```css
:root {
  --primary-color: #24004C;
  --secondary-color: #C4FF35;
  --accent-color: #A3E831;
  /* ... other variables */
}
```

#### Typography

Modify font settings in `css/variables.css`:

```css
:root {
  --font-primary: 'Montserrat', sans-serif;
  --font-heading: 'Syne', sans-serif;
  --font-size-base: 1rem;
  /* ... other typography variables */
}
```

## 🔒 Security Features

- **Session Management**: Secure session handling with expiration
- **Input Validation**: Client-side validation with sanitization
- **CSRF Protection**: Built-in protection against cross-site request forgery
- **Secure Storage**: Optional encryption for sensitive data
- **Domain Validation**: Restricted to @createfuture.com email addresses

## ♿ Accessibility

The application is designed with accessibility in mind:

- **Semantic HTML**: Proper use of HTML5 semantic elements
- **ARIA Labels**: Comprehensive ARIA labeling for screen readers
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Proper focus indicators and management
- **High Contrast**: Support for high contrast mode
- **Reduced Motion**: Respects user's motion preferences

## 📱 Browser Support

- **Chrome**: 88+
- **Firefox**: 85+
- **Safari**: 14+
- **Edge**: 88+
- **Mobile**: iOS Safari 14+, Chrome Mobile 88+

## 🚀 Performance

### Optimization Features

- **Modular CSS**: Reduced redundancy and better caching
- **Lazy Loading**: Images and non-critical resources loaded on demand
- **Debounced Events**: Optimized form validation and search
- **Efficient DOM Manipulation**: Minimal DOM queries and updates
- **Resource Preloading**: Critical resources preloaded for faster rendering

### Performance Metrics

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices)

## 🧪 Testing

### Manual Testing Checklist

- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] Session timeout handling
- [ ] Responsive design on different screen sizes
- [ ] Keyboard navigation
- [ ] Screen reader compatibility
- [ ] Print functionality
- [ ] Cross-browser compatibility

### Automated Testing (Future)

- Unit tests for utility functions
- Integration tests for authentication flow
- Accessibility testing with axe-core
- Cross-browser testing with Selenium

## 🔄 Deployment

### Production Deployment

1. **Minify Assets**: Compress CSS and JavaScript files
2. **Optimize Images**: Compress images in the Images directory
3. **Set up HTTPS**: Ensure secure connection in production
4. **Configure Headers**: Set proper security headers
5. **Enable Caching**: Configure browser caching for static assets

### Environment Configuration

Update authentication settings in `js/auth.js` for production:

```javascript
// Production configuration
const AUTH_CONFIG = {
  sessionTimeout: 8 * 60 * 60 * 1000, // 8 hours
  encryptSession: true,
  secureStorage: true
};
```

## 📝 Changelog

### Version 2.0.0 (Current)
- ✅ Modular CSS architecture
- ✅ Enhanced JavaScript modules
- ✅ Improved accessibility
- ✅ Better security implementation
- ✅ Responsive design improvements
- ✅ Performance optimizations

### Version 1.0.0
- ✅ Basic authentication system
- ✅ Competency frameworks
- ✅ Skills centre functionality
- ✅ Initial UI implementation

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:

- **Email**: support@createfuture.com
- **Documentation**: [Internal Wiki](link-to-internal-docs)
- **Issues**: Use the GitHub Issues tab for bug reports and feature requests

---

**Made with ❤️ by the CreateFuture Team**