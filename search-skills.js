// Search Skills JavaScript Functionality

// Sample data structure for analysts and their skills
let analystsSkillsData = [];
let filteredResults = [];
let currentPage = 1;
let itemsPerPage = 25;
let currentSort = { field: 'name', direction: 'asc' };

// Skill level mappings
const skillLevels = {
    'Expert': { score: 5, color: '#C4FF35', icon: 'fas fa-star' },
    'Proficient': { score: 4, color: '#96CEB4', icon: 'fas fa-check-circle' },
    'Developing': { score: 3, color: '#45B7D1', icon: 'fas fa-chart-line' },
    'Beginner': { score: 2, color: '#4ECDC4', icon: 'fas fa-seedling' },
    'Interested': { score: 1, color: '#FF6B9D', icon: 'fas fa-heart' }
};

const interestLevels = {
    'High': { score: 3, color: '#C4FF35', text: 'High' },
    'Medium': { score: 2, color: '#45B7D1', text: 'Medium' },
    'Low': { score: 1, color: '#9E9E9E', text: 'Low' }
};

// Initialize the search skills page
document.addEventListener('DOMContentLoaded', () => {
    initializeSearchSkills();
});

function initializeSearchSkills() {
    console.log('Initializing Search Skills page...');
    loadSampleData();
    setupEventListeners();
    updateSummaryStats();
    performSearch();
    console.log('Search Skills initialization complete');
}

// Load sample data for demonstration
function loadSampleData() {
    analystsSkillsData = [
        {
            id: 1,
            name: 'Natalie Obank',
            grade: 'Senior',
            email: 'natalie.obank@company.com',
            skills: [
                { skill: 'Requirements Gathering', level: 'Expert', interest: 'High', category: 'Business Analysis' },
                { skill: 'Stakeholder Management', level: 'Expert', interest: 'High', category: 'Communication' },
                { skill: 'SQL', level: 'Proficient', interest: 'Medium', category: 'Technical' },
                { skill: 'Agile Methodologies', level: 'Expert', interest: 'High', category: 'Project Management' }
            ]
        },
        {
            id: 2,
            name: 'Amy Nicholson',
            grade: 'Mid-Level',
            email: 'amy.nicholson@company.com',
            skills: [
                { skill: 'Process Modeling', level: 'Proficient', interest: 'High', category: 'Business Analysis' },
                { skill: 'User Story Writing', level: 'Expert', interest: 'High', category: 'Business Analysis' },
                { skill: 'Workshop Facilitation', level: 'Proficient', interest: 'Medium', category: 'Communication' },
                { skill: 'Python', level: 'Developing', interest: 'High', category: 'Technical' }
            ]
        },
        {
            id: 3,
            name: 'Gavin Hill',
            grade: 'Junior',
            email: 'gavin.hill@company.com',
            skills: [
                { skill: 'Data Analysis', level: 'Proficient', interest: 'High', category: 'Technical' },
                { skill: 'Machine Learning', level: 'Developing', interest: 'High', category: 'Technical' },
                { skill: 'Documentation', level: 'Expert', interest: 'Medium', category: 'Communication' },
                { skill: 'Scrum', level: 'Proficient', interest: 'Medium', category: 'Project Management' }
            ]
        },
        {
            id: 4,
            name: 'Nicole Shelley De Santana',
            grade: 'Senior',
            email: 'nicole.santana@company.com',
            skills: [
                { skill: 'Business Process Improvement', level: 'Expert', interest: 'High', category: 'Business Analysis' },
                { skill: 'Change Management', level: 'Expert', interest: 'High', category: 'Project Management' },
                { skill: 'Risk Assessment', level: 'Proficient', interest: 'Medium', category: 'Business Analysis' },
                { skill: 'PowerBI', level: 'Proficient', interest: 'High', category: 'Technical' }
            ]
        },
        {
            id: 5,
            name: 'Sebastian Gaetani',
            grade: 'Lead',
            email: 'sebastian.gaetani@company.com',
            skills: [
                { skill: 'API Documentation', level: 'Expert', interest: 'High', category: 'Technical' },
                { skill: 'System Integration', level: 'Expert', interest: 'High', category: 'Technical' },
                { skill: 'Team Leadership', level: 'Expert', interest: 'High', category: 'Communication' },
                { skill: 'Architecture Design', level: 'Proficient', interest: 'High', category: 'Technical' }
            ]
        },
        {
            id: 6,
            name: 'Emma Thompson',
            grade: 'Graduate',
            email: 'emma.thompson@company.com',
            skills: [
                { skill: 'Requirements Gathering', level: 'Developing', interest: 'High', category: 'Business Analysis' },
                { skill: 'User Research', level: 'Beginner', interest: 'High', category: 'Business Analysis' },
                { skill: 'Excel', level: 'Proficient', interest: 'Medium', category: 'Technical' },
                { skill: 'Presentation Skills', level: 'Developing', interest: 'High', category: 'Communication' }
            ]
        },
        {
            id: 7,
            name: 'James Wilson',
            grade: 'Principal',
            email: 'james.wilson@company.com',
            skills: [
                { skill: 'Strategic Planning', level: 'Expert', interest: 'High', category: 'Business Analysis' },
                { skill: 'Enterprise Architecture', level: 'Expert', interest: 'High', category: 'Technical' },
                { skill: 'Vendor Management', level: 'Expert', interest: 'Medium', category: 'Project Management' },
                { skill: 'Regulatory Compliance', level: 'Expert', interest: 'Medium', category: 'Domain Knowledge' }
            ]
        },
        {
            id: 8,
            name: 'Sarah Chen',
            grade: 'Mid-Level',
            email: 'sarah.chen@company.com',
            skills: [
                { skill: 'UX Design', level: 'Proficient', interest: 'High', category: 'Technical' },
                { skill: 'Wireframing', level: 'Expert', interest: 'High', category: 'Technical' },
                { skill: 'Customer Journey Mapping', level: 'Proficient', interest: 'High', category: 'Business Analysis' },
                { skill: 'Figma', level: 'Expert', interest: 'High', category: 'Technical' }
            ]
        }
    ];
}

// Setup event listeners
function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('skills-search');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    
    searchInput.addEventListener('input', handleSearch);
    clearSearchBtn.addEventListener('click', clearSearch);
    
    // Filter dropdowns
    document.getElementById('grade-filter').addEventListener('change', performSearch);
    document.getElementById('skill-level-filter').addEventListener('change', performSearch);
    document.getElementById('category-filter').addEventListener('change', performSearch);
    
    // Filter actions
    document.getElementById('clear-filters-btn').addEventListener('click', clearAllFilters);
    document.getElementById('export-results-btn').addEventListener('click', exportResults);
    
    // Sort functionality
    document.querySelectorAll('[data-sort]').forEach(header => {
        header.addEventListener('click', handleSort);
    });
    
    // Pagination
    document.getElementById('prev-page-btn').addEventListener('click', () => changePage(-1));
    document.getElementById('next-page-btn').addEventListener('click', () => changePage(1));
}

// Handle search input
function handleSearch(e) {
    const searchQuery = e.target.value;
    const clearBtn = document.getElementById('clear-search-btn');
    clearBtn.style.display = searchQuery ? 'block' : 'none';
    performSearch();
}

// Clear search
function clearSearch() {
    document.getElementById('skills-search').value = '';
    document.getElementById('clear-search-btn').style.display = 'none';
    performSearch();
}

// Clear all filters
function clearAllFilters() {
    document.getElementById('skills-search').value = '';
    document.getElementById('grade-filter').value = '';
    document.getElementById('skill-level-filter').value = '';
    document.getElementById('category-filter').value = '';
    document.getElementById('clear-search-btn').style.display = 'none';
    performSearch();
}

// Perform search and filtering
function performSearch() {
    const searchQuery = document.getElementById('skills-search').value.toLowerCase();
    const gradeFilter = document.getElementById('grade-filter').value;
    const skillLevelFilter = document.getElementById('skill-level-filter').value;
    const categoryFilter = document.getElementById('category-filter').value;
    
    // Filter analysts
    const filteredAnalysts = analystsSkillsData.filter(analyst => {
        // Check if analyst matches grade filter
        const matchesGrade = !gradeFilter || analyst.grade === gradeFilter;
        if (!matchesGrade) {
            return false;
        }
        
        // If no search query, apply skill filters only
        if (!searchQuery) {
            const matchingSkills = analyst.skills.filter(skillData => {
                const matchesSkillLevel = !skillLevelFilter || skillData.level === skillLevelFilter;
                const matchesCategory = !categoryFilter || skillData.category === categoryFilter;
                return matchesSkillLevel && matchesCategory;
            });
            return matchingSkills.length > 0 || (!skillLevelFilter && !categoryFilter);
        }
        
        // With search query, check if it matches analyst name/grade OR any skill
        const matchesAnalystInfo = analyst.name.toLowerCase().includes(searchQuery) ||
                                  analyst.grade.toLowerCase().includes(searchQuery);
        
        const matchingSkills = analyst.skills.filter(skillData => {
            const matchesSkillSearch = skillData.skill.toLowerCase().includes(searchQuery) ||
                                     skillData.category.toLowerCase().includes(searchQuery);
            const matchesSkillLevel = !skillLevelFilter || skillData.level === skillLevelFilter;
            const matchesCategory = !categoryFilter || skillData.category === categoryFilter;
            
            // If search query matches this skill, apply other filters
            if (matchesSkillSearch) {
                return matchesSkillLevel && matchesCategory;
            }
            
            // If search query matches analyst info, show all skills that match filters
            if (matchesAnalystInfo) {
                return matchesSkillLevel && matchesCategory;
            }
            
            return false;
        });
        
        // Include analyst if they match the search criteria
        return matchesAnalystInfo || matchingSkills.length > 0;
    });
    
    // Group results by person with filtered skills
    filteredResults = filteredAnalysts.map(analyst => {
        let displaySkills = analyst.skills;
        
        // If there are filters or search query, filter the skills to show
        if (searchQuery || skillLevelFilter || categoryFilter) {
            const filteredSkills = analyst.skills.filter(skillData => {
                const matchesSkillSearch = !searchQuery || 
                    skillData.skill.toLowerCase().includes(searchQuery) ||
                    skillData.category.toLowerCase().includes(searchQuery);
                const matchesAnalystSearch = !searchQuery ||
                    analyst.name.toLowerCase().includes(searchQuery) ||
                    analyst.grade.toLowerCase().includes(searchQuery);
                const matchesSkillLevel = !skillLevelFilter || skillData.level === skillLevelFilter;
                const matchesCategory = !categoryFilter || skillData.category === categoryFilter;
                
                // Show skill if it matches search OR if analyst matches search and skill matches filters
                return (matchesSkillSearch && matchesSkillLevel && matchesCategory) ||
                       (matchesAnalystSearch && matchesSkillLevel && matchesCategory);
            });
            
            displaySkills = filteredSkills.length > 0 ? filteredSkills : analyst.skills;
        }
        
        return {
            ...analyst,
            skills: displaySkills,
            skillCount: displaySkills.length,
            expanded: false // Track expansion state
        };
    });
    
    // Apply sorting
    applySorting();
    
    // Reset to first page
    currentPage = 1;
    
    // Update display
    updateResultsTable();
    updatePagination();
    updateResultsCount();
}

// Apply current sorting
function applySorting() {
    filteredResults.sort((a, b) => {
        let aValue, bValue;
        
        switch (currentSort.field) {
            case 'name':
                aValue = a.name.toLowerCase();
                bValue = b.name.toLowerCase();
                break;
            case 'grade':
                // Define grade hierarchy for proper sorting
                const gradeOrder = { 'Graduate': 1, 'Junior': 2, 'Mid-Level': 3, 'Senior': 4, 'Lead': 5, 'Principal': 6 };
                aValue = gradeOrder[a.grade] || 0;
                bValue = gradeOrder[b.grade] || 0;
                break;
            case 'skillCount':
                aValue = a.skillCount || 0;
                bValue = b.skillCount || 0;
                break;
            default:
                aValue = a[currentSort.field] || '';
                bValue = b[currentSort.field] || '';
                if (typeof aValue === 'string') {
                    aValue = aValue.toLowerCase();
                    bValue = bValue.toLowerCase();
                }
        }
        
        if (currentSort.direction === 'asc') {
            return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
            return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
    });
}

// Handle column sorting
function handleSort(e) {
    const field = e.target.dataset.sort || e.target.parentElement.dataset.sort;
    
    if (currentSort.field === field) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
        currentSort.field = field;
        currentSort.direction = 'asc';
    }
    
    // Update sort icons
    document.querySelectorAll('.sort-icon').forEach(icon => {
        icon.className = 'fas fa-sort sort-icon';
    });
    
    const sortIcon = e.target.querySelector('.sort-icon') || e.target.parentElement.querySelector('.sort-icon');
    if (sortIcon) {
        sortIcon.className = `fas fa-sort-${currentSort.direction === 'asc' ? 'up' : 'down'} sort-icon active`;
    }
    
    performSearch();
}

// Update results table
function updateResultsTable() {
    const tableBody = document.getElementById('search-results-body');
    const noResultsMessage = document.getElementById('no-results-message');
    
    if (filteredResults.length === 0) {
        tableBody.innerHTML = '';
        noResultsMessage.style.display = 'block';
        document.getElementById('pagination-container').style.display = 'none';
        return;
    }
    
    noResultsMessage.style.display = 'none';
    
    // Calculate pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, filteredResults.length);
    const pageResults = filteredResults.slice(startIndex, endIndex);
    
    // Generate table rows
    const tableHTML = pageResults.map(analyst => createAnalystRows(analyst)).join('');
    tableBody.innerHTML = tableHTML;
}

// Create analyst rows (main row + expandable skill rows)
function createAnalystRows(analyst) {
    const skillsSummary = getSkillsSummary(analyst.skills);
    const expandIcon = analyst.expanded ? 'fa-chevron-down' : 'fa-chevron-right';
    
    let html = `
        <tr class="analyst-row" data-analyst-id="${analyst.id}">
            <td class="name-cell">
                <div class="analyst-info">
                    <button class="expand-btn" onclick="toggleAnalystExpansion(${analyst.id})">
                        <i class="fas ${expandIcon}"></i>
                    </button>
                    <span class="analyst-name">${analyst.name}</span>
                </div>
            </td>
            <td class="grade-cell">
                <span class="grade-badge grade-${analyst.grade.toLowerCase().replace('-', '')}">${analyst.grade}</span>
            </td>
            <td class="skills-summary-cell">
                <div class="skills-summary">
                    <span class="skills-count">${analyst.skills.length} skills</span>
                    <div class="skills-preview">${skillsSummary}</div>
                </div>
            </td>
            <td class="top-skill-cell">
                ${getTopSkill(analyst.skills)}
            </td>
            <td class="expertise-areas-cell">
                <div class="expertise-areas">
                    ${getUniqueCategories(analyst.skills).map(cat => 
                        `<span class="category-tag">${cat}</span>`
                    ).join('')}
                </div>
            </td>
            <td class="actions-cell">
                <button class="contact-btn" onclick="openContactModal('${analyst.name}', '${analyst.grade}', '${getTopSkillName(analyst.skills)}', '${analyst.email}')">
                    <i class="fas fa-envelope"></i>
                    Contact
                </button>
            </td>
        </tr>
    `;
    
    // Add skill detail rows if expanded
    if (analyst.expanded) {
        analyst.skills.forEach((skill, index) => {
            html += createSkillDetailRow(skill, index === analyst.skills.length - 1);
        });
    }
    
    return html;
}

// Create a table row
function createTableRow(item) {
    const skillLevelData = skillLevels[item.skillLevel] || {};
    const interestLevelData = interestLevels[item.interestLevel] || {};
    
    return `
        <tr class="result-row">
            <td class="name-cell">
                <span class="analyst-name">${item.name}</span>
            </td>
            <td class="grade-cell">
                <span class="grade-badge grade-${item.grade.toLowerCase()}">${item.grade}</span>
            </td>
            <td class="skill-cell">
                <div class="skill-info">
                    <span class="skill-name">${item.skill}</span>
                    <span class="skill-category">${item.category}</span>
                </div>
            </td>
            <td class="skill-score-cell">
                <div class="skill-level" style="color: ${skillLevelData.color}">
                    <i class="${skillLevelData.icon}"></i>
                    <span>${item.skillLevel}</span>
                </div>
            </td>
            <td class="interest-score-cell">
                <div class="interest-level" style="color: ${interestLevelData.color}">
                    <span class="interest-indicator" style="background-color: ${interestLevelData.color}"></span>
                    <span>${item.interestLevel}</span>
                </div>
            </td>
            <td class="actions-cell">
                <button class="contact-btn" onclick="openContactModal('${item.name}', '${item.grade}', '${item.skill}', '${item.email}')">
                    <i class="fas fa-envelope"></i>
                    Contact
                </button>
            </td>
        </tr>
    `;
}

// Create skill detail row (for expanded view)
function createSkillDetailRow(skill, isLast) {
    const skillLevelData = skillLevels[skill.level] || {};
    const interestLevelData = interestLevels[skill.interest] || {};
    const borderClass = isLast ? 'skill-detail-row-last' : '';
    
    return `
        <tr class="skill-detail-row ${borderClass}">
            <td class="skill-indent-cell"></td>
            <td class="skill-level-cell">
                <div class="skill-level-badge" style="background-color: ${skillLevelData.color}20; color: ${skillLevelData.color}">
                    <i class="${skillLevelData.icon}"></i>
                    <span>${skill.level}</span>
                </div>
            </td>
            <td class="skill-name-cell">
                <div class="skill-detail-info">
                    <span class="skill-detail-name">${skill.skill}</span>
                    <span class="skill-detail-category">${skill.category}</span>
                </div>
            </td>
            <td class="skill-rating-cell">
                <div class="skill-rating-display">
                    <div class="rating-stars">
                        ${generateStarRating(skillLevels[skill.level]?.score || 0)}
                    </div>
                    <span class="rating-text">${skill.level}</span>
                </div>
            </td>
            <td class="interest-rating-cell">
                <div class="interest-level-display" style="color: ${interestLevelData.color}">
                    <span class="interest-indicator" style="background-color: ${interestLevelData.color}"></span>
                    <span>${skill.interest}</span>
                </div>
            </td>
            <td class="skill-actions-cell">
                <div class="skill-actions">
                    <button class="skill-action-btn" title="View skill details">
                        <i class="fas fa-info-circle"></i>
                    </button>
                </div>
            </td>
        </tr>
    `;
}

// Helper functions for grouped display
function getSkillsSummary(skills) {
    const topSkills = skills
        .filter(skill => skill.level === 'Expert' || skill.level === 'Proficient')
        .slice(0, 3)
        .map(skill => skill.skill);
    
    if (topSkills.length === 0) {
        return skills.slice(0, 2).map(skill => skill.skill).join(', ');
    }
    
    return topSkills.join(', ') + (skills.length > 3 ? '...' : '');
}

function getTopSkill(skills) {
    const expertSkills = skills.filter(skill => skill.level === 'Expert');
    if (expertSkills.length > 0) {
        const skill = expertSkills[0];
        const skillLevelData = skillLevels[skill.level] || {};
        return `
            <div class="top-skill" style="color: ${skillLevelData.color}">
                <i class="${skillLevelData.icon}"></i>
                <span>${skill.skill}</span>
            </div>
        `;
    }
    
    const proficientSkills = skills.filter(skill => skill.level === 'Proficient');
    if (proficientSkills.length > 0) {
        const skill = proficientSkills[0];
        const skillLevelData = skillLevels[skill.level] || {};
        return `
            <div class="top-skill" style="color: ${skillLevelData.color}">
                <i class="${skillLevelData.icon}"></i>
                <span>${skill.skill}</span>
            </div>
        `;
    }
    
    const skill = skills[0];
    const skillLevelData = skillLevels[skill.level] || {};
    return `
        <div class="top-skill" style="color: ${skillLevelData.color}">
            <i class="${skillLevelData.icon}"></i>
            <span>${skill.skill}</span>
        </div>
    `;
}

function getTopSkillName(skills) {
    const expertSkills = skills.filter(skill => skill.level === 'Expert');
    if (expertSkills.length > 0) return expertSkills[0].skill;
    
    const proficientSkills = skills.filter(skill => skill.level === 'Proficient');
    if (proficientSkills.length > 0) return proficientSkills[0].skill;
    
    return skills[0]?.skill || '';
}

function getUniqueCategories(skills) {
    return [...new Set(skills.map(skill => skill.category))];
}

function generateStarRating(score) {
    const maxStars = 5;
    let stars = '';
    for (let i = 1; i <= maxStars; i++) {
        if (i <= score) {
            stars += '<i class="fas fa-star filled"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Toggle analyst expansion
function toggleAnalystExpansion(analystId) {
    const analyst = filteredResults.find(a => a.id === analystId);
    if (analyst) {
        analyst.expanded = !analyst.expanded;
        updateResultsTable();
        
        // Update the icon
        const expandBtn = document.querySelector(`[data-analyst-id="${analystId}"] .expand-btn i`);
        if (expandBtn) {
            expandBtn.className = `fas ${analyst.expanded ? 'fa-chevron-down' : 'fa-chevron-right'}`;
        }
    }
}

// Update pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredResults.length / itemsPerPage);
    const paginationContainer = document.getElementById('pagination-container');
    
    if (totalPages <= 1) {
        paginationContainer.style.display = 'none';
        return;
    }
    
    paginationContainer.style.display = 'flex';
    
    // Update pagination info
    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, filteredResults.length);
    
    document.getElementById('pagination-start').textContent = startItem;
    document.getElementById('pagination-end').textContent = endItem;
    document.getElementById('pagination-total').textContent = filteredResults.length;
    
    // Update button states
    document.getElementById('prev-page-btn').disabled = currentPage === 1;
    document.getElementById('next-page-btn').disabled = currentPage === totalPages;
    
    // Generate page numbers
    generatePageNumbers(totalPages);
}

// Generate page numbers
function generatePageNumbers(totalPages) {
    const pageNumbersContainer = document.getElementById('page-numbers');
    pageNumbersContainer.innerHTML = '';
    
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number-btn ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => goToPage(i));
        pageNumbersContainer.appendChild(pageBtn);
    }
}

// Change page
function changePage(direction) {
    const totalPages = Math.ceil(filteredResults.length / itemsPerPage);
    const newPage = currentPage + direction;
    
    if (newPage >= 1 && newPage <= totalPages) {
        goToPage(newPage);
    }
}

// Go to specific page
function goToPage(page) {
    currentPage = page;
    updateResultsTable();
    updatePagination();
    
    // Scroll to top of table
    document.getElementById('search-results-table').scrollIntoView({ behavior: 'smooth' });
}

// Update results count
function updateResultsCount() {
    document.getElementById('results-count').textContent = filteredResults.length;
}

// Update summary statistics
function updateSummaryStats() {
    const totalAnalysts = new Set(analystsSkillsData.map(a => a.id)).size;
    const totalSkills = analystsSkillsData.reduce((acc, analyst) => acc + analyst.skills.length, 0);
    const expertSkills = analystsSkillsData.reduce((acc, analyst) => 
        acc + analyst.skills.filter(skill => skill.level === 'Expert').length, 0);
    const developingSkills = analystsSkillsData.reduce((acc, analyst) => 
        acc + analyst.skills.filter(skill => skill.level === 'Developing').length, 0);
    
    document.getElementById('total-analysts-count').textContent = totalAnalysts;
    document.getElementById('total-skills-count').textContent = totalSkills;
    document.getElementById('expert-skills-count').textContent = expertSkills;
    document.getElementById('developing-skills-count').textContent = developingSkills;
}

// Open contact modal
function openContactModal(name, grade, skill, email) {
    const modal = document.getElementById('contact-modal');
    
    // Populate modal content
    document.getElementById('contact-analyst-name').textContent = name;
    document.getElementById('contact-analyst-grade').textContent = grade;
    document.getElementById('contact-analyst-skill').textContent = `Expert in: ${skill}`;
    
    // Set up contact links
    document.getElementById('contact-email-link').href = `mailto:${email}`;
    document.getElementById('contact-teams-link').href = `msteams:/l/chat/0/0?users=${email}`;
    document.getElementById('contact-linkedin-link').href = '#'; // Would be actual LinkedIn URL
    
    modal.style.display = 'flex';
}

// Close contact modal
function closeContactModal() {
    document.getElementById('contact-modal').style.display = 'none';
}

// Export results
function exportResults() {
    const csvContent = generateCSV();
    downloadCSV(csvContent, 'search-skills-results.csv');
    showNotification('Results exported successfully!', 'success');
}

// Generate CSV content
function generateCSV() {
    const headers = ['Full Name', 'Grade/Level', 'Skill', 'Skill Level', 'Interest Level', 'Category', 'Email'];
    const rows = filteredResults.map(item => [
        item.name,
        item.grade,
        item.skill,
        item.skillLevel,
        item.interestLevel,
        item.category,
        item.email
    ]);
    
    const csvContent = [headers, ...rows]
        .map(row => row.map(field => `"${field}"`).join(','))
        .join('\n');
    
    return csvContent;
}

// Download CSV file
function downloadCSV(content, filename) {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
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

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.style.display = 'none';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal-overlay[style*="flex"]');
        openModals.forEach(modal => {
            modal.style.display = 'none';
        });
    }
});