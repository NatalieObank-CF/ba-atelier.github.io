// Review My Skills JavaScript Functionality

// Skills data structure and management
let userSkills = {};
let searchQuery = '';

// Skill categories configuration
const skillCategories = {
    'technical': {
        name: 'Technical Skills',
        icon: 'fas fa-code',
        description: 'Programming, tools, and technical capabilities'
    },
    'business-analysis': {
        name: 'Business Analysis',
        icon: 'fas fa-chart-bar',
        description: 'Core BA methodologies and practices'
    },
    'communication': {
        name: 'Communication & Stakeholder Management',
        icon: 'fas fa-comments',
        description: 'Interpersonal and presentation skills'
    },
    'project-management': {
        name: 'Project & Process Management',
        icon: 'fas fa-tasks',
        description: 'Planning, delivery, and process optimization'
    },
    'domain': {
        name: 'Domain Knowledge',
        icon: 'fas fa-building',
        description: 'Industry and sector expertise'
    }
};

// Proficiency levels configuration
const proficiencyLevels = {
    'not-assessed': {
        name: 'Not Assessed',
        icon: 'fas fa-question',
        color: '#9E9E9E',
        description: 'Not yet evaluated'
    },
    'learning': {
        name: 'Learning',
        icon: 'fas fa-seedling',
        color: '#4ECDC4',
        description: 'Currently learning or developing skills'
    },
    'proficient': {
        name: 'Proficient',
        icon: 'fas fa-check-circle',
        color: '#96CEB4',
        description: 'Solid competence'
    },
    'expert': {
        name: 'Expert',
        icon: 'fas fa-star',
        color: '#C4FF35',
        description: 'Advanced expertise'
    }
};

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    initializeSkillsPage();
});

function initializeSkillsPage() {
    console.log('Initializing skills page...');
    loadUserSkills();
    console.log('User skills loaded:', userSkills);
    updateSkillsSummary();
    renderAllSkills();
    setupEventListeners();
    setupProficiencySelectors();
    console.log('Skills page initialization complete');
    
    // Add debug click listener
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('skill-dropdown')) {
            console.log('Dropdown clicked:', e.target);
            console.log('Dropdown data:', e.target.dataset);
        }
    });
}

// Load user skills from localStorage
function loadUserSkills() {
    const savedSkills = localStorage.getItem('userSkills');
    if (savedSkills) {
        userSkills = JSON.parse(savedSkills);
    } else {
        // Initialize with some sample skills for demonstration
        userSkills = {
            '1': {
                id: '1',
                name: 'Requirements Gathering',
                category: 'business-analysis',
                level: 'expert',
                interest: 'high',
                notes: 'Extensive experience across multiple projects',
                dateAdded: new Date().toISOString(),
                lastUpdated: new Date().toISOString()
            },
            '2': {
                id: '2',
                name: 'SQL',
                category: 'technical',
                level: 'proficient',
                interest: 'medium',
                notes: 'Comfortable with complex queries and optimization',
                dateAdded: new Date().toISOString(),
                lastUpdated: new Date().toISOString()
            },
            '3': {
                id: '3',
                name: 'Stakeholder Management',
                category: 'communication',
                level: 'expert',
                interest: 'high',
                notes: 'Strong track record of managing diverse stakeholder groups',
                dateAdded: new Date().toISOString(),
                lastUpdated: new Date().toISOString()
            },
            '4': {
                id: '4',
                name: 'Machine Learning',
                category: 'technical',
                level: 'learning',
                interest: 'high',
                notes: 'Looking to develop skills in this area',
                dateAdded: new Date().toISOString(),
                lastUpdated: new Date().toISOString()
            },
            '5': {
                id: '5',
                name: 'Data Visualization',
                category: 'technical',
                level: 'not-assessed',
                interest: 'not-assessed',
                notes: '',
                dateAdded: new Date().toISOString(),
                lastUpdated: new Date().toISOString()
            },
            '6': {
                id: '6',
                name: 'Change Management',
                category: 'project-management',
                level: 'not-assessed',
                interest: 'not-assessed',
                notes: '',
                dateAdded: new Date().toISOString(),
                lastUpdated: new Date().toISOString()
            }
        };
        saveUserSkills();
    }
}

// Save user skills to localStorage
function saveUserSkills() {
    localStorage.setItem('userSkills', JSON.stringify(userSkills));
    // Update last review date
    localStorage.setItem('skillsLastReview', new Date().toISOString());
}

// Update skills summary statistics
function updateSkillsSummary() {
    const skills = Object.values(userSkills);
    const totalSkills = skills.length;
    const expertSkills = skills.filter(skill => skill.level === 'expert').length;
    const learningSkills = skills.filter(skill => skill.level === 'learning').length;
    const interestedSkills = skills.filter(skill => 
        skill.interest === 'high' || skill.interest === 'medium'
    ).length;

    document.getElementById('total-skills-count').textContent = totalSkills;
    document.getElementById('expert-skills-count').textContent = expertSkills;
    document.getElementById('developing-skills-count').textContent = learningSkills;
    document.getElementById('interested-skills-count').textContent = interestedSkills;

    // Update category counts
    Object.keys(skillCategories).forEach(category => {
        const categorySkills = skills.filter(skill => skill.category === category).length;
        const countElement = document.getElementById(`${category}-count`);
        if (countElement) {
            countElement.textContent = categorySkills;
        }
    });
}

// Render all skills by category
function renderAllSkills() {
    Object.keys(skillCategories).forEach(category => {
        renderSkillsForCategory(category);
    });
}

// Render skills for a specific category (now redirects to table)
function renderSkillsForCategory(category) {
    // This function now just renders the table since we're using a unified table view
    renderSkillsTable();
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('skills-search');
    const clearSearchBtn = document.getElementById('clear-search-btn');

    searchInput.addEventListener('input', handleSearch);
    clearSearchBtn.addEventListener('click', clearSearch);

    // Form submissions
    document.getElementById('add-skill-form').addEventListener('submit', handleAddSkill);
    document.getElementById('edit-skill-form').addEventListener('submit', handleEditSkill);

    // Close modals on background click
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeAllModals();
            }
        });
    });
}

// Setup proficiency level selectors
function setupProficiencySelectors() {
    document.querySelectorAll('.proficiency-selector').forEach(selector => {
        const buttons = selector.querySelectorAll('.proficiency-btn');
        const hiddenInput = selector.parentElement.querySelector('input[type="hidden"]');

        buttons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons in this selector
                buttons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');
                // Update hidden input value
                if (hiddenInput) {
                    hiddenInput.value = button.dataset.level;
                }
            });
        });
    });
}

// Search functionality
function handleSearch(e) {
    searchQuery = e.target.value;
    renderAllSkills();
    
    const clearBtn = document.getElementById('clear-search-btn');
    clearBtn.style.display = searchQuery ? 'block' : 'none';
}

function clearSearch() {
    document.getElementById('skills-search').value = '';
    searchQuery = '';
    renderAllSkills();
    document.getElementById('clear-search-btn').style.display = 'none';
}

// Filter functionality
// Modal management
function openAddSkillModal(preselectedCategory = '') {
    const modal = document.getElementById('add-skill-modal');
    modal.style.display = 'flex';
    
    // Reset form
    document.getElementById('add-skill-form').reset();
    document.querySelectorAll('#add-skill-modal .proficiency-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Preselect category if provided
    if (preselectedCategory) {
        document.getElementById('skill-category').value = preselectedCategory;
    }
    
    // Focus on name input
    setTimeout(() => {
        document.getElementById('skill-name').focus();
    }, 100);
}

function closeAddSkillModal() {
    document.getElementById('add-skill-modal').style.display = 'none';
}

function editSkill(skillId) {
    const skill = userSkills[skillId];
    if (!skill) return;

    const modal = document.getElementById('edit-skill-modal');
    
    // Populate form with current values
    document.getElementById('edit-skill-id').value = skill.id;
    document.getElementById('edit-skill-name').value = skill.name;
    document.getElementById('edit-skill-category').value = skill.category;
    document.getElementById('edit-skill-notes').value = skill.notes || '';
    document.getElementById('edit-selected-level').value = skill.level;
    
    // Set active proficiency level
    document.querySelectorAll('#edit-proficiency-selector .proficiency-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.level === skill.level) {
            btn.classList.add('active');
        }
    });
    
    modal.style.display = 'flex';
}

function closeEditSkillModal() {
    document.getElementById('edit-skill-modal').style.display = 'none';
}

function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.style.display = 'none';
    });
}

// CRUD operations
function handleAddSkill(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const skillData = {
        id: Date.now().toString(),
        name: formData.get('skillName').trim(),
        category: formData.get('skillCategory'),
        level: formData.get('skillLevel'),
        interest: 'medium', // Default interest level
        notes: formData.get('skillNotes').trim(),
        dateAdded: new Date().toISOString(),
        lastUpdated: new Date().toISOString()
    };
    
    // Validation
    if (!skillData.name || !skillData.category || !skillData.level) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Check for duplicate skill names
    const existingSkill = Object.values(userSkills).find(skill => 
        skill.name.toLowerCase() === skillData.name.toLowerCase()
    );
    
    if (existingSkill) {
        showNotification('A skill with this name already exists', 'error');
        return;
    }
    
    // Add skill
    userSkills[skillData.id] = skillData;
    saveUserSkills();
    updateSkillsSummary();
    renderAllSkills();
    closeAddSkillModal();
    
    showNotification(`${skillData.name} added successfully!`, 'success');
}

function handleEditSkill(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const skillId = formData.get('skillId');
    const skill = userSkills[skillId];
    
    if (!skill) return;
    
    const updatedSkill = {
        ...skill,
        name: formData.get('skillName').trim(),
        category: formData.get('skillCategory'),
        level: formData.get('skillLevel'),
        notes: formData.get('skillNotes').trim(),
        lastUpdated: new Date().toISOString()
    };
    
    // Validation
    if (!updatedSkill.name || !updatedSkill.category || !updatedSkill.level) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Check for duplicate skill names (excluding current skill)
    const existingSkill = Object.values(userSkills).find(s => 
        s.id !== skillId && s.name.toLowerCase() === updatedSkill.name.toLowerCase()
    );
    
    if (existingSkill) {
        showNotification('A skill with this name already exists', 'error');
        return;
    }
    
    userSkills[skillId] = updatedSkill;
    saveUserSkills();
    updateSkillsSummary();
    renderAllSkills();
    closeEditSkillModal();
    
    showNotification(`${updatedSkill.name} updated successfully!`, 'success');
}

function confirmDeleteSkill(skillId) {
    const skill = userSkills[skillId];
    if (!skill) return;
    
    if (confirm(`Are you sure you want to delete "${skill.name}"? This action cannot be undone.`)) {
        deleteSkillById(skillId);
    }
}

function deleteSkill() {
    const skillId = document.getElementById('edit-skill-id').value;
    const skill = userSkills[skillId];
    
    if (!skill) return;
    
    if (confirm(`Are you sure you want to delete "${skill.name}"? This action cannot be undone.`)) {
        deleteSkillById(skillId);
        closeEditSkillModal();
    }
}

function deleteSkillById(skillId) {
    const skill = userSkills[skillId];
    delete userSkills[skillId];
    saveUserSkills();
    updateSkillsSummary();
    renderAllSkills();
    
    showNotification(`${skill.name} deleted successfully`, 'success');
}

// Export skills data for integration with other pages
function getSkillsData() {
    return {
        skills: userSkills,
        summary: {
            total: Object.keys(userSkills).length,
            expert: Object.values(userSkills).filter(s => s.level === 'expert').length,
            learning: Object.values(userSkills).filter(s => s.level === 'learning').length,
            interested: Object.values(userSkills).filter(s => 
                s.interest === 'high' || s.interest === 'medium'
            ).length
        }
    };
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.filter-dropdown')) {
        document.getElementById('filter-dropdown').classList.remove('active');
    }
});

// Track changes for save functionality (simplified for auto-save)
let originalSkillsData = {};

// Initialize table rendering (replace the old category-based rendering)
function renderAllSkills() {
    renderSkillsTable();
}

// Render skills in table format
function renderSkillsTable() {
    const tableBody = document.getElementById('skills-table-body');
    const noSkillsMessage = document.getElementById('no-skills-message');
    
    console.log('Rendering skills table...');
    console.log('Table body element:', tableBody);
    console.log('User skills:', userSkills);
    
    if (!tableBody) {
        console.error('Table body element not found!');
        return;
    }
    
    const filteredSkills = Object.values(userSkills).filter(skill => {
        const matchesSearch = searchQuery === '' || 
            skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (skill.notes && skill.notes.toLowerCase().includes(searchQuery.toLowerCase())) ||
            skillCategories[skill.category]?.name.toLowerCase().includes(searchQuery.toLowerCase());
        
        return matchesSearch;
    });
    
    console.log('Filtered skills:', filteredSkills);
    
    if (filteredSkills.length === 0) {
        tableBody.innerHTML = '';
        noSkillsMessage.style.display = 'block';
        console.log('No skills to display');
        return;
    }
    
    noSkillsMessage.style.display = 'none';
    
    // Store original data for comparison
    originalSkillsData = JSON.parse(JSON.stringify(userSkills));
    
    const tableHTML = filteredSkills.map(skill => createSkillTableRow(skill)).join('');
    console.log('Generated table HTML:', tableHTML);
    tableBody.innerHTML = tableHTML;
    
    // Add event listeners for dropdowns and inputs
    setupTableEventListeners();
    console.log('Table rendered and event listeners set up');
}

// Create a table row for a skill
function createSkillTableRow(skill) {
    const category = skillCategories[skill.category];
    const interestLevels = ['not-assessed', 'low', 'medium', 'high'];
    
    return `
        <tr data-skill-id="${skill.id}">
            <td>
                <div class="skill-name">${skill.name}</div>
            </td>
            <td>
                <div class="category-badge ${skill.category}">
                    <i class="${category.icon}"></i>
                    ${category.name}
                </div>
            </td>
            <td>
                <select class="skill-dropdown rating-dropdown" data-field="level" data-skill-id="${skill.id}">
                    ${Object.keys(proficiencyLevels).map(level => 
                        `<option value="${level}" ${skill.level === level ? 'selected' : ''}>
                            ${proficiencyLevels[level].name}
                        </option>`
                    ).join('')}
                </select>
            </td>
            <td>
                <select class="skill-dropdown interest-dropdown" data-field="interest" data-skill-id="${skill.id}">
                    ${interestLevels.map(level => 
                        `<option value="${level}" ${(skill.interest || 'not-assessed') === level ? 'selected' : ''}>
                            ${level === 'not-assessed' ? 'Not Assessed' : level.charAt(0).toUpperCase() + level.slice(1)}
                        </option>`
                    ).join('')}
                </select>
            </td>
        </tr>
    `;
}

// Setup event listeners for table inputs
function setupTableEventListeners() {
    console.log('Setting up table event listeners...');
    
    // Rating dropdowns
    const ratingDropdowns = document.querySelectorAll('.rating-dropdown');
    console.log('Found rating dropdowns:', ratingDropdowns.length);
    ratingDropdowns.forEach(dropdown => {
        dropdown.addEventListener('change', handleSkillFieldChange);
    });
    
    // Interest dropdowns
    const interestDropdowns = document.querySelectorAll('.interest-dropdown');
    console.log('Found interest dropdowns:', interestDropdowns.length);
    interestDropdowns.forEach(dropdown => {
        dropdown.addEventListener('change', handleSkillFieldChange);
    });
    
    console.log('Event listeners setup complete');
}

// Handle field changes in the table
function handleSkillFieldChange(e) {
    const skillId = e.target.dataset.skillId;
    const field = e.target.dataset.field;
    const newValue = e.target.value;
    
    if (userSkills[skillId] && userSkills[skillId][field] !== newValue) {
        // Store the old value for comparison
        const oldValue = userSkills[skillId][field];
        
        // Update the skill
        userSkills[skillId][field] = newValue;
        userSkills[skillId].lastUpdated = new Date().toISOString();
        
        // Mark row as changed temporarily for visual feedback
        const row = e.target.closest('tr');
        row.classList.add('changed');
        
        // Auto-save immediately
        saveUserSkills();
        
        // Update summary statistics
        updateSkillsSummary();
        
        // Show feedback message
        showNotification('Skill update has been saved', 'success');
        
        // Remove the changed highlight after a short delay
        setTimeout(() => {
            row.classList.remove('changed');
        }, 1500);
    }
}

// Delete skill from table
function deleteSkillFromTable(skillId) {
    if (confirm('Are you sure you want to delete this skill?')) {
        delete userSkills[skillId];
        renderSkillsTable();
        updateSkillsSummary();
        saveUserSkills();
        showNotification('Skill deleted successfully!', 'success');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        ${message}
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #2ed573, #27ae60)' : 'linear-gradient(135deg, #45B7D1, #3498db)'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 10010;
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 10px;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Reset skills data function for testing
function resetSkillsData() {
    if (confirm('This will reset all skill ratings and interest levels to "Not Assessed". Are you sure?')) {
        // Reset all skills to 'not-assessed' state
        Object.keys(userSkills).forEach(skillId => {
            userSkills[skillId].level = 'not-assessed';
            userSkills[skillId].interest = 'not-assessed';
            userSkills[skillId].lastUpdated = new Date().toISOString();
        });
        
        // Save the updated data
        saveUserSkills();
        
        // Update the UI
        updateSkillsSummary();
        renderSkillsTable();
        
        // Show confirmation message
        showNotification('All skills have been reset to "Not Assessed"', 'success');
    }
}