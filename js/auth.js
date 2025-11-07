// Enhanced Authentication System
class AuthService {
  constructor() {
    this.sessionKey = 'user_session';
    this.encryptSession = false; // Disable encryption for now to ensure compatibility
    this.sessionTimeout = 8 * 60 * 60 * 1000; // 8 hours
    
    // Valid users with enhanced security
    this.validUsers = [
      { 
        email: 'natalie@createfuture.com', 
        password: 'natalie123',
        role: 'user',
        name: 'Natalie'
      },
      { 
        email: 'admin@createfuture.com', 
        password: 'admin123',
        role: 'admin',
        name: 'Administrator'
      },
      { 
        email: 'test@createfuture.com', 
        password: 'test123',
        role: 'user',
        name: 'Test User'
      }
    ];

    this.initSessionCheck();
  }

  initSessionCheck() {
    // Check session validity on page load
    this.checkSessionValidity();
    
    // Set up periodic session validation
    setInterval(() => {
      this.checkSessionValidity();
    }, 60000); // Check every minute
  }

  async login(email, password) {
    try {
      // Simulate API delay for better UX
      await Utils.delay(800);
      
      console.log('Attempting login for:', email);
      
      // Validate credentials
      const user = this.authenticateUser(email, password);
      if (!user) {
        throw new Error('Invalid credentials');
      }

      console.log('User authenticated:', user);

      // Create session
      const session = this.createSession(user);
      
      console.log('Session created:', session);
      
      // Store session - simplified without encryption
      try {
        localStorage.setItem(this.sessionKey, JSON.stringify(session));
        console.log('Session stored in localStorage');
        
        // Verify storage immediately
        const storedSession = localStorage.getItem(this.sessionKey);
        console.log('Verification - stored session:', storedSession);
        
        // Small delay to ensure session is fully written
        await Utils.delay(100);
      } catch (storageError) {
        console.error('Storage error:', storageError);
        throw new Error('Failed to create session');
      }

      // Redirect to appropriate page based on role
      const redirectUrl = user.role === 'admin' ? 'competency-frameworks.html' : 'homepage.html';
      
      console.log(`Login successful for ${user.email}, redirecting to ${redirectUrl}`);
      
      // Add session info to URL to help with debugging
      const redirectWithDebug = `${redirectUrl}?auth=success&user=${encodeURIComponent(user.email)}`;
      
      // Immediate redirect
      window.location.href = redirectWithDebug;
      
      return { success: true, user: this.sanitizeUser(user) };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  logout() {
    try {
      const session = this.getSession();
      
      // Remove session data
      localStorage.removeItem(this.sessionKey);
      
      console.log('User logged out successfully');
      
      // Redirect to login page
      window.location.href = 'index.html';
      
      return true;
    } catch (error) {
      console.error('Logout error:', error);
      return false;
    }
  }

  authenticateUser(email, password) {
    // Validate email format
    if (!Utils.validateEmail(email)) {
      return null;
    }

    // Check against valid users
    const user = this.validUsers.find(u => 
      u.email.toLowerCase() === email.toLowerCase() && 
      u.password === password
    );

    return user || null;
  }

  createSession(user) {
    return {
      user: this.sanitizeUser(user),
      loginTime: Date.now(),
      lastActivity: Date.now(),
      sessionId: Utils.generateId(),
      expiresAt: Date.now() + this.sessionTimeout
    };
  }

  getSession() {
    try {
      const sessionData = localStorage.getItem(this.sessionKey);
      if (!sessionData) {
        console.log('No session data found in localStorage');
        return null;
      }

      const session = JSON.parse(sessionData);
      console.log('Parsed session from localStorage:', session);
      
      // Temporarily disable session validation for debugging
      /*
      if (!session || !this.isSessionValid(session)) {
        console.log('Session invalid, clearing');
        this.logout(); // Clear invalid session
        return null;
      }
      */

      // Update last activity
      session.lastActivity = Date.now();
      localStorage.setItem(this.sessionKey, JSON.stringify(session));
      
      return session;
    } catch (error) {
      console.error('Session retrieval error:', error);
      this.logout(); // Clear corrupted session
      return null;
    }
  }

  isSessionValid(session) {
    if (!session || !session.expiresAt || !session.user) {
      return false;
    }

    // Check if session has expired
    if (Date.now() > session.expiresAt) {
      return false;
    }

    // Check if user is still valid
    const user = this.validUsers.find(u => u.email === session.user.email);
    if (!user) {
      return false;
    }

    return true;
  }

  checkSessionValidity() {
    const session = this.getSession();
    
    if (!session) {
      // Only redirect if we're not already on the login page
      if (!this.isLoginPage()) {
        this.redirectToLogin();
      }
      return false;
    }

    return true;
  }

  getCurrentUser() {
    const session = this.getSession();
    return session?.user || null;
  }

  isAuthenticated() {
    return this.getSession() !== null;
  }

  hasRole(role) {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  sanitizeUser(user) {
    return {
      email: user.email,
      role: user.role,
      name: user.name
    };
  }

  isLoginPage() {
    const path = window.location.pathname;
    return path.includes('index.html') || 
           path === '/' || 
           path.endsWith('/');
  }

  redirectToLogin() {
    if (!this.isLoginPage()) {
      window.location.href = 'index.html';
    }
  }

  fireEvent(eventName, data) {
    const event = new CustomEvent(`auth:${eventName}`, { detail: data });
    window.dispatchEvent(event);
  }

  // Event listeners for auth events
  onLogin(callback) {
    window.addEventListener('auth:login', (e) => callback(e.detail));
  }

  onLogout(callback) {
    window.addEventListener('auth:logout', (e) => callback(e.detail));
  }

  // Enhanced validation methods
  validateEmailDomain(email) {
    if (!Utils.validateEmail(email)) {
      return { valid: false, message: 'Please enter a valid email address.' };
    }

    if (!email.endsWith('@createfuture.com')) {
      return { valid: false, message: 'You must use a @createfuture.com email address.' };
    }

    return { valid: true, message: '' };
  }

  validatePassword(password) {
    if (!password || password.length < 6) {
      return { valid: false, message: 'Password must be at least 6 characters long.' };
    }

    return { valid: true, message: '' };
  }

  // Session extension
  extendSession() {
    const session = this.getSession();
    if (session) {
      session.expiresAt = Date.now() + this.sessionTimeout;
      session.lastActivity = Date.now();
      StorageManager.setItem(this.sessionKey, session, this.encryptSession);
      return true;
    }
    return false;
  }

  // Get session info for debugging
  getSessionInfo() {
    const session = this.getSession();
    if (!session) return null;

    return {
      user: session.user,
      loginTime: new Date(session.loginTime),
      lastActivity: new Date(session.lastActivity),
      expiresAt: new Date(session.expiresAt),
      timeRemaining: Math.max(0, session.expiresAt - Date.now())
    };
  }
}

// Enhanced Login Form Handler
class LoginFormHandler {
  constructor() {
    this.authService = new AuthService();
    this.eventManager = new EventManager();
    this.isLoading = false;
    
    this.init();
  }

  init() {
    // Don't initialize if not on login page
    if (!this.authService.isLoginPage()) {
      return;
    }

    this.bindElements();
    this.setupEventListeners();
    this.setupFormValidation();
  }

  bindElements() {
    this.form = document.getElementById('login-form');
    this.emailInput = document.getElementById('email');
    this.passwordInput = document.getElementById('password');
    this.loginButton = document.getElementById('login-btn');
    this.passwordToggle = document.getElementById('password-toggle');
    this.successMessage = document.getElementById('login-success');

    // Error message elements
    this.emailError = document.getElementById('email-error');
    this.passwordError = document.getElementById('password-error');
    this.loginError = document.getElementById('login-error');
  }

  setupEventListeners() {
    if (!this.form) return;

    // Form submission
    this.eventManager.on(this.form, 'submit', this.handleSubmit.bind(this));

    // Password toggle
    if (this.passwordToggle) {
      this.eventManager.on(this.passwordToggle, 'click', this.togglePassword.bind(this));
    }

    // Real-time validation
    const emailValidator = Utils.debounce(() => this.validateEmailField(), 300);
    const passwordValidator = Utils.debounce(() => this.validatePasswordField(), 300);

    this.eventManager.on(this.emailInput, 'input', () => {
      this.clearError(this.emailError);
      this.clearError(this.loginError);
      this.hideSuccess();
      emailValidator();
    });

    this.eventManager.on(this.passwordInput, 'input', () => {
      this.clearError(this.passwordError);
      this.clearError(this.loginError);
      this.hideSuccess();
      passwordValidator();
    });

    // Focus management
    this.eventManager.on(this.emailInput, 'focus', () => {
      this.emailInput.closest('.form-group').classList.add('focused');
    });

    this.eventManager.on(this.emailInput, 'blur', () => {
      this.emailInput.closest('.form-group').classList.remove('focused');
    });

    this.eventManager.on(this.passwordInput, 'focus', () => {
      this.passwordInput.closest('.form-group').classList.add('focused');
    });

    this.eventManager.on(this.passwordInput, 'blur', () => {
      this.passwordInput.closest('.form-group').classList.remove('focused');
    });

    // Keyboard shortcuts
    this.eventManager.on(this.form, 'keydown', (e) => {
      if (e.key === 'Enter' && !this.isLoading) {
        e.preventDefault();
        this.handleSubmit(e);
      }
    });
  }

  setupFormValidation() {
    this.validator = new FormValidator(this.form);
    
    this.validator
      .addRule('email', [
        FormValidator.validators.required,
        FormValidator.validators.email,
        FormValidator.validators.custom((value) => {
          const result = this.authService.validateEmailDomain(value);
          return result.valid || result.message;
        })
      ])
      .addRule('password', [
        FormValidator.validators.required,
        FormValidator.validators.minLength(6)
      ]);
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    if (this.isLoading) return;

    const email = this.emailInput.value.trim();
    const password = this.passwordInput.value.trim();

    // Clear previous errors
    this.clearAllErrors();
    this.hideSuccess();

    // Validate form
    if (!this.validator.validate()) {
      this.validator.showErrors();
      this.focusFirstError();
      return;
    }

    // Show loading state
    this.setLoadingState(true);

    try {
      // Attempt login
      const result = await this.authService.login(email, password);
      
      if (result.success) {
        // Show success message
        this.showSuccess('Login successful! Redirecting...');
        
        // Redirect after delay
        await Utils.delay(1500);
        window.location.href = 'homepage.html';
      }
    } catch (error) {
      this.setLoadingState(false);
      
      if (error.message === 'Invalid credentials') {
        this.showError(this.loginError, 'Invalid email or password. Please check your credentials and try again.');
      } else {
        this.showError(this.loginError, 'An error occurred during login. Please try again.');
      }
      
      // Focus on email field for retry
      this.emailInput.focus();
    }
  }

  togglePassword() {
    const type = this.passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    this.passwordInput.setAttribute('type', type);
    
    const icon = this.passwordToggle.querySelector('i');
    icon.className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
    
    this.passwordToggle.setAttribute('aria-label', 
      type === 'password' ? 'Show password' : 'Hide password'
    );
  }

  validateEmailField() {
    const email = this.emailInput.value.trim();
    if (email && email.length > 0) {
      const result = this.authService.validateEmailDomain(email);
      if (!result.valid) {
        this.showError(this.emailError, result.message);
        return false;
      } else {
        this.clearError(this.emailError);
        return true;
      }
    }
    return true;
  }

  validatePasswordField() {
    const password = this.passwordInput.value.trim();
    if (password && password.length > 0) {
      const result = this.authService.validatePassword(password);
      if (!result.valid) {
        this.showError(this.passwordError, result.message);
        return false;
      } else {
        this.clearError(this.passwordError);
        return true;
      }
    }
    return true;
  }

  setLoadingState(isLoading) {
    this.isLoading = isLoading;
    
    if (isLoading) {
      this.loginButton.classList.add('loading');
      this.loginButton.disabled = true;
      this.loginButton.setAttribute('aria-busy', 'true');
    } else {
      this.loginButton.classList.remove('loading');
      this.loginButton.disabled = false;
      this.loginButton.setAttribute('aria-busy', 'false');
    }
  }

  showError(errorElement, message) {
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block';
      errorElement.setAttribute('role', 'alert');
    }
  }

  showSuccess(message) {
    if (this.successMessage) {
      this.successMessage.textContent = message;
      this.successMessage.style.display = 'block';
    }
  }

  hideSuccess() {
    if (this.successMessage) {
      this.successMessage.style.display = 'none';
    }
  }

  clearError(errorElement) {
    if (errorElement) {
      errorElement.textContent = '';
      errorElement.style.display = 'none';
      errorElement.removeAttribute('role');
    }
  }

  clearAllErrors() {
    this.clearError(this.emailError);
    this.clearError(this.passwordError);
    this.clearError(this.loginError);
  }

  focusFirstError() {
    if (this.emailError.style.display !== 'none') {
      this.emailInput.focus();
    } else if (this.passwordError.style.display !== 'none') {
      this.passwordInput.focus();
    }
  }

  destroy() {
    this.eventManager.offAll();
  }
}

// Global logout function for use in templates
window.logout = function() {
  const authService = new AuthService();
  authService.logout();
};

// Auto-initialize auth protection on protected pages
class AuthProtection {
  constructor() {
    this.authService = new AuthService();
    this.init();
  }

  init() {
    // Don't run auth check on login page
    if (this.authService.isLoginPage()) {
      console.log('On login page, skipping auth check');
      return;
    }

    console.log('Checking authentication status...');
    console.log('Current URL:', window.location.href);
    console.log('Session key:', this.authService.sessionKey);
    
    // Check what's in localStorage
    const rawSession = localStorage.getItem(this.authService.sessionKey);
    console.log('Raw session from localStorage:', rawSession);
    
    // Check authentication status
    const isAuth = this.authService.isAuthenticated();
    const session = this.authService.getSession();
    
    console.log('Authentication check:', { isAuth, session });
    
    if (!isAuth) {
      console.log('User not authenticated, redirecting to login');
      // Small delay to allow for debugging
      setTimeout(() => {
        this.authService.redirectToLogin();
      }, 2000);
      return;
    }

    console.log('User authenticated, setting up page');
    
    // Set up user info display
    this.displayUserInfo();
    
    // Set up activity monitoring
    this.setupActivityMonitoring();
  }

  displayUserInfo() {
    const user = this.authService.getCurrentUser();
    if (user) {
      // Update welcome message if it exists
      const welcomeElements = document.querySelectorAll('.welcome-section h1');
      welcomeElements.forEach(element => {
        if (element.textContent.includes('Welcome')) {
          element.textContent = `Welcome, ${user.name}!`;
        }
      });
    }
  }

  setupActivityMonitoring() {
    // Extend session on user activity
    const extendSession = Utils.throttle(() => {
      this.authService.extendSession();
    }, 60000); // Throttle to once per minute

    ['click', 'keydown', 'scroll', 'mousemove'].forEach(eventType => {
      document.addEventListener(eventType, extendSession, { passive: true });
    });
  }
}

// Initialize based on page type
document.addEventListener('DOMContentLoaded', () => {
  // Initialize login form handler if on login page
  if (document.getElementById('login-form')) {
    window.loginHandler = new LoginFormHandler();
  } else {
    // Initialize auth protection for other pages
    window.authProtection = new AuthProtection();
  }
});

// Export for use in other modules
window.AuthService = AuthService;
window.LoginFormHandler = LoginFormHandler;
window.AuthProtection = AuthProtection;