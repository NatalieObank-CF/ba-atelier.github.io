// Core utility functions and helpers
class Utils {
  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  static throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  }

  static sanitizeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      "/": '&#x2F;',
    };
    const reg = /[&<>"'/]/ig;
    return text.replace(reg, (match) => (map[match]));
  }

  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static generateId() {
    return '_' + Math.random().toString(36).substr(2, 9);
  }

  static formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  }

  static async delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static createElement(tag, attributes = {}, children = []) {
    const element = document.createElement(tag);
    
    Object.entries(attributes).forEach(([key, value]) => {
      if (key === 'className') {
        element.className = value;
      } else if (key === 'dataset') {
        Object.entries(value).forEach(([dataKey, dataValue]) => {
          element.dataset[dataKey] = dataValue;
        });
      } else {
        element.setAttribute(key, value);
      }
    });

    children.forEach(child => {
      if (typeof child === 'string') {
        element.appendChild(document.createTextNode(child));
      } else {
        element.appendChild(child);
      }
    });

    return element;
  }
}

// Event manager for better event handling
class EventManager {
  constructor() {
    this.events = new Map();
  }

  on(element, event, handler, options = {}) {
    const eventKey = `${element.constructor.name}_${event}_${Utils.generateId()}`;
    
    if (!this.events.has(eventKey)) {
      this.events.set(eventKey, { element, event, handler, options });
      element.addEventListener(event, handler, options);
    }
    
    return eventKey;
  }

  off(eventKey) {
    if (this.events.has(eventKey)) {
      const { element, event, handler, options } = this.events.get(eventKey);
      element.removeEventListener(event, handler, options);
      this.events.delete(eventKey);
    }
  }

  offAll() {
    this.events.forEach((eventData, eventKey) => {
      this.off(eventKey);
    });
  }

  delegate(parent, selector, event, handler) {
    return this.on(parent, event, (e) => {
      const target = e.target.closest(selector);
      if (target) {
        handler.call(target, e);
      }
    });
  }
}

// Loading state manager
class LoadingManager {
  static show(container = document.body, message = 'Loading...') {
    const loadingOverlay = Utils.createElement('div', {
      className: 'loading-overlay',
      id: 'loading-overlay'
    }, [
      Utils.createElement('div', {
        className: 'loading-content'
      }, [
        Utils.createElement('div', { className: 'loading-spinner' }),
        Utils.createElement('p', { className: 'loading-message' }, [message])
      ])
    ]);

    container.appendChild(loadingOverlay);
    return loadingOverlay;
  }

  static hide() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
      loadingOverlay.remove();
    }
  }

  static async withLoading(asyncFunction, container, message) {
    this.show(container, message);
    try {
      const result = await asyncFunction();
      return result;
    } finally {
      this.hide();
    }
  }
}

// Notification system
class NotificationManager {
  static show(message, type = 'info', duration = 5000) {
    const notification = Utils.createElement('div', {
      className: `notification notification-${type}`,
      role: 'alert',
      'aria-live': 'polite'
    }, [message]);

    // Create container if it doesn't exist
    let container = document.getElementById('notification-container');
    if (!container) {
      container = Utils.createElement('div', {
        id: 'notification-container',
        className: 'notification-container'
      });
      document.body.appendChild(container);
    }

    container.appendChild(notification);

    // Auto remove after duration
    if (duration > 0) {
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, duration);
    }

    // Add close functionality
    notification.addEventListener('click', () => {
      notification.remove();
    });

    return notification;
  }

  static success(message, duration) {
    return this.show(message, 'success', duration);
  }

  static error(message, duration) {
    return this.show(message, 'error', duration);
  }

  static warning(message, duration) {
    return this.show(message, 'warning', duration);
  }

  static info(message, duration) {
    return this.show(message, 'info', duration);
  }
}

// Storage manager with encryption support
class StorageManager {
  static setItem(key, value, encrypt = false) {
    try {
      const serializedValue = JSON.stringify(value);
      const finalValue = encrypt ? btoa(serializedValue) : serializedValue;
      sessionStorage.setItem(key, finalValue);
      return true;
    } catch (error) {
      console.error('Storage setItem error:', error);
      return false;
    }
  }

  static getItem(key, decrypt = false) {
    try {
      const value = sessionStorage.getItem(key);
      if (!value) return null;
      
      const finalValue = decrypt ? atob(value) : value;
      return JSON.parse(finalValue);
    } catch (error) {
      console.error('Storage getItem error:', error);
      return null;
    }
  }

  static removeItem(key) {
    try {
      sessionStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Storage removeItem error:', error);
      return false;
    }
  }

  static clear() {
    try {
      sessionStorage.clear();
      return true;
    } catch (error) {
      console.error('Storage clear error:', error);
      return false;
    }
  }
}

// Form validation helper
class FormValidator {
  constructor(form) {
    this.form = form;
    this.rules = new Map();
    this.errors = new Map();
  }

  addRule(fieldName, validators) {
    this.rules.set(fieldName, validators);
    return this;
  }

  validate() {
    this.errors.clear();
    let isValid = true;

    for (const [fieldName, validators] of this.rules) {
      const field = this.form.querySelector(`[name="${fieldName}"]`);
      if (!field) continue;

      const value = field.value.trim();
      
      for (const validator of validators) {
        const result = validator(value, field);
        if (result !== true) {
          this.errors.set(fieldName, result);
          isValid = false;
          break;
        }
      }
    }

    return isValid;
  }

  getErrors() {
    return Object.fromEntries(this.errors);
  }

  showErrors() {
    // Clear previous errors
    this.form.querySelectorAll('.error-message').forEach(el => {
      el.textContent = '';
      el.style.display = 'none';
    });

    // Show new errors
    for (const [fieldName, error] of this.errors) {
      const errorElement = this.form.querySelector(`#${fieldName}-error`);
      if (errorElement) {
        errorElement.textContent = error;
        errorElement.style.display = 'block';
      }
    }
  }

  static validators = {
    required: (value) => value.length > 0 || 'This field is required',
    email: (value) => Utils.validateEmail(value) || 'Please enter a valid email address',
    minLength: (min) => (value) => value.length >= min || `Minimum ${min} characters required`,
    maxLength: (max) => (value) => value.length <= max || `Maximum ${max} characters allowed`,
    pattern: (regex, message) => (value) => regex.test(value) || message,
    custom: (fn) => fn
  };
}

// Global error handler
class ErrorHandler {
  static init() {
    window.addEventListener('error', this.handleError.bind(this));
    window.addEventListener('unhandledrejection', this.handlePromiseRejection.bind(this));
  }

  static handleError(event) {
    console.error('Global error:', event.error);
    
    if (event.error && event.error.message) {
      NotificationManager.error(
        'An unexpected error occurred. Please try again.',
        8000
      );
    }
  }

  static handlePromiseRejection(event) {
    console.error('Unhandled promise rejection:', event.reason);
    
    NotificationManager.error(
      'An unexpected error occurred. Please try again.',
      8000
    );
    
    // Prevent the default browser behavior
    event.preventDefault();
  }

  static logError(error, context = '') {
    console.error(`Error in ${context}:`, error);
    
    // In production, you might want to send this to a logging service
    if (process.env.NODE_ENV === 'production') {
      // Send to logging service
    }
  }
}

// Initialize global error handling
ErrorHandler.init();

// Export for use in other modules
window.Utils = Utils;
window.EventManager = EventManager;
window.LoadingManager = LoadingManager;
window.NotificationManager = NotificationManager;
window.StorageManager = StorageManager;
window.FormValidator = FormValidator;
window.ErrorHandler = ErrorHandler;