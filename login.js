// Admin credentials for demonstration
const ADMIN_CREDENTIALS = {
    email: 'admin@createfuture.com',
    password: 'admin123'
};

// Valid users (you can expand this list)
const VALID_USERS = [
    { email: 'natalie@createfuture.com', password: 'natalie123' },
    { email: 'admin@createfuture.com', password: 'admin123' },
    { email: 'test@createfuture.com', password: 'test123' }
];

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const loginError = document.getElementById('login-error');
    const loginSuccess = document.getElementById('login-success');
    const loginBtn = document.getElementById('login-btn');
    const passwordToggle = document.getElementById('password-toggle');

    // Password visibility toggle
    passwordToggle.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const icon = passwordToggle.querySelector('i');
        icon.className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
        
        passwordToggle.setAttribute('aria-label', 
            type === 'password' ? 'Show password' : 'Hide password'
        );
    });

    // Enhanced input validation with debouncing
    let emailValidationTimeout;
    emailInput.addEventListener('input', () => {
        clearError(emailError);
        clearError(loginError);
        hideSuccess();
        
        clearTimeout(emailValidationTimeout);
        emailValidationTimeout = setTimeout(() => {
            validateEmailRealTime();
        }, 300);
    });

    passwordInput.addEventListener('input', () => {
        clearError(passwordError);
        clearError(loginError);
        hideSuccess();
        validatePasswordStrength();
    });

    // Improved focus management
    [emailInput, passwordInput].forEach(input => {
        input.addEventListener('focus', (e) => {
            e.target.closest('.form-group').classList.add('focused');
        });
        
        input.addEventListener('blur', (e) => {
            e.target.closest('.form-group').classList.remove('focused');
            // Validate on blur for better UX
            if (e.target.value.trim()) {
                if (e.target === emailInput) {
                    validateEmail(e.target.value.trim());
                } else if (e.target === passwordInput) {
                    validatePassword(e.target.value.trim());
                }
            }
        });
    });

    // Keyboard navigation improvements
    loginForm.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !loginBtn.disabled) {
            e.preventDefault();
            loginForm.dispatchEvent(new Event('submit'));
        }
    });

    function validateEmailRealTime() {
        const email = emailInput.value.trim();
        if (email && email.length > 0) {
            validateEmail(email);
        }
    }

    function validateEmail(email) {
        if (!isValidEmail(email)) {
            showError(emailError, 'Please enter a valid email address.');
            return false;
        } else if (!email.endsWith('@createfuture.com')) {
            showError(emailError, 'Please use your @createfuture.com email address.');
            return false;
        } else {
            clearError(emailError);
            return true;
        }
    }

    function validatePassword(password) {
        if (password.length < 6) {
            showError(passwordError, 'Password must be at least 6 characters long.');
            return false;
        } else {
            clearError(passwordError);
            return true;
        }
    }

    function validatePasswordStrength() {
        const password = passwordInput.value.trim();
        if (password && password.length > 0 && password.length < 6) {
            showError(passwordError, 'Password must be at least 6 characters long.');
        } else {
            clearError(passwordError);
        }
    }

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        
        // Clear previous errors and success
        clearAllErrors();
        hideSuccess();
        
        // Validate form
        if (!validateForm(email, password)) {
            return;
        }
        
        // Show loading state
        setLoadingState(true);
        
        // Simulate API call delay for better UX
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Attempt login
        if (authenticateUser(email, password)) {
            // Show success message
            showSuccess('Login successful! Redirecting...');
            
            // Store login state
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('userEmail', email);
            
            // Redirect after a short delay
            setTimeout(() => {
                window.location.href = 'homepage.html';
            }, 1500);
        } else {
            setLoadingState(false);
            showError(loginError, 'Invalid email or password. Please check your credentials and try again.');
        }
    });

    function setLoadingState(isLoading) {
        if (isLoading) {
            loginBtn.classList.add('loading');
            loginBtn.disabled = true;
            loginBtn.setAttribute('aria-busy', 'true');
        } else {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
            loginBtn.setAttribute('aria-busy', 'false');
        }
    }

    function validateForm(email, password) {
        let isValid = true;
        
        // Email validation
        if (!email) {
            showError(emailError, 'Email address is required.');
            emailInput.focus();
            isValid = false;
        } else if (!validateEmail(email)) {
            emailInput.focus();
            isValid = false;
        }
        
        // Password validation
        if (!password) {
            showError(passwordError, 'Password is required.');
            if (isValid) passwordInput.focus(); // Only focus if email is valid
            isValid = false;
        } else if (!validatePassword(password)) {
            if (isValid) passwordInput.focus();
            isValid = false;
        }
        
        return isValid;
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function authenticateUser(email, password) {
        return VALID_USERS.some(user => 
            user.email === email && user.password === password
        );
    }

    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function showSuccess(message) {
        loginSuccess.textContent = message;
        loginSuccess.style.display = 'block';
    }

    function hideSuccess() {
        loginSuccess.style.display = 'none';
    }

    function clearError(errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }

    function clearAllErrors() {
        clearError(emailError);
        clearError(passwordError);
        clearError(loginError);
    }
});