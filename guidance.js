// Guidance Modal Functions
function showGuidanceModal(competencyId) {
    console.log('showGuidanceModal called with:', competencyId);
    const modal = document.getElementById('guidance-modal');
    if (!modal) {
        console.error('Guidance modal not found');
        return;
    }
    
    // Get competency title
    const competencyRow = document.querySelector(`[data-competency="${competencyId}"]`);
    if (!competencyRow) {
        console.error('Competency row not found for:', competencyId);
        return;
    }
    
    const titleElement = competencyRow.querySelector('.competency-summary h4');
    const title = titleElement ? titleElement.textContent.trim() : 'Unknown Competency';
    console.log('Competency title:', title);
    
    document.getElementById('guidance-competency-name').textContent = title;
    
    // Load guidance data
    loadGuidanceData(competencyId);
    
    modal.classList.remove('hidden');
    modal.dataset.competencyId = competencyId;
    console.log('Modal should now be visible');
}

function loadGuidanceData(competencyId) {
    console.log('Loading guidance data for:', competencyId);
    
    // Load champion data
    let championData = getGuidanceData('champion', competencyId);
    
    // If no champion data exists, load sample data
    if (!championData) {
        console.log('No stored champion data, using sample data');
        championData = getSampleChampionData(competencyId);
    }
    
    if (championData) {
        console.log('Champion data:', championData);
        document.getElementById('champion-name').textContent = championData.name || 'No champion assigned';
        document.getElementById('champion-role').textContent = championData.role || '';
        document.getElementById('champion-image').src = championData.image || 'https://via.placeholder.com/80x80?text=Champion';
        document.getElementById('champion-slack').href = championData.slack || '#';
        document.getElementById('champion-email').href = championData.email ? `mailto:${championData.email}` : '#';
        
        // Show/hide links based on availability
        const slackLink = document.getElementById('champion-slack');
        const emailLink = document.getElementById('champion-email');
        slackLink.style.display = championData.slack ? 'inline-flex' : 'none';
        emailLink.style.display = championData.email ? 'inline-flex' : 'none';
    }
    
    // Load examples data
    let examplesData = getGuidanceData('examples', competencyId);
    
    // If no examples data exists, load sample data
    if (!examplesData) {
        examplesData = getSampleExamplesData(competencyId);
    }
    
    const examplesContent = document.getElementById('examples-content');
    if (examplesData && examplesData.length > 0) {
        examplesContent.innerHTML = examplesData.map(example => `<p class="example-item">${example}</p>`).join('');
    } else {
        examplesContent.innerHTML = '<p class="no-examples">No examples available yet.</p>';
    }
    
    // Load comparison data
    let compareData = getGuidanceData('compare', competencyId);
    
    // If no comparison data exists, load sample data
    if (!compareData) {
        compareData = getSampleCompareData(competencyId);
    }
    
    if (compareData) {
        document.getElementById('current-level-desc').textContent = compareData.current || 'Current level description not available.';
        document.getElementById('next-level-desc').textContent = compareData.next || 'Next level description not available.';
    }
}

function getGuidanceData(type, competencyId) {
    const storageKey = `guidanceData_${type}`;
    try {
        const data = localStorage.getItem(storageKey);
        return data ? JSON.parse(data)[competencyId] : null;
    } catch (error) {
        console.error('Error loading guidance data:', error);
        return null;
    }
}

function saveGuidanceData(type, competencyId, data) {
    const storageKey = `guidanceData_${type}`;
    let saved = {};
    
    try {
        const existing = localStorage.getItem(storageKey);
        if (existing) {
            saved = JSON.parse(existing);
        }
    } catch (error) {
        console.error('Error parsing existing guidance data:', error);
    }
    
    saved[competencyId] = data;
    localStorage.setItem(storageKey, JSON.stringify(saved));
}

// Replace all action dropdown menus with guidance buttons
function replaceActionButtonsWithGuidance() {
    const actionCells = document.querySelectorAll('.actions-cell');
    
    actionCells.forEach(cell => {
        const competencyRow = cell.closest('.competency-row');
        const competencyId = competencyRow.dataset.competency;
        
        cell.innerHTML = `
            <button class="guidance-btn" onclick="showGuidanceModal('${competencyId}')">
                <i class="fas fa-lightbulb"></i>
                Guidance
            </button>
        `;
    });
}

// Initialize guidance functionality
function initializeGuidance() {
    replaceActionButtonsWithGuidance();
    
    // Show admin buttons if user is admin
    const userRole = getCurrentUserRole();
    if (userRole === 'admin') {
        showAdminGuidanceButtons();
    }
    
    // Add modal close functionality
    const modal = document.getElementById('guidance-modal');
    if (modal) {
        const closeBtn = modal.querySelector('.close-button');
        closeBtn?.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
        
        // Add admin edit button listeners
        modal.addEventListener('click', (e) => {
            if (e.target.closest('.admin-edit-guidance-btn')) {
                const section = e.target.closest('.admin-edit-guidance-btn').dataset.section;
                const competencyId = modal.dataset.competencyId;
                editGuidanceSection(section, competencyId);
            }
        });
    }
}

// Initialize guidance when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        initializeGuidance();
    }, 200);
});

// Sample data functions for demonstration
function getSampleChampionData(competencyId) {
    const champions = {
        'requirements-elicitation': {
            name: 'Name',
            role: 'Role',
            image: 'https://via.placeholder.com/80x80?text=Photo',
            slack: '',
            email: ''
        },
        'backlog-management': {
            name: 'Name',
            role: 'Role', 
            image: 'https://via.placeholder.com/80x80?text=Photo',
            slack: '',
            email: ''
        },
        'documentation-standards': {
            name: 'Name',
            role: 'Role',
            image: 'https://via.placeholder.com/80x80?text=Photo',
            slack: '',
            email: ''
        },
        'stakeholder-identification': {
            name: 'Name',
            role: 'Role',
            image: 'https://via.placeholder.com/80x80?text=Photo',
            slack: '',
            email: ''
        },
        'communication-skills': {
            name: 'Name',
            role: 'Role',
            image: 'https://via.placeholder.com/80x80?text=Photo',
            slack: '',
            email: ''
        }
    };
    
    return champions[competencyId] || {
        name: 'Name',
        role: 'Role',
        image: 'https://via.placeholder.com/80x80?text=Photo',
        slack: '',
        email: ''
    };
}

function getSampleExamplesData(competencyId) {
    const examples = {
        'requirements-elicitation': [
            'Conducted stakeholder interviews to gather detailed functional requirements',
            'Facilitated requirements workshops with cross-functional teams',
            'Created user stories and acceptance criteria based on business needs'
        ],
        'backlog-management': [
            'Prioritized product backlog using MoSCoW method and business value',
            'Maintained sprint backlogs and ensured story readiness for development',
            'Collaborated with product owner to refine and estimate user stories'
        ],
        'documentation-standards': [
            'Created comprehensive business requirements documents following company templates',
            'Developed process flow diagrams and technical specifications',
            'Maintained documentation repository with version control and review processes'
        ],
        'stakeholder-identification': [
            'Mapped stakeholder ecosystem and identified key decision makers',
            'Conducted stakeholder analysis to understand influence and interest levels',
            'Established communication plans tailored to different stakeholder groups'
        ],
        'communication-skills': [
            'Presented project updates to executive leadership with clear recommendations',
            'Facilitated workshops between business and technical teams',
            'Created executive summaries that translated technical concepts for business audiences'
        ]
    };
    
    return examples[competencyId] || [
        'Demonstrated proficiency through project deliverables',
        'Collaborated effectively with cross-functional teams',
        'Applied best practices to achieve measurable outcomes'
    ];
}

function getSampleCompareData(competencyId) {
    const comparisons = {
        'requirements-elicitation': {
            current: 'Analyst Level: Gathers requirements with guidance. Conducts basic stakeholder interviews and documents standard requirements. Requires support for complex elicitation techniques.',
            next: 'Senior Analyst Level: Independently leads requirements elicitation sessions. Masters advanced techniques like workshops and prototyping. Mentors others in elicitation best practices.'
        },
        'backlog-management': {
            current: 'Team Member Level: Contributes to backlog refinement activities. Helps estimate user stories and understands prioritization criteria. Follows established backlog processes.',
            next: 'Backlog Owner Level: Owns product backlog and makes prioritization decisions. Balances competing priorities and stakeholder needs. Drives backlog strategy and planning.'
        },
        'documentation-standards': {
            current: 'Contributor Level: Creates documentation following established templates. Ensures accuracy and completeness of business requirements. Reviews and updates existing documentation.',
            next: 'Standards Lead Level: Defines documentation standards and templates. Ensures organization-wide compliance. Leads documentation strategy and governance initiatives.'
        },
        'stakeholder-identification': {
            current: 'Project Level: Identifies stakeholders for assigned projects. Understands basic stakeholder analysis techniques. Maintains stakeholder contact information and basic profiles.',
            next: 'Program Level: Maps complex stakeholder ecosystems across multiple projects. Develops sophisticated influence strategies. Manages stakeholder relationships at strategic level.'
        },
        'communication-skills': {
            current: 'Individual Contributor Level: Communicates effectively within immediate team. Presents work clearly to peers and direct stakeholders. Participates actively in team meetings.',
            next: 'Team Lead Level: Facilitates communication across multiple teams and departments. Presents to senior leadership and external stakeholders. Mentors others in communication skills.'
        }
    };
    
    return comparisons[competencyId] || {
        current: 'Current level: Demonstrates foundational competency with room for growth in complexity and independence.',
        next: 'Next level: Shows advanced proficiency with ability to mentor others and drive strategic initiatives.'
    };
}

// Get current user role from session (reuse from script.js)
function getCurrentUserRole() {
    const session = JSON.parse(localStorage.getItem('simple_user_session') || '{}');
    return session.role || 'user';
}

// Show admin edit buttons
function showAdminGuidanceButtons() {
    const adminButtons = document.querySelectorAll('.admin-edit-guidance-btn');
    adminButtons.forEach(btn => btn.classList.remove('hidden'));
}

// Edit guidance section
function editGuidanceSection(section, competencyId) {
    console.log('Editing guidance section:', section, 'for competency:', competencyId);
    
    switch(section) {
        case 'champion':
            editChampionInfo(competencyId);
            break;
        case 'examples':
            editExamples(competencyId);
            break;
        case 'compare':
            editComparison(competencyId);
            break;
    }
}

// Edit champion information
function editChampionInfo(competencyId) {
    const currentData = getGuidanceData('champion', competencyId) || getSampleChampionData(competencyId);
    
    const name = prompt('Champion Name:', currentData.name);
    const role = prompt('Champion Role:', currentData.role);
    const email = prompt('Champion Email:', currentData.email);
    const slack = prompt('Slack Channel URL:', currentData.slack);
    const image = prompt('Image URL:', currentData.image);
    
    if (name !== null) { // User didn't cancel
        const updatedData = {
            name: name || 'Name',
            role: role || 'Role',
            email: email || '',
            slack: slack || '',
            image: image || 'https://via.placeholder.com/80x80?text=Photo'
        };
        
        saveGuidanceData('champion', competencyId, updatedData);
        loadGuidanceData(competencyId); // Reload the modal
    }
}

// Edit examples
function editExamples(competencyId) {
    const currentData = getGuidanceData('examples', competencyId) || getSampleExamplesData(competencyId);
    const examplesText = currentData.join('\n');
    
    const newExamples = prompt('Edit Examples (one per line):', examplesText);
    
    if (newExamples !== null) { // User didn't cancel
        const examplesArray = newExamples.split('\n').filter(ex => ex.trim().length > 0);
        saveGuidanceData('examples', competencyId, examplesArray);
        loadGuidanceData(competencyId); // Reload the modal
    }
}

// Edit comparison
function editComparison(competencyId) {
    const currentData = getGuidanceData('compare', competencyId) || getSampleCompareData(competencyId);
    
    const currentLevel = prompt('Current Level Description:', currentData.current);
    const nextLevel = prompt('Next Level Description:', currentData.next);
    
    if (currentLevel !== null) { // User didn't cancel
        const updatedData = {
            current: currentLevel || 'Current level description not available.',
            next: nextLevel || 'Next level description not available.'
        };
        
        saveGuidanceData('compare', competencyId, updatedData);
        loadGuidanceData(competencyId); // Reload the modal
    }
}