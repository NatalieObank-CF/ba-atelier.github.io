// Skills Centre JavaScript Functionality

// Initialize Skills Centre dashboard
document.addEventListener('DOMContentLoaded', () => {
    initializeSkillsCentre();
});

function initializeSkillsCentre() {
    // Load user's last visit date
    loadLastVisitDate();
    
    // Load user's personal stats
    loadPersonalStats();
    
    // Update dynamic stats
    updateDynamicStats();
    
    // Load recent activity
    loadRecentActivity();
    
    // Set up card interactions
    setupCardInteractions();
}

// Load and display last visit date
function loadLastVisitDate() {
    const lastVisit = localStorage.getItem('skillsCentreLastVisit');
    const lastVisitElement = document.getElementById('last-visit-date');
    
    if (lastVisit) {
        const visitDate = new Date(lastVisit);
        const now = new Date();
        const diffTime = Math.abs(now - visitDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            lastVisitElement.textContent = 'Yesterday';
        } else if (diffDays < 7) {
            lastVisitElement.textContent = `${diffDays} days ago`;
        } else {
            lastVisitElement.textContent = visitDate.toLocaleDateString();
        }
    } else {
        lastVisitElement.textContent = 'First time here!';
    }
    
    // Update last visit to current time
    localStorage.setItem('skillsCentreLastVisit', new Date().toISOString());
}

// Load user's personal skills statistics
function loadPersonalStats() {
    // Get user's skills from localStorage or use defaults
    const userSkills = JSON.parse(localStorage.getItem('userSkills')) || {};
    const userProfile = JSON.parse(localStorage.getItem('userProfile')) || {};
    
    // Count user's skills
    const totalSkills = Object.keys(userSkills).length;
    const expertSkills = Object.values(userSkills).filter(skill => 
        skill.level === 'Expert'
    ).length;
    
    // Update display
    document.getElementById('my-skills-count').textContent = totalSkills || 12;
    document.getElementById('my-expert-skills').textContent = expertSkills || 4;
    
    // Load last review date
    const lastReview = localStorage.getItem('skillsLastReview');
    const lastReviewElement = document.getElementById('last-review-date');
    
    if (lastReview) {
        const reviewDate = new Date(lastReview);
        const now = new Date();
        const diffTime = Math.abs(now - reviewDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            lastReviewElement.textContent = 'Yesterday';
        } else if (diffDays < 7) {
            lastReviewElement.textContent = `${diffDays} days ago`;
        } else if (diffDays < 30) {
            const diffWeeks = Math.ceil(diffDays / 7);
            lastReviewElement.textContent = `${diffWeeks} week${diffWeeks > 1 ? 's' : ''} ago`;
        } else {
            lastReviewElement.textContent = reviewDate.toLocaleDateString();
        }
    } else {
        lastReviewElement.textContent = 'Never reviewed';
    }
}

// Update dynamic statistics
function updateDynamicStats() {
    // These would typically come from a database or API
    // For now, using realistic static data
    
    const stats = {
        totalAnalysts: 18,
        totalSkills: 127,
        searchableSkills: 127,
        expertAnalysts: 43,
        availableReports: 8,
        dataPoints: '2.4k'
    };
    
    // Update elements if they exist
    const elements = {
        'total-analysts': stats.totalAnalysts,
        'total-skills': stats.totalSkills,
        'searchable-skills': stats.searchableSkills,
        'expert-analysts': stats.expertAnalysts,
        'available-reports': stats.availableReports,
        'data-points': stats.dataPoints
    };
    
    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    });
}

// Load and display recent activity
function loadRecentActivity() {
    // Activity data would typically come from a real-time feed
    // The HTML already contains sample activities
    
    // Add animation to activity items
    const activityItems = document.querySelectorAll('.activity-item');
    activityItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('animate-in');
    });
}

// Set up card interactions and hover effects
function setupCardInteractions() {
    const actionCards = document.querySelectorAll('.action-card');
    
    actionCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.classList.add('hovered');
        });
        
        card.addEventListener('mouseleave', () => {
            card.classList.remove('hovered');
        });
    });
    
    // Add ripple effect on click
    actionCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = card.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
            
            card.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Navigation functions for the dashboard cards
function navigateToMySkills() {
    // Update last review time
    localStorage.setItem('skillsLastReview', new Date().toISOString());
    
    // Navigate to the Review My Skills page
    window.location.href = 'review-my-skills.html';
}

function navigateToSearchSkills() {
    showComingSoonModal('Search Skills', 
        'This section will allow you to:\n\n' +
        '• Search for specific skills across the team\n' +
        '• Filter analysts by expertise level\n' +
        '• Find experts in particular areas\n' +
        '• View detailed skill profiles\n' +
        '• Contact colleagues with specific expertise\n' +
        '• See skill distribution across the organization'
    );
}

function navigateToAnalyticsDashboard() {
    showComingSoonModal('Analysts Dashboard', 
        'This section will provide:\n\n' +
        '• Skills gap analysis reports\n' +
        '• Team capability heat maps\n' +
        '• Learning and development insights\n' +
        '• Skill progression tracking\n' +
        '• Export capabilities for management reporting\n' +
        '• Custom report generation tools\n' +
        '• Trend analysis and forecasting'
    );
}

// Coming Soon modal functionality
function showComingSoonModal(title, description) {
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content coming-soon-modal';
    
    modalContent.innerHTML = `
        <div class="modal-header">
            <h3 class="modal-title">${title}</h3>
            <button class="modal-close" onclick="closeComingSoonModal()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="modal-body">
            <div class="coming-soon-content">
                <div class="coming-soon-icon">
                    <i class="fas fa-rocket"></i>
                </div>
                <h4>Coming Soon</h4>
                <p class="feature-description">${description.replace(/\n/g, '<br>')}</p>
                <div class="development-status">
                    <div class="status-bar">
                        <div class="status-progress" style="width: 25%"></div>
                    </div>
                    <span class="status-text">In Development - 25% Complete</span>
                </div>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn-secondary" onclick="closeComingSoonModal()">Close</button>
            <button class="btn-primary" onclick="subscribeToUpdates()">
                <i class="fas fa-bell"></i>
                Notify Me
            </button>
        </div>
    `;
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    // Show modal with animation
    setTimeout(() => {
        modalOverlay.classList.add('active');
    }, 10);
    
    // Close on background click
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeComingSoonModal();
        }
    });
}

function closeComingSoonModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

function subscribeToUpdates() {
    // Add to localStorage to track interest
    const interests = JSON.parse(localStorage.getItem('featureInterests') || '[]');
    const feature = document.querySelector('.modal-title').textContent;
    
    if (!interests.includes(feature)) {
        interests.push(feature);
        localStorage.setItem('featureInterests', JSON.stringify(interests));
    }
    
    // Show confirmation
    showNotification('Thanks! We\'ll notify you when this feature is ready.', 'success');
    closeComingSoonModal();
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Utility function to format dates
function formatRelativeDate(date) {
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
    return date.toLocaleDateString();
}

// Sample data for development
const sampleSkillsData = {
    categories: {
        'requirements': ['Requirements Gathering', 'User Story Writing', 'Acceptance Criteria'],
        'stakeholder': ['Stakeholder Management', 'Workshop Facilitation', 'Presentation Skills'],
        'technical': ['SQL', 'Data Modeling', 'Process Modeling', 'API Documentation'],
        'delivery': ['Agile Methodologies', 'Project Planning', 'Risk Management'],
        'communication': ['Written Communication', 'Documentation', 'Cross-functional Collaboration']
    },
    
    analysts: [
        {
            name: 'Natalie Obank',
            role: 'Senior Business Analyst',
            skills: {
                'Requirements Gathering': 'Expert',
                'Stakeholder Management': 'Expert',
                'SQL': 'Proficient',
                'Agile Methodologies': 'Expert'
            }
        }
        // Add more analysts as needed
    ]
};

// Export functions for use in other scripts if needed
window.SkillsCentre = {
    navigateToMySkills,
    navigateToSearchSkills,
    navigateToAnalyticsDashboard,
    showNotification
};