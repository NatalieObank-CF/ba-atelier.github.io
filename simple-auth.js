// Simple and reliable authentication system
class SimpleAuth {
  constructor() {
    this.sessionKey = 'simple_user_session';
    this.usersKey = 'custom_user_passwords';
    this.users = [
      // Team Members
      { email: 'natalie.obank@createfuture.com', password: 'natalie123', role: 'admin', name: 'Natalie Obank', isDefault: true },
      { email: 'alex.collins@createfuture.com', password: 'alex123', role: 'user', name: 'Alex Collins', isDefault: true },
      { email: 'amy.nicholson@createfuture.com', password: 'amy123', role: 'user', name: 'Amy Nicholson', isDefault: true },
      { email: 'bob.workman@createfuture.com', password: 'bob123', role: 'user', name: 'Bob Workman', isDefault: true },
      { email: 'bunmi.oliyide@createfuture.com', password: 'bunmi123', role: 'user', name: 'Bunmi Oliyide', isDefault: true },
      { email: 'christine.orr@createfuture.com', password: 'christine123', role: 'user', name: 'Christine Orr', isDefault: true },
      { email: 'craig.gibson@createfuture.com', password: 'craig123', role: 'user', name: 'Craig Gibson', isDefault: true },
      { email: 'dawn.keegan@createfuture.com', password: 'dawn123', role: 'user', name: 'Dawn Keegan', isDefault: true },
      { email: 'gavin.hill@createfuture.com', password: 'gavin123', role: 'user', name: 'Gavin Hill', isDefault: true },
      { email: 'jim.coburn@createfuture.com', password: 'jim123', role: 'user', name: 'Jim Coburn', isDefault: true },
      { email: 'jonny.morris@createfuture.com', password: 'jonny123', role: 'user', name: 'Jonny Morris', isDefault: true },
      { email: 'lewis.pearson@createfuture.com', password: 'lewis123', role: 'user', name: 'Lewis Pearson', isDefault: true },
      { email: 'nicole.shelley-de-santana@createfuture.com', password: 'nicole123', role: 'user', name: 'Nicole Shelley De Santana', isDefault: true },
      { email: 'nikke.kangasmaa@createfuture.com', password: 'nikke123', role: 'user', name: 'Nikke Kangasmaa', isDefault: true },
      { email: 'olaray.oseni@createfuture.com', password: 'olaray123', role: 'user', name: 'Olaray Oseni', isDefault: true },
      { email: 'sebastian.gaetani@createfuture.com', password: 'sebastian123', role: 'user', name: 'Sebastian Gaetani', isDefault: true },
      { email: 'skye.watkins@createfuture.com', password: 'skye123', role: 'user', name: 'Skye Watkins', isDefault: true },
      { email: 'thais.ebling@createfuture.com', password: 'thais123', role: 'user', name: 'Thais Ebling', isDefault: true },
      
      // Legacy/Test accounts for backward compatibility
      { email: 'natalie@createfuture.com', password: 'natalie123', role: 'user', name: 'Natalie', isDefault: false },
      { email: 'admin@createfuture.com', password: 'admin123', role: 'admin', name: 'Administrator', isDefault: false },
      { email: 'test@createfuture.com', password: 'test123', role: 'user', name: 'Test User', isDefault: false }
    ];
  }

  login(email, password) {
    console.log('Simple auth login attempt:', email);
    
    // Show loading state
    this.showLoading();
    
    // Simulate authentication delay for better UX
    return new Promise((resolve, reject) => {
      setTimeout(async () => {
        try {
          const user = this.authenticateUser(email, password);
          
          if (!user) {
            this.hideLoading();
            reject(new Error('Invalid credentials'));
            return;
          }

          // Check if user is using default password (only if no custom password exists)
          const customPasswords = this.getCustomPasswords();
          const hasCustomPassword = customPasswords[email];
          
          if (user.isDefault && !hasCustomPassword && this.isUsingDefaultPassword(email, password)) {
            this.hideLoading();
            await this.promptPasswordChange(user);
            resolve();
            return;
          }

          const session = {
            email: user.email,
            name: user.name,
            role: user.role,
            loginTime: new Date().toISOString()
          };

          localStorage.setItem(this.sessionKey, JSON.stringify(session));
          console.log('Session saved:', session);

          const redirectUrl = 'homepage.html'; // All users go to homepage
          console.log('Redirecting to:', redirectUrl);
          
          // Keep loading state during redirect
          window.location.href = redirectUrl;
          resolve();
        } catch (error) {
          this.hideLoading();
          reject(error);
        }
      }, 1200); // 1.2 second delay for realistic feel
    });
  }

  authenticateUser(email, password) {
    // First check custom passwords
    const customPasswords = this.getCustomPasswords();
    if (customPasswords[email] && customPasswords[email] === password) {
      const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
      return user ? { ...user, isDefault: false } : null;
    }

    // Then check default passwords
    const user = this.users.find(u => 
      u.email.toLowerCase() === email.toLowerCase() && 
      u.password === password
    );

    return user || null;
  }

  isUsingDefaultPassword(email, password) {
    const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    return user && user.password === password && user.isDefault;
  }

  getCustomPasswords() {
    try {
      const stored = localStorage.getItem(this.usersKey);
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error('Error retrieving custom passwords:', error);
      return {};
    }
  }

  setCustomPassword(email, newPassword) {
    try {
      const customPasswords = this.getCustomPasswords();
      customPasswords[email] = newPassword;
      localStorage.setItem(this.usersKey, JSON.stringify(customPasswords));
      return true;
    } catch (error) {
      console.error('Error saving custom password:', error);
      return false;
    }
  }

  async promptPasswordChange(user) {
    return new Promise((resolve) => {
      // Create password change modal
      const modal = document.createElement('div');
      modal.id = 'password-change-modal';
      modal.innerHTML = `
        <div class="modal-overlay">
          <div class="modal-content">
            <h2>Welcome, ${user.name.split(' ')[0]}!</h2>
            <p>This is your first login. Please create a new password for security.</p>
            
            <form id="password-change-form">
              <div class="form-group">
                <label for="new-password">New Password:</label>
                <div class="password-input-container">
                  <input type="password" id="new-password" required minlength="6">
                  <button type="button" class="password-toggle" onclick="togglePasswordVisibility('new-password')">
                    <i class="fas fa-eye"></i>
                  </button>
                </div>
              </div>
              
              <div class="form-group">
                <label for="confirm-password">Confirm Password:</label>
                <div class="password-input-container">
                  <input type="password" id="confirm-password" required minlength="6">
                  <button type="button" class="password-toggle" onclick="togglePasswordVisibility('confirm-password')">
                    <i class="fas fa-eye"></i>
                  </button>
                </div>
              </div>
              
              <div id="password-error" class="error-message" style="display: none;"></div>
              
              <div class="form-actions">
                <button type="submit" class="btn btn-primary">Set New Password</button>
              </div>
            </form>
          </div>
        </div>
      `;

      // Add styles
      modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
      `;

      document.body.appendChild(modal);

      // Handle form submission
      const form = document.getElementById('password-change-form');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const errorDiv = document.getElementById('password-error');

        // Validation
        if (newPassword.length < 6) {
          this.showPasswordError(errorDiv, 'Password must be at least 6 characters long');
          return;
        }

        if (newPassword !== confirmPassword) {
          this.showPasswordError(errorDiv, 'Passwords do not match');
          return;
        }

        // Save new password
        if (this.setCustomPassword(user.email, newPassword)) {
          // Create session
          const session = {
            email: user.email,
            name: user.name,
            role: user.role,
            loginTime: new Date().toISOString()
          };

          localStorage.setItem(this.sessionKey, JSON.stringify(session));
          
          // Remove modal
          document.body.removeChild(modal);
          
          // Show success message and redirect
          this.showSuccessMessage('Password updated successfully!');
          setTimeout(() => {
            window.location.href = 'homepage.html';
          }, 1500);
          
          resolve();
        } else {
          this.showPasswordError(errorDiv, 'Failed to save password. Please try again.');
        }
      });
    });
  }

  showPasswordError(errorDiv, message) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    errorDiv.style.animation = 'shake 0.5s ease-in-out';
    
    setTimeout(() => {
      errorDiv.style.animation = '';
    }, 500);
  }

  showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.innerHTML = message;
    successDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #c4ff35, #a8e6cf);
      color: #2c3e50;
      padding: 15px 25px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      z-index: 10001;
      font-weight: 500;
      opacity: 0;
      transform: translateX(100px);
      transition: all 0.3s ease;
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
      successDiv.style.opacity = '1';
      successDiv.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
      successDiv.style.opacity = '0';
      successDiv.style.transform = 'translateX(100px)';
      setTimeout(() => {
        if (successDiv.parentNode) {
          successDiv.remove();
        }
      }, 300);
    }, 3000);
  }

  isAuthenticated() {
    const session = this.getSession();
    return session !== null;
  }

  getSession() {
    try {
      const sessionData = localStorage.getItem(this.sessionKey);
      return sessionData ? JSON.parse(sessionData) : null;
    } catch (error) {
      console.error('Session error:', error);
      return null;
    }
  }

  logout() {
    localStorage.removeItem(this.sessionKey);
    window.location.href = 'index.html';
  }

  showLoading() {
    const submitBtn = document.querySelector('.login-btn, [type="submit"]');
    const form = document.getElementById('login-form');
    
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
      submitBtn.classList.add('loading');
    }
    
    if (form) {
      form.classList.add('loading');
    }
    
    // Removed full-screen overlay - keeping only button and form loading states
  }

  hideLoading() {
    const submitBtn = document.querySelector('.login-btn, [type="submit"]');
    const form = document.getElementById('login-form');
    
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Sign In';
      submitBtn.classList.remove('loading');
    }
    
    if (form) {
      form.classList.remove('loading');
    }
    
        // Removed overlay removal since we're no longer using the overlay
  }

  createLoadingOverlay() {
  }

  showWelcomeMessage() {
    const session = this.getSession();
    if (session) {
      // Create a temporary welcome notification only on homepage
      const isHomepage = window.location.pathname.includes('homepage.html') || 
                        (window.location.pathname === '/' && window.location.search === '');
      
      if (isHomepage) {
        const welcome = document.createElement('div');
        welcome.innerHTML = `Welcome back, ${session.name}!`;
        welcome.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, #c4ff35, #a8e6cf);
          color: #2c3e50;
          padding: 12px 20px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          z-index: 10000;
          font-weight: 500;
          opacity: 0;
          transform: translateX(100px);
          transition: all 0.3s ease;
        `;
        
        document.body.appendChild(welcome);
        
        setTimeout(() => {
          welcome.style.opacity = '1';
          welcome.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
          welcome.style.opacity = '0';
          welcome.style.transform = 'translateX(100px)';
          setTimeout(() => {
            if (welcome.parentNode) {
              welcome.remove();
            }
          }, 300);
        }, 3000);
      }
    }
  }

  removeLoadingOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => {
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }, 300);
    }
  }

  protect() {
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
      return; // Don't protect login page
    }

    // Show page loading state
    this.showPageLoading();

    // Small delay to show loading state
    setTimeout(() => {
      if (!this.isAuthenticated()) {
        console.log('Not authenticated, redirecting to login');
        window.location.href = 'index.html';
      } else {
        console.log('User authenticated');
        this.hidePageLoading();
        this.showWelcomeMessage();
      }
    }, 500);
  }

  showPageLoading() {
    const body = document.body;
    body.style.opacity = '0.3';
    
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'page-loading';
    loadingDiv.innerHTML = `
      <div class="page-loading-content">
        <div class="spinner"></div>
        <p>Loading...</p>
      </div>
    `;
    
    loadingDiv.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(3px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9998;
      opacity: 0;
      transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(loadingDiv);
    
    setTimeout(() => {
      loadingDiv.style.opacity = '1';
    }, 10);
  }

  hidePageLoading() {
    const body = document.body;
    const loadingDiv = document.getElementById('page-loading');
    
    if (loadingDiv) {
      loadingDiv.style.opacity = '0';
      setTimeout(() => {
        if (loadingDiv.parentNode) {
          loadingDiv.remove();
        }
      }, 300);
    }
    
    body.style.opacity = '1';
    body.style.transition = 'opacity 0.5s ease';
  }

  showWelcomeMessage() {
    const session = this.getSession();
    if (session) {
      // Update welcome message on homepage if it exists
      const welcomeElements = document.querySelectorAll('.main-title, .welcome-section h1, .page-header h1, h1');
      welcomeElements.forEach(element => {
        if (element.textContent.includes('Welcome')) {
          const firstName = session.name.split(' ')[0]; // Get first name
          element.textContent = `Welcome, ${firstName}!`;
        }
      });

      // Create a temporary welcome notification only on homepage
      const isHomepage = window.location.pathname.includes('homepage.html') || 
                        (window.location.pathname === '/' && window.location.search === '');

      if (isHomepage) {
        const welcome = document.createElement('div');
        welcome.innerHTML = `Welcome back, ${session.name}!`;
        welcome.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, #c4ff35, #a8e6cf);
          color: #2c3e50;
          padding: 12px 20px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          z-index: 10000;
          font-weight: 500;
          opacity: 0;
          transform: translateX(100px);
          transition: all 0.3s ease;
        `;
        
        document.body.appendChild(welcome);
        
        setTimeout(() => {
          welcome.style.opacity = '1';
          welcome.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
          welcome.style.opacity = '0';
          welcome.style.transform = 'translateX(100px)';
          setTimeout(() => {
            if (welcome.parentNode) {
              welcome.remove();
            }
          }, 300);
        }, 3000);
      }
    }
  }
}

// Initialize simple auth
window.simpleAuth = new SimpleAuth();

// Global logout function for homepage
window.logout = function() {
  window.simpleAuth.logout();
};

// Password visibility toggle function
window.togglePasswordVisibility = function(inputId) {
  const input = document.getElementById(inputId);
  const icon = input.nextElementSibling.querySelector('i');
  
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
};

// Auto-protect pages
document.addEventListener('DOMContentLoaded', () => {
  window.simpleAuth.protect();
  
  // Add modal styles to head
  const modalStyles = document.createElement('style');
  modalStyles.textContent = `
    .modal-overlay {
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(5px);
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    
    .modal-content {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 16px;
      padding: 30px;
      max-width: 450px;
      width: 100%;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      animation: modalSlideIn 0.3s ease-out;
    }
    
    .modal-content h2 {
      color: #2c3e50;
      margin-bottom: 10px;
      font-size: 24px;
      text-align: center;
    }
    
    .modal-content p {
      color: #5a6c7d;
      margin-bottom: 25px;
      text-align: center;
      line-height: 1.5;
    }
    
    .form-group {
      margin-bottom: 20px;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 8px;
      color: #2c3e50;
      font-weight: 500;
      font-size: 14px;
    }
    
    .password-input-container {
      position: relative;
      display: flex;
      align-items: center;
    }
    
    .password-input-container input {
      flex: 1;
      padding: 12px 45px 12px 15px;
      border: 2px solid rgba(196, 255, 53, 0.3);
      border-radius: 8px;
      font-size: 16px;
      background: rgba(255, 255, 255, 0.9);
      transition: all 0.3s ease;
    }
    
    .password-input-container input:focus {
      outline: none;
      border-color: #c4ff35;
      background: white;
      box-shadow: 0 0 0 3px rgba(196, 255, 53, 0.1);
    }
    
    .password-toggle {
      position: absolute;
      right: 12px;
      background: none;
      border: none;
      color: #5a6c7d;
      cursor: pointer;
      padding: 8px;
      border-radius: 4px;
      transition: color 0.3s ease;
    }
    
    .password-toggle:hover {
      color: #2c3e50;
    }
    
    .form-actions {
      margin-top: 25px;
      text-align: center;
    }
    
    .btn {
      background: linear-gradient(135deg, #c4ff35 0%, #a8e6cf 100%);
      color: #2c3e50;
      border: none;
      padding: 12px 30px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      min-width: 150px;
    }
    
    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(196, 255, 53, 0.3);
    }
    
    .error-message {
      color: #e74c3c;
      background: rgba(231, 76, 60, 0.1);
      border: 1px solid rgba(231, 76, 60, 0.3);
      border-radius: 6px;
      padding: 10px;
      margin-top: 10px;
      font-size: 14px;
    }
    
    @keyframes modalSlideIn {
      from {
        opacity: 0;
        transform: translateY(-50px) scale(0.9);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
      20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    .error-message {
      animation: none !important;
    }
    
    .error-message.shake {
      animation: shake 0.5s ease-in-out !important;
    }
  `;
  document.head.appendChild(modalStyles);
});

// Override the form submit for login
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      
      // Clear any previous error messages
      const errorElements = document.querySelectorAll('.error-message');
      errorElements.forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
      });
      
      // Email domain validation
      if (!email.endsWith('@createfuture.com')) {
        const emailError = document.getElementById('email-error');
        if (emailError) {
          emailError.textContent = 'Please use a valid CreateFuture email address (@createfuture.com)';
          emailError.style.display = 'block';
          emailError.style.animation = 'shake 0.5s ease-in-out';
        }
        return;
      }
      
      try {
        await window.simpleAuth.login(email, password);
      } catch (error) {
        console.error('Login failed:', error);
        
        // Show error message in the login-error div
        const loginError = document.getElementById('login-error');
        if (loginError) {
          loginError.textContent = error.message;
          loginError.style.display = 'block';
          loginError.style.animation = 'shake 0.5s ease-in-out';
          
          // Remove error after 5 seconds
          setTimeout(() => {
            loginError.style.opacity = '0';
            setTimeout(() => {
              loginError.textContent = '';
              loginError.style.display = 'none';
              loginError.style.opacity = '1';
            }, 300);
          }, 5000);
        }
      }
    });
  }
});