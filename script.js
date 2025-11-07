// Data for the Guidance Modal, keyed by the full competency text
const guidanceData = {
    'requirements-elicitation': {
        champion: {
            name: 'Sarah Johnson',
            role: 'Senior Business Analyst',
            image: 'Images/champion-sarah.jpg',
            bio: 'Sarah has 8+ years of experience in requirements elicitation across various industries.',
            contact: 'sarah.johnson@createfuture.com'
        },
        description: 'Requirements elicitation is the practice of collecting requirements from stakeholders and other sources.',
        keySkills: [
            'Active listening techniques',
            'Interview facilitation',
            'Workshop design and delivery',
            'Stakeholder analysis'
        ],
        resources: [
            { title: 'BABOK Guide - Requirements Elicitation', type: 'document' },
            { title: 'Stakeholder Interview Templates', type: 'template' }
        ]
    },
    'requirements-elicitation-junior': {
        champion: {
            name: 'Sarah Johnson',
            role: 'Senior Business Analyst',
            image: 'Images/champion-sarah.jpg',
            bio: 'Sarah has 8+ years of experience in requirements elicitation and mentors junior analysts.',
            contact: 'sarah.johnson@createfuture.com'
        },
        description: 'As a Junior BA, you are learning to elicit requirements using various techniques like workshops and interviews. Focus on understanding when to use different techniques and how to gather insights from user-centered design activities.',
        keySkills: [
            'Basic interview techniques',
            'Workshop participation',
            'Requirements documentation',
            'Active listening',
            'User story basics'
        ],
        resources: [
            { title: 'Junior BA Requirements Guide', type: 'document' },
            { title: 'Interview Question Templates', type: 'template' },
            { title: 'Requirements Elicitation Checklist', type: 'checklist' }
        ]
    },
    'backlog-management': {
        champion: {
            name: 'Mike Chen',
            role: 'Product Owner',
            image: 'Images/champion-mike.jpg',
            bio: 'Mike specializes in agile backlog management and product strategy.',
            contact: 'mike.chen@createfuture.com'
        },
        description: 'Backlog management involves organizing, prioritizing, and maintaining product requirements.',
        keySkills: [
            'User story writing',
            'Prioritization techniques',
            'Agile estimation',
            'Stakeholder communication'
        ],
        resources: [
            { title: 'Agile Backlog Management Best Practices', type: 'guide' },
            { title: 'User Story Templates', type: 'template' }
        ]
    },
    'backlog-management-junior': {
        champion: {
            name: 'Mike Chen',
            role: 'Product Owner',
            image: 'Images/champion-mike.jpg',
            bio: 'Mike specializes in agile backlog management and enjoys coaching junior team members.',
            contact: 'mike.chen@createfuture.com'
        },
        description: 'As a Junior BA, you are learning the fundamentals of backlog management. Start with understanding user stories, basic prioritization concepts, and how to support the Product Owner in maintaining an organized backlog.',
        keySkills: [
            'User story structure',
            'Basic prioritization',
            'Backlog grooming support',
            'Story point understanding',
            'Acceptance criteria basics'
        ],
        resources: [
            { title: 'Junior BA Backlog Guide', type: 'document' },
            { title: 'User Story Writing Template', type: 'template' },
            { title: 'Backlog Grooming Checklist', type: 'checklist' }
        ]
    },
    'documentation-standards': {
        champion: {
            name: 'Sarah Johnson',
            role: 'Senior Business Analyst',
            image: 'Images/champion-sarah.jpg',
            bio: 'Sarah is an expert in documentation standards and requirements management.',
            contact: 'sarah.johnson@createfuture.com'
        },
        description: 'Learn to document requirements clearly and consistently, following organizational templates and standards.',
        keySkills: [
            'Requirements documentation',
            'Version control',
            'Traceability matrices',
            'Template adherence'
        ],
        resources: [
            { title: 'Documentation Standards Guide', type: 'document' },
            { title: 'Requirements Template Library', type: 'template' }
        ]
    },
    'stakeholder-identification': {
        champion: {
            name: 'Mike Chen',
            role: 'Product Owner',
            image: 'Images/champion-mike.jpg',
            bio: 'Mike excels at stakeholder management and identification strategies.',
            contact: 'mike.chen@createfuture.com'
        },
        description: 'Master the art of identifying key stakeholders and understanding their roles and interests.',
        keySkills: [
            'Stakeholder mapping',
            'Stakeholder analysis',
            'Meeting participation',
            'Influence assessment'
        ],
        resources: [
            { title: 'Stakeholder Identification Framework', type: 'document' },
            { title: 'Stakeholder Map Template', type: 'template' }
        ]
    },
    'communication-skills': {
        champion: {
            name: 'Emily Davis',
            role: 'Communications Specialist',
            image: 'Images/champion-emily.jpg',
            bio: 'Emily specializes in professional communication and presentation skills.',
            contact: 'emily.davis@createfuture.com'
        },
        description: 'Develop clear written and verbal communication skills for professional interactions.',
        keySkills: [
            'Written communication',
            'Presentation skills',
            'Active listening',
            'Audience adaptation'
        ],
        resources: [
            { title: 'Professional Communication Guide', type: 'document' },
            { title: 'Presentation Templates', type: 'template' }
        ]
    },
    'options-feasibility': {
        champion: {
            name: 'David Kim',
            role: 'Technical Lead',
            image: 'Images/champion-david.jpg',
            bio: 'David brings extensive experience in feasibility analysis and solution evaluation.',
            contact: 'david.kim@createfuture.com'
        },
        description: 'Learn to assist with data gathering for feasibility analysis and participate in solution discussions.',
        keySkills: [
            'Feasibility analysis',
            'Data gathering',
            'Solution evaluation',
            'Risk assessment'
        ],
        resources: [
            { title: 'Feasibility Analysis Framework', type: 'document' },
            { title: 'Solution Evaluation Checklist', type: 'checklist' }
        ]
    },
    'technical-concepts': {
        champion: {
            name: 'David Kim',
            role: 'Technical Lead',
            image: 'Images/champion-david.jpg',
            bio: 'David helps business analysts understand technical concepts and system architecture.',
            contact: 'david.kim@createfuture.com'
        },
        description: 'Build understanding of technical concepts relevant to business analysis.',
        keySkills: [
            'System architecture basics',
            'Database concepts',
            'API understanding',
            'Technical documentation'
        ],
        resources: [
            { title: 'Technical Concepts for BAs', type: 'document' },
            { title: 'System Architecture Primer', type: 'guide' }
        ]
    },
    'clear-documentation': {
        champion: {
            name: 'Sarah Johnson',
            role: 'Senior Business Analyst',
            image: 'Images/champion-sarah.jpg',
            bio: 'Sarah is renowned for her clear and comprehensive documentation practices.',
            contact: 'sarah.johnson@createfuture.com'
        },
        description: 'Master the art of creating clear, comprehensive, and accessible documentation.',
        keySkills: [
            'Document structure',
            'Clear writing',
            'Visual documentation',
            'Review processes'
        ],
        resources: [
            { title: 'Clear Documentation Guide', type: 'document' },
            { title: 'Document Review Checklist', type: 'checklist' }
        ]
    },
    'teamwork': {
        champion: {
            name: 'Alex Rodriguez',
            role: 'Agile Coach',
            image: 'Images/champion-alex.jpg',
            bio: 'Alex specializes in team dynamics and collaborative working practices.',
            contact: 'alex.rodriguez@createfuture.com'
        },
        description: 'Develop effective teamwork and collaboration skills for successful project delivery.',
        keySkills: [
            'Team collaboration',
            'Conflict resolution',
            'Meeting facilitation',
            'Consensus building'
        ],
        resources: [
            { title: 'Effective Teamwork Guide', type: 'document' },
            { title: 'Team Collaboration Best Practices', type: 'guide' }
        ]
    },
    'presenting-multimodal': {
        champion: {
            name: 'Emily Davis',
            role: 'Communications Specialist',
            image: 'Images/champion-emily.jpg',
            bio: 'Emily excels in multimodal presentations and stakeholder communication.',
            contact: 'emily.davis@createfuture.com'
        },
        description: 'Learn to present information using multiple formats and channels effectively.',
        keySkills: [
            'Multimodal presentation',
            'Visual storytelling',
            'Audience engagement',
            'Technology integration'
        ],
        resources: [
            { title: 'Multimodal Presentation Guide', type: 'document' },
            { title: 'Visual Storytelling Templates', type: 'template' }
        ]
    },
    'knowledge-sharing': {
        champion: {
            name: 'Alex Rodriguez',
            role: 'Agile Coach',
            image: 'Images/champion-alex.jpg',
            bio: 'Alex promotes knowledge sharing and continuous learning within teams.',
            contact: 'alex.rodriguez@createfuture.com'
        },
        description: 'Develop skills in sharing knowledge and facilitating learning within teams.',
        keySkills: [
            'Knowledge transfer',
            'Learning facilitation',
            'Documentation sharing',
            'Mentoring basics'
        ],
        resources: [
            { title: 'Knowledge Sharing Framework', type: 'document' },
            { title: 'Learning Facilitation Guide', type: 'guide' }
        ]
    },
    'planning': {
        champion: {
            name: 'Rachel Green',
            role: 'Project Manager',
            image: 'Images/champion-rachel.jpg',
            bio: 'Rachel brings expertise in strategic planning and project coordination.',
            contact: 'rachel.green@createfuture.com'
        },
        description: 'Master planning techniques for successful project and task management.',
        keySkills: [
            'Project planning',
            'Resource allocation',
            'Timeline management',
            'Risk planning'
        ],
        resources: [
            { title: 'Planning Fundamentals Guide', type: 'document' },
            { title: 'Project Planning Templates', type: 'template' }
        ]
    },
    'delivery': {
        champion: {
            name: 'Rachel Green',
            role: 'Project Manager',
            image: 'Images/champion-rachel.jpg',
            bio: 'Rachel specializes in successful project delivery and stakeholder management.',
            contact: 'rachel.green@createfuture.com'
        },
        description: 'Learn effective delivery practices and stakeholder management for successful outcomes.',
        keySkills: [
            'Delivery management',
            'Quality assurance',
            'Stakeholder communication',
            'Change management'
        ],
        resources: [
            { title: 'Delivery Excellence Guide', type: 'document' },
            { title: 'Quality Checklist Templates', type: 'template' }
        ]
    },
    'opportunities': {
        champion: {
            name: 'Michael Brown',
            role: 'Business Development Manager',
            image: 'Images/champion-michael.jpg',
            bio: 'Michael identifies business opportunities and drives strategic initiatives.',
            contact: 'michael.brown@createfuture.com'
        },
        description: 'Develop skills in identifying and evaluating business opportunities.',
        keySkills: [
            'Opportunity identification',
            'Market analysis',
            'Business case development',
            'Strategic thinking'
        ],
        resources: [
            { title: 'Opportunity Assessment Framework', type: 'document' },
            { title: 'Business Case Templates', type: 'template' }
        ]
    }
};

// Data for grade comparisons across competencies
const gradeComparisons = {
    // ... (Existing gradeComparisons remains here) ...
};

// Data for competencies and the grades they apply to
const competencyData = {
    // ... (Existing competencyData remains here) ...
};

// Data for skills and their initial ratings, keyed by the full competency text
const skillRatingsData = {
    // ... (Existing skillRatingsData remains here) ...
};

// Data for Evidence and Growth Actions, keyed by the full competency text
const competencyDetailsData = {
    // ... (Existing competencyDetailsData remains here) ...
};

// --- NEW DATA FOR SKILLS DASHBOARD ---
// Dummy data for other BAs
const dummyBaSkills = [
    { name: 'Alex Johnson', grade: 'Junior Business Analyst', skill: 'Backlog Management', rating: 'Proficient', framework: 'Reqs & Traceability' },
    { name: 'Alex Johnson', grade: 'Junior Business Analyst', skill: 'Feasibility Studies', rating: 'Learning', framework: 'Analysis & Feasibility' },
    { name: 'Chris Evans', grade: 'Business Analyst', skill: 'Technical Concepts', rating: 'Expert', framework: 'Developing Your Skills' },
    { name: 'Chris Evans', grade: 'Business Analyst', skill: 'Communication', rating: 'Proficient', framework: 'Working Together' },
    { name: 'Sarah Lee', grade: 'Graduate Business Analyst', skill: 'Process Mapping', rating: 'Learning', framework: 'Analysis & Feasibility' },
];

// Function to consolidate Natalie's data into the dashboard format
const consolidateSkillsData = (natalieSkills) => {
    let consolidatedData = [];
    
    // Add Natalie's data
    for (const competencyText in natalieSkills) {
        const skills = natalieSkills[competencyText];
        for (const skillName in skills) {
            consolidatedData.push({
                name: 'Natalie (Me)',
                grade: 'Graduate Business Analyst', // Hardcoded as per current scope
                skill: skillName,
                rating: skills[skillName],
                framework: 'Graduate'
            });
        }
    }
    
    // Add dummy data
    consolidatedData = consolidatedData.concat(dummyBaSkills);
    return consolidatedData;
};

// Global consolidated list of all skills
const allBAsSkills = consolidateSkillsData(skillRatingsData);

// Function to update framework titles dynamically
function updateFrameworkTitles(selectedFramework) {
    const titleMap = {
        'graduate-ba': 'Graduate Business Analyst',
        'junior-ba': 'Junior Business Analyst',
        'ba': 'Business Analyst',
        'senior-ba': 'Senior Business Analyst',
        'lead-ba': 'Lead Business Analyst',
        'principal-ba': 'Principal Business Analyst',
        'capability-lead': 'Capability Lead - Business Analysis'
    };
    
    const frameworkMap = {
        'graduate-ba': 'graduate-ba-framework',
        'junior-ba': 'junior-ba-framework',
        'ba': 'ba-framework',
        'senior-ba': 'senior-framework',
        'lead-ba': 'lead-framework',
        'principal-ba': 'principal-framework',
        'capability-lead': 'capability-framework'
    };
    
    const levelTitle = titleMap[selectedFramework];
    const frameworkId = frameworkMap[selectedFramework];
    
    if (levelTitle && frameworkId) {
        const framework = document.getElementById(frameworkId);
        if (framework) {
            // Update the framework level description within the specific framework
            const descriptionElement = framework.querySelector('.framework-level-description');
            if (descriptionElement) {
                descriptionElement.textContent = `Celebrating your development as a ${levelTitle}`;
            }
        }
    }
}


// Global code start
document.addEventListener('DOMContentLoaded', () => {
    // ... (Existing DOM element selections) ...
    const dropdown = document.getElementById('pathway-dropdown');
    const initialMessage = document.getElementById('initial-message');
    const graduateBAFramework = document.getElementById('graduate-ba-framework');

    const guidanceModal = document.getElementById('guidance-modal');
    const guidanceCloseButton = guidanceModal ? guidanceModal.querySelector('.close-button') : null;
    const compareModal = document.getElementById('compare-modal');
    const compareCloseButton = compareModal ? compareModal.querySelector('.close-button') : null;
    const updateScoreModal = document.getElementById('update-score-modal');
    const updateScoreCloseButton = updateScoreModal ? updateScoreModal.querySelector('.close-button') : null;
    const editEvidenceModal = document.getElementById('edit-evidence-modal');
    const editEvidenceCloseButton = editEvidenceModal ? editEvidenceModal.querySelector('.close-button') : null;
    const editGrowthActionsModal = document.getElementById('edit-growth-actions-modal');
    const editGrowthActionsCloseButton = editGrowthActionsModal ? editGrowthActionsModal.querySelector('.close-button') : null;
    
    const actionDropdowns = document.querySelectorAll('.actions-dropdown');
    const saveSkillsButton = document.getElementById('save-skills-button');
    const saveEvidenceButton = document.getElementById('save-evidence-button');
    const saveGrowthButton = document.getElementById('save-growth-button');
    const addActionButton = document.getElementById('add-action-button');
    const newActionInput = document.getElementById('new-action-input');
    const actionsListContainer = document.getElementById('actions-list');
    
    // NEW SKILLS DASHBOARD ELEMENTS
    const skillsDashboardContainer = document.getElementById('skills-dashboard');
    const nameSearchInput = document.getElementById('name-search');
    const gradeFilterDropdown = document.getElementById('grade-filter');
    const skillFilterDropdown = document.getElementById('skill-filter');
    const ratingFilterDropdown = document.getElementById('rating-filter');
    const exportButton = document.getElementById('export-button');


    // 1. Initial Load and Dropdown Setup
    const populateSkillFilters = () => {
        const uniqueSkills = [...new Set(allBAsSkills.map(item => item.skill))].sort();
        uniqueSkills.forEach(skill => {
            const option = document.createElement('option');
            option.value = skill;
            option.textContent = skill;
            skillFilterDropdown.appendChild(option);
        });
    };

    const createSkillBadge = (rating) => {
        return `<span class="skill-rating rating-${rating.toLowerCase().replace(/\s/g, '-')}">${rating}</span>`;
    };

    const renderSkillsDashboard = (skills) => {
        if (!skillsDashboardContainer) return; // Exit if not on skills page

        if (skills.length === 0) {
            skillsDashboardContainer.innerHTML = '<p class="initial-message" style="color: #fff;">No results match your current filters.</p>';
            return;
        }

        let tableHTML = `<table class="dashboard-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Grade</th>
                                    <th>Skill</th>
                                    <th>Rating</th>
                                </tr>
                            </thead>
                            <tbody>`;

        skills.forEach(item => {
            tableHTML += `<tr>
                            <td>${item.name}</td>
                            <td>${item.grade}</td>
                            <td>${item.skill}</td>
                            <td>${createSkillBadge(item.rating)}</td>
                          </tr>`;
        });

        tableHTML += `</tbody></table>`;
        skillsDashboardContainer.innerHTML = tableHTML;
    };

    // 2. Filtering Logic
    const applyFilters = () => {
        let filteredSkills = allBAsSkills.filter(item => {
            const nameMatch = nameSearchInput.value ? item.name.toLowerCase().includes(nameSearchInput.value.toLowerCase()) : true;
            const gradeMatch = gradeFilterDropdown.value ? item.grade === gradeFilterDropdown.value : true;
            const skillMatch = skillFilterDropdown.value ? item.skill === skillFilterDropdown.value : true;
            const ratingMatch = ratingFilterDropdown.value ? item.rating === ratingFilterDropdown.value : true;
            
            return nameMatch && gradeMatch && skillMatch && ratingMatch;
        });

        renderSkillsDashboard(filteredSkills);
    };

    // --- Wire up Filters ---
    if (skillsDashboardContainer) {
        populateSkillFilters();
        renderSkillsDashboard(allBAsSkills); // Render all skills on initial load
        
        nameSearchInput.addEventListener('input', applyFilters);
        gradeFilterDropdown.addEventListener('change', applyFilters);
        skillFilterDropdown.addEventListener('change', applyFilters);
        ratingFilterDropdown.addEventListener('change', applyFilters);
    }
    
    // --- Export Button Functionality ---
    if (exportButton) {
        exportButton.addEventListener('click', () => {
            window.print();
        });
    }

    // Handle initial pathway dropdown visibility
    dropdown.addEventListener('change', () => {
        const selectedValue = dropdown.value;
        const exportBtn = document.getElementById('export-pdf-btn');
        
        if (initialMessage) {
            initialMessage.classList.add('hidden');
        }
        
        // Hide all frameworks
        document.querySelectorAll('.framework-content').forEach(section => {
            section.classList.add('hidden');
        });
        
        // Show export button when any framework is selected
        if (selectedValue && exportBtn) {
            exportBtn.classList.remove('hidden');
        }
        
        // Show the selected framework
        const frameworkMap = {
            'graduate-ba': 'graduate-ba-framework',
            'junior-ba': 'junior-ba-framework',
            'ba': 'ba-framework',
            'senior-ba': 'senior-framework',
            'lead-ba': 'lead-framework',
            'principal-ba': 'principal-framework',
            'capability-lead': 'capability-framework'
        };
        
        const frameworkId = frameworkMap[selectedValue];
        
        if (frameworkId) {
            const framework = document.getElementById(frameworkId);
            
            if (framework) {
                framework.classList.remove('hidden');
                
                // Update dynamic titles for the selected framework
                updateFrameworkTitles(selectedValue);
                // Load competencies for this framework
                loadCompetenciesForFramework(selectedValue);
                
                // Rebuild search index after framework is loaded
                setTimeout(() => {
                    if (window.frameworkSearch) {
                        window.frameworkSearch.buildSearchIndex();
                    }
                }, 100);
            }
        }
    });

    // Load competencies for a specific framework
    function loadCompetenciesForFramework(roleValue) {
        const areas = getAreasForRole(roleValue);
        areas.forEach(areaId => {
            const competencies = getCompetenciesFromStorage(areaId) || [];
            competencies.forEach(competency => {
                // Recreate the competency row in the UI
                addCompetencyToDOM(competency, getCategoryForArea(areaId), areaId);
            });
        });
        
        // Special handling for Junior framework - populate missing competencies
        if (roleValue === 'junior-ba') {
            setTimeout(() => {
                populateJuniorCompetencies();
            }, 50);
        }
        
        // Update competency counts for all categories
        updateAllCategoryCounts();
    }

    // Helper function to get competencies from storage for a specific area
    function getCompetenciesFromStorage(areaId) {
        try {
            const saved = localStorage.getItem('competencyEditorData');
            if (!saved) return [];
            
            const data = JSON.parse(saved);
            const competencies = [];
            
            // Filter competencies that belong to this area
            Object.keys(data).forEach(competencyId => {
                const competency = data[competencyId];
                if (competency && competency.area === areaId) {
                    competencies.push(competency);
                }
            });
            
            return competencies;
        } catch (error) {
            console.error('Error loading competencies from storage:', error);
            return [];
        }
    }
    
    function updateAllCategoryCounts() {
        const categories = ['developing-skills', 'working-together', 'delivering-clients'];
        categories.forEach(category => {
            updateCategoryCompetencyCount(category);
        });
    }

    // Check if any framework is visible on page load and show export button
    function checkInitialFrameworkState() {
        const exportBtn = document.getElementById('export-pdf-btn');
        const dropdown = document.getElementById('pathway-dropdown');
        
        // Check if any framework is currently visible
        const visibleFramework = document.querySelector('.framework-content:not(.hidden)');
        
        if (visibleFramework && exportBtn) {
            exportBtn.classList.remove('hidden');
            
            // Set the dropdown to match the visible framework
            const frameworkId = visibleFramework.id;
            const frameworkToDropdownMap = {
                'graduate-ba-framework': 'graduate-ba',
                'junior-framework': 'junior-ba',
                'ba-framework': 'ba',
                'senior-framework': 'senior-ba',
                'lead-framework': 'lead-ba',
                'principal-framework': 'principal-ba',
                'capability-framework': 'capability-lead'
            };
            
            const dropdownValue = frameworkToDropdownMap[frameworkId];
            if (dropdownValue && dropdown) {
                dropdown.value = dropdownValue;
            }
        }
    }

    // Call the check function on page load
    checkInitialFrameworkState();

    // ... (rest of your existing logic for Modals and FindRowByCompetency, which remains the same) ...


    // Helper function to find the correct row based on a unique text content
    const findRowByCompetency = (competencyText) => {
        const allCompetencyCells = document.querySelectorAll('.competency-text');
        for (const cell of allCompetencyCells) {
            if (cell.textContent.trim() === competencyText) {
                return cell.closest('tr');
            }
        }
        return null;
    };

    // Handle saving skills from the modal
    saveSkillsButton.addEventListener('click', () => {
        const competencyText = updateScoreModal.querySelector('#update-score-competency-name').textContent.trim();
        const skillsListContainer = document.getElementById('skills-list');
        const associatedSkills = skillRatingsData[competencyText];

        const selects = skillsListContainer.querySelectorAll('.skill-rating-select');
        selects.forEach(select => {
            const skillName = select.getAttribute('data-skill');
            const newRating = select.value;
            associatedSkills[skillName] = newRating;
        });

        // Find the correct row to update
        const tableRow = findRowByCompetency(competencyText);
        const skillsCell = tableRow.querySelector('.skills-cell');
        
        // Update the table on the main page
        skillsCell.innerHTML = '';
        for (const skill in associatedSkills) {
            const p = document.createElement('p');
            p.innerHTML = `${skill}: `;
            
            const span = document.createElement('span');
            span.className = `skill-rating rating-${associatedSkills[skill].toLowerCase().replace(/\s/g, '-')}`;
            span.textContent = associatedSkills[skill];
            span.setAttribute('data-rating', associatedSkills[skill]);
            span.setAttribute('data-skill', skill);
            
            p.appendChild(span);
            skillsCell.appendChild(p);
        }

        updateScoreModal.classList.add('hidden');
        renderSkillsDashboard(allBAsSkills); // UPDATE THE DASHBOARD AFTER SAVE
    });

    // Handle saving evidence from the modal
    saveEvidenceButton.addEventListener('click', () => {
        const competencyText = editEvidenceModal.querySelector('#evidence-competency-name').textContent.trim();
        const evidenceText = editEvidenceModal.querySelector('#evidence-text').value;
        const evidenceLink = editEvidenceModal.querySelector('#evidence-link').value;
        
        if (!competencyDetailsData[competencyText]) {
            competencyDetailsData[competencyText] = {};
        }
        competencyDetailsData[competencyText].evidence = evidenceText;
        competencyDetailsData[competencyText].link = evidenceLink;
        
        const rowToUpdate = findRowByCompetency(competencyText);
        const evidenceCell = rowToUpdate.querySelector('.evidence-cell');
        
        let cellContent = evidenceText;
        if (evidenceLink) {
            cellContent += ` <a href="${evidenceLink}" target="_blank" class="file-link">📁</a>`;
        }
        evidenceCell.innerHTML = cellContent;

        editEvidenceModal.classList.add('hidden');
    });
    
    // Handle adding new growth actions
    addActionButton.addEventListener('click', () => {
        const newActionInput = document.getElementById('new-action-input');
        const actionsListContainer = document.getElementById('actions-list');
        const newActionText = newActionInput.value.trim();
        const competencyText = editGrowthActionsModal.querySelector('#growth-competency-name').textContent.trim();
        const actions = competencyDetailsData[competencyText].growthActions || [];

        if (newActionText) {
            const newAction = { text: newActionText, status: 'Not Started' };
            actions.push(newAction);
            
            // Function to render the actions list
            const renderActions = (actionsToRender) => {
                actionsListContainer.innerHTML = ''; // Clear existing list
                actionsToRender.forEach((action, index) => {
                    const actionItem = document.createElement('div');
                    actionItem.className = 'action-item';
                    actionItem.innerHTML = `
                        <p>${action.text}</p>
                        <div class="action-controls">
                            <select class="action-status-select">
                                <option value="Not Started">Not Started</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Done">Done</option>
                            </select>
                            <button class="remove-button" data-index="${index}">&times;</button>
                        </div>
                    `;
                    actionItem.querySelector('.action-status-select').value = action.status;
                    actionsListContainer.appendChild(actionItem);
                });
            };
            
            renderActions(actions);
            newActionInput.value = '';
        }
    });

    // Handle saving growth actions from the modal
    saveGrowthButton.addEventListener('click', () => {
        const competencyText = editGrowthActionsModal.querySelector('#growth-competency-name').textContent.trim();
        const actionsListContainer = document.getElementById('actions-list');
        const newActions = [];

        const actionItems = actionsListContainer.querySelectorAll('.action-item');
        actionItems.forEach(item => {
            const text = item.querySelector('p').textContent.trim();
            const status = item.querySelector('.action-status-select').value;
            newActions.push({ text, status });
        });

        if (!competencyDetailsData[competencyText]) {
            competencyDetailsData[competencyText] = {};
        }
        competencyDetailsData[competencyText].growthActions = newActions;

        const rowToUpdate = findRowByCompetency(competencyText);
        const growthActionsCell = rowToUpdate.querySelector('.growth-actions-cell');

        let cellContent = '';
        newActions.forEach(action => {
            cellContent += `<p>${action.text} (<span class="status-${action.status.replace(/\s+/g, '-').toLowerCase()}">${action.status}</span>)</p>`;
        });
        growthActionsCell.innerHTML = cellContent;

        editGrowthActionsModal.classList.add('hidden');
    });

    // Close Modals
    if (guidanceCloseButton) {
        guidanceCloseButton.addEventListener('click', () => {
            closeUserModals();
        });
    }

    if (compareCloseButton) {
        compareCloseButton.addEventListener('click', () => {
            compareModal.classList.add('hidden');
        });
    }

    if (updateScoreCloseButton) {
        updateScoreCloseButton.addEventListener('click', () => {
            updateScoreModal.classList.add('hidden');
        });
    }
    
    if (editEvidenceCloseButton) {
        editEvidenceCloseButton.addEventListener('click', () => {
            editEvidenceModal.classList.add('hidden');
        });
    }

    if (editGrowthActionsCloseButton) {
        editGrowthActionsCloseButton.addEventListener('click', () => {
            editGrowthActionsModal.classList.add('hidden');
        });
    }

    // Close modals by clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === guidanceModal) {
            guidanceModal.classList.add('hidden');
        }
        if (event.target === compareModal) {
            compareModal.classList.add('hidden');
        }
        if (event.target === updateScoreModal) {
            updateScoreModal.classList.add('hidden');
        }
        if (event.target === editEvidenceModal) {
            editEvidenceModal.classList.add('hidden');
        }
        if (event.target === editGrowthActionsModal) {
            editGrowthActionsModal.classList.add('hidden');
        }
    });

    // Handle removing an action from the growth actions modal
    actionsListContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-button')) {
            const actionItem = e.target.closest('.action-item');
            actionItem.remove();
        }
    });

});

// ========================================
// ENHANCED FRAMEWORKS PAGE FUNCTIONALITY
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize enhanced functionality
    initializeFrameworksPage();
    initializeInteractiveElements();
    updateProgressStats();
    
    // Initialize competency counts
    updateCategoryCompetencyCount('developing-skills');
    updateCategoryCompetencyCount('working-together');
    updateCategoryCompetencyCount('delivering-clients');
    
    // Initialize admin functionality with a slight delay to ensure DOM is ready
    setTimeout(() => {
        initializeAdminFunctionality();
        loadSavedCompetencyData();
        loadSavedAreaData();
        initializeUserFunctionality();
        loadSavedUserData();
        initializeAreaToggleFunctionality();
        populateJuniorCompetencies(); // Add missing junior competencies
        
        // Rebuild search index after all competencies are loaded
        setTimeout(() => {
            if (window.frameworkSearch) {
                window.frameworkSearch.buildSearchIndex();
            }
        }, 200);
    }, 100);
});

function initializeFrameworksPage() {
    // Category toggle functionality
    const categoryHeaders = document.querySelectorAll('.category-header');
    categoryHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const category = header.closest('.competency-category');
            const content = category.querySelector('.category-content');
            const toggle = header.querySelector('.category-toggle i');
            
            if (content.style.display === 'none') {
                content.style.display = 'block';
                toggle.style.transform = 'rotate(180deg)';
            } else {
                content.style.display = 'none';
                toggle.style.transform = 'rotate(0deg)';
            }
        });
    });

    // Actions menu functionality
    const actionButtons = document.querySelectorAll('.actions-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const dropdown = button.nextElementSibling;
            
            // Close all other dropdowns
            document.querySelectorAll('.actions-dropdown').forEach(d => {
                if (d !== dropdown) d.classList.remove('show');
            });
            
            dropdown.classList.toggle('show');
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
        document.querySelectorAll('.actions-dropdown').forEach(dropdown => {
            dropdown.classList.remove('show');
        });
    });

    // Action item clicks
    const actionItems = document.querySelectorAll('.action-item');
    actionItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const action = item.dataset.action;
            const row = item.closest('.competency-row');
            const competencyId = row.dataset.competency;
            
            handleActionClick(action, competencyId, row);
        });
    });

    // Evidence and growth action placeholders
    const evidencePlaceholders = document.querySelectorAll('.evidence-placeholder');
    evidencePlaceholders.forEach((placeholder, index) => {
        placeholder.addEventListener('click', () => {
            const row = placeholder.closest('.competency-row');
            const competencyId = row.dataset.competency;
            handleActionClick('edit-evidence', competencyId, row);
        });
    });

    const growthPlaceholders = document.querySelectorAll('.actions-placeholder');
    growthPlaceholders.forEach((placeholder, index) => {
        placeholder.addEventListener('click', () => {
            const row = placeholder.closest('.competency-row');
            const competencyId = row.dataset.competency;
            handleActionClick('edit-growth', competencyId, row);
        });
    });
}

function initializeInteractiveElements() {
    // Animate stats on page load
    setTimeout(() => {
        animateProgressStats();
    }, 500);

    // Removed hover effects that cause text movement

    // Skill rating hover effects
    const skillRatings = document.querySelectorAll('.skill-rating');
    skillRatings.forEach(rating => {
        rating.addEventListener('mouseenter', () => {
            rating.style.transform = 'scale(1.05)';
            rating.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
        });
        
        rating.addEventListener('mouseleave', () => {
            rating.style.transform = 'scale(1)';
            rating.style.boxShadow = 'none';
        });
    });
}

function handleActionClick(action, competencyId, row) {
    const competencyName = row.querySelector('.competency-summary h4').textContent;
    
    switch(action) {
        case 'guidance':
            showGuidanceModal(competencyName);
            break;
        case 'compare':
            showCompareModal(competencyName);
            break;
        case 'update-score':
            showUpdateScoreModal(competencyName);
            break;
        case 'edit-evidence':
            showEditEvidenceModal(competencyName);
            break;
        case 'edit-growth':
            showEditGrowthModal(competencyName);
            break;
    }
}

function updateProgressStats() {
    // Count competencies with evidence
    let competenciesWithEvidence = 0;
    const rows = document.querySelectorAll('.competency-row');
    rows.forEach(row => {
        const evidenceCell = row.querySelector('.evidence-cell');
        if (evidenceCell && evidenceCell.textContent.trim() !== '') {
            competenciesWithEvidence++;
        }
    });
    
    // Count total growth actions recorded
    let totalGrowthActions = 0;
    if (typeof competencyDetailsData !== 'undefined') {
        Object.values(competencyDetailsData).forEach(details => {
            if (details.actions && Array.isArray(details.actions)) {
                totalGrowthActions += details.actions.length;
            }
        });
    }
    
    // Count areas being explored (areas with any competencies added)
    const areasWithContent = document.querySelectorAll('.competency-area').length;
    const areasBeingExplored = document.querySelectorAll('.competency-area:has(.competency-row)').length || 
                               Math.min(areasWithContent, rows.length > 0 ? Math.ceil(rows.length / 3) : 0);
    
    // Update the display
    const evidenceEl = document.getElementById('competencies-with-evidence');
    const actionsEl = document.getElementById('total-growth-actions');
    const momentumEl = document.getElementById('learning-momentum');
    const evidenceMotivatorEl = document.getElementById('evidence-motivator');
    const actionsMotivatorEl = document.getElementById('actions-motivator');
    const momentumMotivatorEl = document.getElementById('momentum-motivator');
    
    if (evidenceEl) evidenceEl.textContent = competenciesWithEvidence;
    if (actionsEl) actionsEl.textContent = totalGrowthActions;
    if (momentumEl) momentumEl.textContent = areasBeingExplored;
    
    // Update motivational messages
    if (evidenceMotivatorEl) {
        if (competenciesWithEvidence === 0) {
            evidenceMotivatorEl.textContent = "Start documenting your achievements! 🌟";
        } else if (competenciesWithEvidence < 3) {
            evidenceMotivatorEl.textContent = `Great start! Keep building your portfolio! 📈`;
        } else if (competenciesWithEvidence < 5) {
            evidenceMotivatorEl.textContent = `Amazing progress! You're building strong evidence! 🎯`;
        } else {
            evidenceMotivatorEl.textContent = `Outstanding! Your portfolio is impressive! 🏆`;
        }
    }
    
    if (actionsMotivatorEl) {
        if (totalGrowthActions === 0) {
            actionsMotivatorEl.textContent = "Plan your next steps! 🚀";
        } else if (totalGrowthActions < 3) {
            actionsMotivatorEl.textContent = `Great planning! Keep setting goals! 🎯`;
        } else if (totalGrowthActions < 6) {
            actionsMotivatorEl.textContent = `Fantastic dedication to growth! 💪`;
        } else {
            actionsMotivatorEl.textContent = `Incredible commitment to development! 🌟`;
        }
    }
    
    if (momentumMotivatorEl) {
        if (areasBeingExplored === 0) {
            momentumMotivatorEl.textContent = "Every step counts! 💪";
        } else if (areasBeingExplored < 3) {
            momentumMotivatorEl.textContent = `Building momentum! Keep exploring! 🚀`;
        } else if (areasBeingExplored < 5) {
            momentumMotivatorEl.textContent = `Excellent breadth of development! 🌟`;
        } else {
            momentumMotivatorEl.textContent = `Comprehensive growth journey! Amazing! 🏆`;
        }
    }
}

function animateProgressStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const finalValue = stat.textContent;
        const isPercentage = finalValue.includes('%');
        const numericValue = parseInt(finalValue);
        
        let currentValue = 0;
        const increment = Math.ceil(numericValue / 30); // 30 steps
        
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= numericValue) {
                currentValue = numericValue;
                clearInterval(timer);
            }
            
            stat.textContent = currentValue + (isPercentage ? '%' : '');
        }, 50);
    });
}

// Enhanced modal functions (reusing existing modal infrastructure)
function showGuidanceModal(competencyName) {
    console.log('showGuidanceModal called with:', competencyName);
    
    // Use existing guidance modal functionality
    const modal = document.getElementById('guidance-modal');
    const nameSpan = document.getElementById('guidance-competency-name');
    
    console.log('Modal element:', modal);
    console.log('Name span element:', nameSpan);
    
    if (!modal) {
        console.error('Guidance modal not found');
        return;
    }
    
    nameSpan.textContent = competencyName;
    
    // Populate modal with guidance data if available
    if (guidanceData[competencyName]) {
        const data = guidanceData[competencyName];
        
        // Update champion information
        if (data.champion) {
            document.getElementById('champion-name').textContent = data.champion.name;
            document.getElementById('champion-role').textContent = data.champion.role;
            
            const championImage = document.getElementById('champion-image');
            // Only set image if the file exists, otherwise hide it
            championImage.style.display = 'none'; // Hide by default
            
            document.getElementById('champion-email').href = `mailto:${data.champion.contact}`;
        }
        
        // Update examples content
        const examplesContent = document.getElementById('examples-content');
        if (data.keySkills && data.keySkills.length > 0) {
            examplesContent.innerHTML = `
                <div class="skills-list">
                    <h5>Key Skills:</h5>
                    <ul>
                        ${data.keySkills.map(skill => `<li>${skill}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        // Add description if available
        if (data.description) {
            const descriptionDiv = document.createElement('div');
            descriptionDiv.className = 'competency-description';
            descriptionDiv.innerHTML = `<p><strong>Overview:</strong> ${data.description}</p>`;
            examplesContent.insertBefore(descriptionDiv, examplesContent.firstChild);
        }
    }
    
    // FORCE OVERRIDE the CSS .hidden class
    modal.classList.remove('hidden');
    modal.className = modal.className.replace('hidden', ''); // Double-ensure removal
    
    // Force display with multiple approaches
    modal.style.setProperty('display', 'flex', 'important');
    modal.style.display = 'flex';
    modal.removeAttribute('hidden');
    
    // Set all positioning styles forcefully
    modal.style.setProperty('position', 'fixed', 'important');
    modal.style.setProperty('top', '0', 'important');
    modal.style.setProperty('left', '0', 'important');
    modal.style.setProperty('width', '100%', 'important');
    modal.style.setProperty('height', '100%', 'important');
    modal.style.setProperty('background-color', 'rgba(0, 0, 0, 0.5)', 'important');
    modal.style.setProperty('z-index', '99999', 'important');
    modal.style.setProperty('visibility', 'visible', 'important');
    
    console.log('FORCED modal visibility. Computed style:', window.getComputedStyle(modal).display);
    console.log('Modal classList after removal:', modal.classList.toString());
    console.log('Modal style.display:', modal.style.display);
    
    // Add enhanced animation
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    setTimeout(() => {
        modal.style.transition = 'all 0.3s ease';
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
        console.log('Animation complete. Final opacity:', modal.style.opacity);
    }, 10);
}

function showCompareModal(competencyName) {
    const modal = document.getElementById('compare-modal');
    const nameSpan = document.getElementById('competency-name');
    
    nameSpan.textContent = competencyName;
    modal.classList.remove('hidden');
    
    // Add enhanced animation
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    setTimeout(() => {
        modal.style.transition = 'all 0.3s ease';
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
    }, 10);
}

function showUpdateScoreModal(competencyName) {
    const modal = document.getElementById('update-score-modal');
    const nameSpan = document.getElementById('update-score-competency-name');
    
    nameSpan.textContent = competencyName;
    modal.classList.remove('hidden');
    
    // Add enhanced animation
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    setTimeout(() => {
        modal.style.transition = 'all 0.3s ease';
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
    }, 10);
}

function showEditEvidenceModal(competencyName) {
    const modal = document.getElementById('edit-evidence-modal');
    const nameSpan = document.getElementById('evidence-competency-name');
    
    nameSpan.textContent = competencyName;
    modal.classList.remove('hidden');
    
    // Add enhanced animation
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    setTimeout(() => {
        modal.style.transition = 'all 0.3s ease';
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
    }, 10);
}

function showEditGrowthModal(competencyName) {
    const modal = document.getElementById('edit-growth-actions-modal');
    const nameSpan = document.getElementById('growth-competency-name');
    
    nameSpan.textContent = competencyName;
    modal.classList.remove('hidden');
    
    // Add enhanced animation
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    setTimeout(() => {
        modal.style.transition = 'all 0.3s ease';
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
    }, 10);
}

// === FRAMEWORKS PAGE FUNCTIONALITY ===

function initializeEnhancedInteractions() {
    // Add smooth scroll behavior for any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Enhanced dropdown interactions
    const dropdownEnhanced = document.getElementById('pathway-dropdown');
    if (dropdownEnhanced) {
        dropdownEnhanced.addEventListener('change', function() {
            // Add loading state
            this.style.opacity = '0.7';
            this.disabled = true;
            
            // Simulate loading and re-enable
            setTimeout(() => {
                this.style.opacity = '1';
                this.disabled = false;
                
                // Framework switching is handled by the main event listener
                // This just provides visual loading feedback
            }, 500);
        });

        // Add focus enhancement
        dropdownEnhanced.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });

        dropdownEnhanced.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    }

    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Escape key to close any open modals
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal-overlay:not(.hidden)');
            if (openModal) {
                openModal.classList.add('hidden');
            }
        }
    });
}

function initializeProgressCards() {
    const progressCards = document.querySelectorAll('.progress-card');
    
    progressCards.forEach((card, index) => {
        // Add staggered animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
        
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
        });
    });
}

function initializeCategoryToggles() {
    const categoryHeaders = document.querySelectorAll('.category-header');
    
    categoryHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const toggleIcon = this.querySelector('.category-toggle');
            
            if (content && content.classList.contains('category-content')) {
                // Toggle content visibility
                content.classList.toggle('collapsed');
                
                // Update toggle icon
                if (toggleIcon) {
                    toggleIcon.classList.toggle('collapsed');
                }
                
                // Add animation
                if (content.classList.contains('collapsed')) {
                    content.style.maxHeight = '0';
                    content.style.opacity = '0';
                } else {
                    content.style.maxHeight = content.scrollHeight + 'px';
                    content.style.opacity = '1';
                }
            }
        });
    });
}

function initializeCompetencyInteractions() {
    const competencyRows = document.querySelectorAll('.competency-table tbody tr');
    
    competencyRows.forEach(row => {
        // Add click to expand functionality
        const competencyCell = row.querySelector('.competency-text');
        if (competencyCell) {
            competencyCell.addEventListener('click', function() {
                row.classList.toggle('expanded');
                
                // Add visual feedback
                if (row.classList.contains('expanded')) {
                    row.style.backgroundColor = 'rgba(74, 144, 226, 0.05)';
                } else {
                    row.style.backgroundColor = '';
                }
            });
        }
        
        // Add hover effects
        row.addEventListener('mouseenter', function() {
            if (!this.classList.contains('expanded')) {
                this.style.backgroundColor = 'rgba(0, 0, 0, 0.02)';
            }
        });
        
        row.addEventListener('mouseleave', function() {
            if (!this.classList.contains('expanded')) {
                this.style.backgroundColor = '';
            }
        });
    });
}

function initializeActionDropdowns() {
    const actionDropdowns = document.querySelectorAll('.actions-dropdown');
    
    actionDropdowns.forEach(dropdown => {
        dropdown.addEventListener('change', function() {
            const selectedValue = this.value;
            const row = this.closest('tr');
            const competencyText = row.querySelector('.competency-text').textContent.trim();
            
            // Reset dropdown to default
            this.selectedIndex = 0;
            
            // Handle different actions
            switch(selectedValue) {
                case 'guidance':
                    showGuidanceModal(competencyText);
                    break;
                case 'compare':
                    showCompareModal(competencyText);
                    break;
                case 'update-score':
                    showSkillsModal(competencyText);
                    break;
                case 'edit-evidence':
                    showEditEvidenceModal(competencyText);
                    break;
                case 'edit-growth':
                    showEditGrowthModal(competencyText);
                    break;
                default:
                    // Unknown action
            }
        });
    });
}

function initializeExportButton() {
    const exportButton = document.getElementById('export-button');
    if (exportButton) {
        exportButton.addEventListener('click', function() {
            // Simple print functionality
            window.print();
        });
    }
}

// Utility function to animate skill ratings
function animateSkillRating(element) {
    element.style.opacity = '0';
    element.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        element.style.transition = 'all 0.3s ease';
        element.style.opacity = '1';
        element.style.transform = 'scale(1)';
    }, 50);
}

// Enhanced modal functions with better animations
function showGuidanceModalEnhanced(competencyText) {
    console.log('Showing guidance for:', competencyText);
    
    const modal = document.getElementById('guidance-modal');
    if (!modal) {
        console.error('Guidance modal not found');
        return;
    }
    
    // Show modal with enhanced animation
    modal.classList.remove('hidden');
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    
    requestAnimationFrame(() => {
        modal.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
    });
    
    // Update modal content if guidance data exists
    if (typeof guidanceData !== 'undefined' && guidanceData[competencyText]) {
        // Update modal with specific guidance
    }
}

function showCompareModalEnhanced(competencyText) {
    
    const modal = document.getElementById('compare-modal');
    if (!modal) {
        console.error('Compare modal not found');
        return;
    }
    
    // Show modal with enhanced animation
    modal.classList.remove('hidden');
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    
    requestAnimationFrame(() => {
        modal.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
    });
}

function showSkillsModalEnhanced(competencyText) {
    
    const modal = document.getElementById('skills-modal');
    if (!modal) {
        console.error('Skills modal not found');
        return;
    }
    
    // Show modal with enhanced animation
    modal.classList.remove('hidden');
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    
    requestAnimationFrame(() => {
        modal.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
    });
}

function showEditEvidenceModalEnhanced(competencyText) {
    
    const modal = document.getElementById('edit-evidence-modal');
    if (!modal) {
        console.error('Evidence modal not found');
        return;
    }
    
    // Show modal with enhanced animation
    modal.classList.remove('hidden');
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    
    requestAnimationFrame(() => {
        modal.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
    });
}

function showEditGrowthModalEnhanced(competencyText) {
    
    const modal = document.getElementById('edit-growth-actions-modal');
    if (!modal) {
        console.error('Growth actions modal not found');
        return;
    }
    
    // Show modal with enhanced animation
    modal.classList.remove('hidden');
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    
    requestAnimationFrame(() => {
        modal.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
    });
}

// ========================================
// ADMIN FUNCTIONALITY
// ========================================

// Competency data storage for admin edits
let competencyEditorData = {
    'requirements-elicitation': {
        title: 'Foundational Requirements Elicitation',
        excerpt: 'Learning to use basic elicitation techniques and understand requirements types...',
        description: 'You are learning to use foundational requirements elicitation techniques, such as conducting one-on-one interviews and observing workshops led by BAs. You are starting to understand the difference between functional and non-functional requirements and how feedback from user-centred design activities (like usability testing) informs your work.',
        skills: [
            { name: 'Requirements Elicitation', rating: 'Learning' },
            { name: 'Functional & Non-Functional Requirements', rating: 'Learning' },
            { name: 'Design Feedback Integration', rating: 'Learning' }
        ]
    },
    'backlog-management': {
        title: 'Basic Backlog Management',
        excerpt: 'Learning to organize and prioritize requirements in a structured backlog...',
        description: 'You are learning to organize requirements into a structured backlog, understand basic prioritization techniques (such as MoSCoW), and maintain traceability between requirements and their sources. You work with senior BAs to understand how business value influences priority decisions.',
        skills: [
            { name: 'Backlog Organization', rating: 'Learning' },
            { name: 'Prioritization Techniques', rating: 'Learning' },
            { name: 'Requirements Traceability', rating: 'Learning' }
        ]
    },
    'documentation-standards': {
        title: 'Documentation Standards',
        excerpt: 'Learning to create clear, consistent documentation following organizational standards...',
        description: 'You are learning to document requirements clearly and consistently, following organizational templates and standards. You understand the importance of version control and can maintain simple traceability matrices to track requirement changes and their impact.',
        skills: [
            { name: 'Requirements Documentation', rating: 'Learning' },
            { name: 'Version Control', rating: 'Learning' },
            { name: 'Traceability Matrices', rating: 'Learning' }
        ]
    },
    'stakeholder-identification': {
        title: 'Basic Stakeholder Identification',
        excerpt: 'Learning to identify and categorize key stakeholders for business analysis activities...',
        description: 'You are learning to identify key stakeholders for projects and understand their roles and interests. You can create basic stakeholder maps and understand the difference between primary and secondary stakeholders. You participate in stakeholder meetings and observe how senior BAs manage different stakeholder needs.',
        skills: [
            { name: 'Stakeholder Mapping', rating: 'Learning' },
            { name: 'Stakeholder Analysis', rating: 'Learning' },
            { name: 'Meeting Participation', rating: 'Developing' }
        ]
    },
    'communication-skills': {
        title: 'Professional Communication',
        excerpt: 'Developing clear written and verbal communication skills for business analysis...',
        description: 'You are developing clear written and verbal communication skills. You can write professional emails, create basic presentations, and participate confidently in meetings. You are learning to adapt your communication style for different audiences and understand the importance of active listening in stakeholder interactions.',
        skills: [
            { name: 'Written Communication', rating: 'Developing' },
            { name: 'Presentation Skills', rating: 'Learning' },
            { name: 'Active Listening', rating: 'Developing' }
        ]
    },
    
    // Junior Business Analyst Competencies
    'requirements-elicitation-junior': {
        title: 'Requirements Elicitation',
        description: 'You are learning to elicit requirements using various techniques (e.g., workshops, interviews, process mapping) and understanding their suitability, gathering insights from user-centred design activities to inform requirements, and articulating functional and non-functional requirements while seeking feedback to ensure understanding.',
        skills: [
            { name: 'Requirements Elicitation Techniques', rating: 'Learning' },
            { name: 'Functional & Non-Functional Requirements', rating: 'Learning' },
            { name: 'User-Centred Design Integration', rating: 'Learning' }
        ]
    },
    'backlog-management-junior': {
        title: 'Backlog Management',
        description: 'You collaborate on product backlog management and prioritisation, ensuring appropriate information is available at each stage by asking for feedback. You consider technical design impacts on work organisation, and learn and apply agile documentation practices with guidance.',
        skills: [
            { name: 'Product Backlog Management', rating: 'Learning' },
            { name: 'Prioritisation Techniques', rating: 'Learning' },
            { name: 'Agile Documentation', rating: 'Learning' }
        ]
    },
    'traceability-junior': {
        title: 'Traceability',
        description: 'You are aware of the importance of and are maintaining basic traceability, can discuss potential risks within the team, and advise on requirement or scope changes.',
        skills: [
            { name: 'Basic Traceability', rating: 'Learning' },
            { name: 'Risk Discussion', rating: 'Learning' },
            { name: 'Scope Change Advice', rating: 'Developing' }
        ]
    },
    'analysis-junior': {
        title: 'Analysis',
        description: 'You are developing the ability to extract data insights for problem-solving and process improvement, analyse business requirements to identify gaps and/or ambiguities, and contribute to team discussions with critical thinking and creativity.',
        skills: [
            { name: 'Data Insights Extraction', rating: 'Developing' },
            { name: 'Requirements Gap Analysis', rating: 'Learning' },
            { name: 'Critical Thinking', rating: 'Developing' }
        ]
    },
    'impact-assessment-junior': {
        title: 'Impact Assessment',
        description: 'You are applying your learning foundational impact analysis concepts by contributing to its execution with support. You can critically discus potential impacts of changes on people, processes, and technology.',
        skills: [
            { name: 'Impact Analysis Concepts', rating: 'Learning' },
            { name: 'Change Impact Discussion', rating: 'Developing' },
            { name: 'Process & Technology Impact', rating: 'Learning' }
        ]
    },
    'options-feasibility-junior': {
        title: 'Options and Feasibility',
        description: 'You support feasibility analysis and solution evaluation by gathering information and data, and contribute to decision-making by facilitating conversations and capturing pros and cons.',
        skills: [
            { name: 'Feasibility Analysis Support', rating: 'Learning' },
            { name: 'Solution Evaluation', rating: 'Learning' },
            { name: 'Decision-Making Facilitation', rating: 'Developing' }
        ]
    },
    'technical-concepts-junior': {
        title: 'Technical Concepts',
        description: 'You are learning to grasp and communicate foundational technical concepts to non-technical stakeholders and translate technical jargon.',
        skills: [
            { name: 'Technical Concept Understanding', rating: 'Learning' },
            { name: 'Stakeholder Communication', rating: 'Developing' },
            { name: 'Technical Translation', rating: 'Learning' }
        ]
    },
    'clear-documentation-junior': {
        title: 'Clear Documentation',
        description: 'With guidance, you can create clear documentation for common BA artefacts (e.g., backlogs, process flows) and follow documentation standards and templates, including planning information gathering.',
        skills: [
            { name: 'BA Artefact Documentation', rating: 'Learning' },
            { name: 'Documentation Standards', rating: 'Learning' },
            { name: 'Information Gathering Planning', rating: 'Developing' }
        ]
    },
    'self-learning-junior': {
        title: 'Self Learning',
        description: 'You proactively pursue learning through online courses, reading, and practice to deepen your knowledge of approaches and more advanced business analysis concepts (e.g., workshop facilitation, prototyping). You experiment with BA approaches to improve your work and stay current with industry changes and trends. You understand and act on key growth areas and show initiative in completing tasks independently using learning materials.',
        skills: [
            { name: 'Proactive Learning', rating: 'Developing' },
            { name: 'BA Approach Experimentation', rating: 'Learning' },
            { name: 'Independent Task Completion', rating: 'Developing' }
        ]
    },
    'learning-from-others-junior': {
        title: 'Learning From Others',
        description: 'You regularly participate in internal or external learning activities to absorb best practices. You learn from team discussions, gather insights from internal documentation and peer learning activities.',
        skills: [
            { name: 'Learning Activity Participation', rating: 'Developing' },
            { name: 'Best Practice Absorption', rating: 'Learning' },
            { name: 'Peer Learning', rating: 'Developing' }
        ]
    },
    'teamwork-junior': {
        title: 'Teamwork',
        description: 'You take part in team discussions and shares ideas or insights relevant to tasks. You nurture relationships within your team and are starting to contribute to communities of practice.',
        skills: [
            { name: 'Team Discussion Participation', rating: 'Developing' },
            { name: 'Relationship Building', rating: 'Developing' },
            { name: 'Community of Practice Contribution', rating: 'Learning' }
        ]
    },
    'presenting-multimodal-junior': {
        title: 'Presenting Information (Multi-Modal)',
        description: 'You are learning how to present technical/analysis information in a way which is understandable to a non-technical audience.',
        skills: [
            { name: 'Technical Information Presentation', rating: 'Learning' },
            { name: 'Non-Technical Audience Communication', rating: 'Learning' },
            { name: 'Multi-Modal Presentation', rating: 'Learning' }
        ]
    },
    'knowledge-sharing-junior': {
        title: 'Knowledge Sharing',
        description: 'You actively share knowledge about your area of expertise within the department and are starting to share outside your immediate team. You are beginning to advocate for BA in informal ways, sharing your ideas and working with other areas with a view to fostering collaboration across functions.',
        skills: [
            { name: 'Internal Knowledge Sharing', rating: 'Developing' },
            { name: 'Cross-Team Collaboration', rating: 'Learning' },
            { name: 'BA Advocacy', rating: 'Learning' }
        ]
    },
    'planning-junior': {
        title: 'Planning',
        description: 'You understand how to add value to the client during project phases and play an active supporting role in planning. You successfully estimate tasks with accuracy and deliver on schedule. You collaborate with the delivery team to identify risks that could impact plan execution.',
        skills: [
            { name: 'Client Value Understanding', rating: 'Developing' },
            { name: 'Task Estimation', rating: 'Developing' },
            { name: 'Risk Identification', rating: 'Learning' }
        ]
    },
    'delivery-junior': {
        title: 'Delivery',
        description: 'You are gaining an understanding of the BA\'s role in the full Software Development Lifecycle (SDLC). You are gaining experience with the implementation process and collaborate with developers and other team members to support build activities on your project. You assist in suggesting and reviewing test cases to ensure requirements are met. You can identify and document the impact of change on people, processes, and technology. You collaborate on the production of key artifacts, such as user guides, training materials, and release notes, and work with your team to support users after a launch.',
        skills: [
            { name: 'SDLC Understanding', rating: 'Learning' },
            { name: 'Implementation Support', rating: 'Learning' },
            { name: 'Test Case Review', rating: 'Developing' },
            { name: 'Change Impact Documentation', rating: 'Developing' },
            { name: 'User Support Materials', rating: 'Learning' }
        ]
    },
    'opportunities-junior': {
        title: 'Opportunities',
        description: 'You have an awareness of how project success and client satisfaction can lead to additional work, highlighting these opportunities to senior peers.',
        skills: [
            { name: 'Project Success Awareness', rating: 'Learning' },
            { name: 'Client Satisfaction Understanding', rating: 'Developing' },
            { name: 'Opportunity Identification', rating: 'Learning' }
        ]
    }
};

// Initialize admin functionality
function initializeAdminFunctionality() {
    
    // Check if user is admin
    const userRole = getCurrentUserRole();
    
    // Force admin mode for debugging - temporary fix
    document.body.classList.add('admin-mode');
    setupAdminEventListeners();
    
    if (userRole === 'admin') {
        
        // Force show admin buttons for debugging
        const adminButtons = document.querySelectorAll('.admin-edit-competency-btn, .admin-add-competency-btn, .admin-edit-area-btn');
        adminButtons.forEach(btn => {
            btn.classList.remove('hidden');
        });
    }
}

// Get current user role from session
function getCurrentUserRole() {
    const session = JSON.parse(localStorage.getItem('simple_user_session') || '{}');
    
    return session.role || 'user';
}

// Setup admin event listeners
function setupAdminEventListeners() {
    
    // Edit competency buttons
    document.addEventListener('click', function(e) {
        console.log('Click detected on:', e.target);
        
        if (e.target.closest('.admin-edit-competency-btn')) {
            console.log('Edit competency button clicked!');
            e.preventDefault();
            const competencyId = e.target.closest('.admin-edit-competency-btn').dataset.competency;
            console.log('Competency ID:', competencyId);
            showEditCompetencyModal(competencyId);
        }
        
        if (e.target.closest('.admin-add-competency-btn')) {
            console.log('Add competency button clicked!');
            e.preventDefault();
            const button = e.target.closest('.admin-add-competency-btn');
            const category = button.dataset.category;
            const area = button.dataset.area;
            showAddCompetencyModal(category, area);
        }
        
        if (e.target.closest('.admin-edit-area-btn')) {
            console.log('Edit area button clicked!');
            e.preventDefault();
            const areaId = e.target.closest('.admin-edit-area-btn').dataset.area;
            console.log('Area ID:', areaId);
            showEditAreaModal(areaId);
        }
    });
    
    // Modal close handlers
    document.addEventListener('click', function(e) {
        console.log('Click detected on:', e.target.tagName, 'class:', e.target.className);
        if (e.target.classList.contains('close-button')) {
            console.log('Close button clicked!');
            closeAdminModals();
            closeUserModals();
        }
        
        if (e.target.classList.contains('modal-overlay')) {
            console.log('Modal overlay clicked!');
            closeAdminModals();
            closeUserModals();
        }
    });
    
    // Skill management
    document.getElementById('admin-add-skill-btn')?.addEventListener('click', addSkillToEdit);
    document.getElementById('admin-add-skill-new-btn')?.addEventListener('click', addSkillToNew);
    
    // Save handlers
    document.getElementById('admin-save-competency-btn')?.addEventListener('click', saveCompetencyEdits);
    document.getElementById('admin-create-competency-btn')?.addEventListener('click', createNewCompetency);
    document.getElementById('admin-delete-competency-btn')?.addEventListener('click', deleteCompetency);
    document.getElementById('admin-save-area-btn')?.addEventListener('click', saveAreaEdits);
}

// Category name mapping
const categoryNames = {
    'developing-skills': 'Developing Your Skills',
    'stakeholder-engagement': 'Stakeholder Engagement and Communication',
    'analysis-feasibility': 'Analysis and Feasibility',
    'working-together': 'Working Together',
    'delivering-clients': 'Delivering for our Clients / Stakeholders'
};

// Area name mapping
const areaNames = {
    'req-backlog': 'Requirements, Backlog Management and Traceability',
    'stakeholder': 'Stakeholder Engagement and Communication'
};

// Show edit competency modal
function showEditCompetencyModal(competencyId) {
    console.log('showEditCompetencyModal called with ID:', competencyId);
    const modal = document.getElementById('admin-edit-competency-modal');
    console.log('Modal element:', modal);
    const data = competencyEditorData[competencyId];
    
    if (!data) {
        console.error('Competency data not found:', competencyId);
        console.log('Available competency IDs:', Object.keys(competencyEditorData));
        
        // For now, show a message to the user that this competency needs to be set up
        alert(`Competency data for "${competencyId}" needs to be initialized. This competency is not yet configured for editing.`);
        return;
    }
    
    // Populate form (removing excerpt field)
    document.getElementById('admin-edit-competency-id').textContent = competencyId;
    document.getElementById('admin-competency-title').value = data.title;
    document.getElementById('admin-competency-description').value = data.description;
    
    // Populate skills
    const skillsList = document.getElementById('admin-skills-list');
    skillsList.innerHTML = '';
    
    data.skills.forEach((skill, index) => {
        addSkillToContainer(skillsList, skill, index, 'edit');
    });
    
    console.log('Attempting to show edit competency modal...');
    modal.classList.remove('hidden');
    modal.style.display = 'flex'; // Override any inline style
    console.log('Edit modal should now be visible. Modal display style:', modal.style.display);
}

// Show add competency modal
function showAddCompetencyModal(category, area) {
    console.log('showAddCompetencyModal called with category:', category, 'area:', area);
    const modal = document.getElementById('admin-add-competency-modal');
    console.log('Modal element found:', modal);
    
    if (!modal) {
        console.error('Modal not found!');
        return;
    }
    
    const categoryName = categoryNames[category] || category;
    const areaName = getAreaName(area);
    console.log('Category name:', categoryName, 'Area name:', areaName);
    
    document.getElementById('admin-add-competency-area').textContent = `${categoryName} - ${areaName}`;
    
    // Clear form (removing excerpt field)
    document.getElementById('admin-new-competency-id').value = '';
    document.getElementById('admin-new-competency-title').value = '';
    document.getElementById('admin-new-competency-description').value = '';
    document.getElementById('admin-new-skills-list').innerHTML = '';
    
    // Store category and area for later use
    modal.dataset.category = category;
    modal.dataset.area = area;
    
    console.log('Attempting to show modal...');
    modal.classList.remove('hidden');
    modal.style.display = 'flex'; // Override any inline style
    console.log('Modal should now be visible. Modal display style:', modal.style.display);
    console.log('Modal classes:', modal.className);
}

// Get area name for display
function getAreaName(areaId) {
    const areaNames = {
        // Graduate BA areas
        'req-backlog': 'Requirements, Backlog Management and Traceability',
        'stakeholder': 'Stakeholder Engagement and Communication',
        'technical-acumen': 'Technical Acumen',
        'teamwork': 'Teamwork',
        'presenting': 'Presenting Information',
        'knowledge-sharing': 'Knowledge Sharing',
        'planning': 'Planning',
        'delivery': 'Delivery',
        'opportunities': 'Opportunities',
        
        // Junior BA areas
        'req-backlog-junior': 'Requirements, Backlog Management and Traceability',
        'stakeholder-junior': 'Stakeholder Engagement and Communication',
        'technical-acumen-junior': 'Technical Acumen',
        'teamwork-junior': 'Teamwork',
        'presenting-junior': 'Presenting Information',
        'knowledge-sharing-junior': 'Knowledge Sharing',
        'planning-junior': 'Planning',
        'delivery-junior': 'Delivery',
        'opportunities-junior': 'Opportunities',
        
        // Business Analyst areas
        'req-backlog-ba': 'Requirements, Backlog Management and Traceability',
        'stakeholder-ba': 'Stakeholder Engagement and Communication',
        'technical-acumen-ba': 'Technical Acumen',
        'teamwork-ba': 'Teamwork',
        'presenting-ba': 'Presenting Information',
        'knowledge-sharing-ba': 'Knowledge Sharing',
        'planning-ba': 'Planning',
        'delivery-ba': 'Delivery',
        'opportunities-ba': 'Opportunities',
        
        // Senior BA areas
        'req-backlog-senior': 'Requirements, Backlog Management and Traceability',
        'stakeholder-senior': 'Stakeholder Engagement and Communication',
        'technical-acumen-senior': 'Technical Acumen',
        'technical-acumen-senior': 'Technical Acumen',
        'teamwork-senior': 'Teamwork',
        'presenting-senior': 'Presenting Information',
        'knowledge-sharing-senior': 'Knowledge Sharing',
        'planning-senior': 'Planning',
        'delivery-senior': 'Delivery',
        'opportunities-senior': 'Opportunities',
        
        // Lead BA areas
        'req-backlog-lead': 'Requirements, Backlog Management and Traceability',
        'stakeholder-lead': 'Stakeholder Engagement and Communication',
        'technical-acumen-lead': 'Technical Acumen',
        'teamwork-lead': 'Teamwork',
        'presenting-lead': 'Presenting Information',
        'knowledge-sharing-lead': 'Knowledge Sharing',
        'planning-lead': 'Planning',
        'delivery-lead': 'Delivery',
        'opportunities-lead': 'Opportunities',
        
        // Principal BA areas
        'req-backlog-principal': 'Requirements, Backlog Management and Traceability',
        'stakeholder-principal': 'Stakeholder Engagement and Communication',
        'technical-acumen-principal': 'Technical Acumen',
        'teamwork-principal': 'Teamwork',
        'presenting-principal': 'Presenting Information',
        'knowledge-sharing-principal': 'Knowledge Sharing',
        'planning-principal': 'Planning',
        'delivery-principal': 'Delivery',
        'opportunities-principal': 'Opportunities',
        
        // Capability Lead areas
        'req-backlog-capability': 'Requirements, Backlog Management and Traceability',
        'stakeholder-capability': 'Stakeholder Engagement and Communication',
        'technical-acumen-capability': 'Technical Acumen',
        'teamwork-capability': 'Teamwork',
        'presenting-capability': 'Presenting Information',
        'knowledge-sharing-capability': 'Knowledge Sharing',
        'planning-capability': 'Planning',
        'delivery-capability': 'Delivery',
        'opportunities-capability': 'Opportunities'
    };
    return areaNames[areaId] || areaId;
}

// Update competency count for category
function updateCategoryCompetencyCount(category) {
    const categoryElement = document.querySelector(`[data-category="${category}"]`);
    if (!categoryElement) return;
    
    const countElement = categoryElement.querySelector('.category-competency-count');
    if (!countElement) return;
    
    // Count competencies in all areas of this category
    const categoryContent = categoryElement.nextElementSibling;
    if (!categoryContent) return;
    
    const competencyRows = categoryContent.querySelectorAll('.competency-row');
    const count = competencyRows.length;
    
    countElement.textContent = `${count} competencies`;
    
    // Handle empty category message visibility
    const emptyMessage = categoryContent.querySelector('.empty-category-message');
    if (emptyMessage) {
        if (count === 0) {
            emptyMessage.style.display = 'block';
        } else {
            emptyMessage.style.display = 'none';
        }
    }
}

// Add skill to container
function addSkillToContainer(container, skill, index, mode) {
    const skillDiv = document.createElement('div');
    skillDiv.className = 'admin-skill-item';
    skillDiv.innerHTML = `
        <div class="admin-skill-info">
            <span class="admin-skill-name">${skill.name}</span>
            <span class="admin-skill-rating ${skill.rating.toLowerCase()}">${skill.rating}</span>
        </div>
        <button class="admin-remove-skill-btn" data-index="${index}" data-mode="${mode}">Remove</button>
    `;
    
    skillDiv.querySelector('.admin-remove-skill-btn').addEventListener('click', function() {
        skillDiv.remove();
    });
    
    container.appendChild(skillDiv);
}

// Add skill to edit modal
function addSkillToEdit() {
    const name = document.getElementById('admin-new-skill-name').value.trim();
    const rating = document.getElementById('admin-new-skill-rating').value;
    
    if (!name) return;
    
    const container = document.getElementById('admin-skills-list');
    const index = container.children.length;
    
    addSkillToContainer(container, { name, rating }, index, 'edit');
    
    // Clear inputs
    document.getElementById('admin-new-skill-name').value = '';
    document.getElementById('admin-new-skill-rating').value = 'Not Assessed';
}

// Add skill to new modal
function addSkillToNew() {
    const name = document.getElementById('admin-new-skill-name-add').value.trim();
    const rating = document.getElementById('admin-new-skill-rating-add').value;
    
    if (!name) return;
    
    const container = document.getElementById('admin-new-skills-list');
    const index = container.children.length;
    
    addSkillToContainer(container, { name, rating }, index, 'new');
    
    // Clear inputs
    document.getElementById('admin-new-skill-name-add').value = '';
    document.getElementById('admin-new-skill-rating-add').value = 'Not Assessed';
}

// Save competency edits
function saveCompetencyEdits() {
    const competencyId = document.getElementById('admin-edit-competency-id').textContent;
    const title = document.getElementById('admin-competency-title').value.trim();
    const description = document.getElementById('admin-competency-description').value.trim();
    
    if (!title || !description) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Collect skills
    const skills = [];
    const skillItems = document.querySelectorAll('#admin-skills-list .admin-skill-item');
    skillItems.forEach(item => {
        const name = item.querySelector('.admin-skill-name').textContent;
        const rating = item.querySelector('.admin-skill-rating').textContent;
        skills.push({ name, rating });
    });
    
    // Update data (no excerpt)
    competencyEditorData[competencyId] = {
        title,
        excerpt: generateExcerpt(description), // Auto-generate excerpt from description
        description,
        skills
    };
    
    // Update UI
    updateCompetencyInDOM(competencyId, competencyEditorData[competencyId]);
    
    // Save to localStorage for persistence
    localStorage.setItem('competencyEditorData', JSON.stringify(competencyEditorData));
    
    closeAdminModals();
    
    // Show success message
    showNotification('Competency updated successfully!', 'success');
}

// Generate excerpt from description (first 100 characters)
function generateExcerpt(description) {
    if (description.length <= 100) return description;
    return description.substring(0, 97) + '...';
}

// Create new competency
function createNewCompetency() {
    const modal = document.getElementById('admin-add-competency-modal');
    const category = modal.dataset.category;
    const area = modal.dataset.area;
    const id = document.getElementById('admin-new-competency-id').value.trim();
    const title = document.getElementById('admin-new-competency-title').value.trim();
    const description = document.getElementById('admin-new-competency-description').value.trim();
    
    if (!id || !title || !description) {
        alert('Please fill in all required fields');
        return;
    }
    
    if (competencyEditorData[id]) {
        alert('Competency ID already exists. Please choose a different ID.');
        return;
    }
    
    // Collect skills
    const skills = [];
    const skillItems = document.querySelectorAll('#admin-new-skills-list .admin-skill-item');
    skillItems.forEach(item => {
        const name = item.querySelector('.admin-skill-name').textContent;
        const rating = item.querySelector('.admin-skill-rating').textContent;
        skills.push({ name, rating });
    });
    
    // Create new competency data (no excerpt field)
    competencyEditorData[id] = {
        title,
        excerpt: generateExcerpt(description), // Auto-generate excerpt
        description,
        skills
    };
    
    // Add to DOM
    addCompetencyToDOM(area, id, competencyEditorData[id]);
    
    // Update category competency count
    updateCategoryCompetencyCount(category);
    
    // Save to localStorage
    localStorage.setItem('competencyEditorData', JSON.stringify(competencyEditorData));
    
    closeAdminModals();
    
    showNotification('New competency created successfully!', 'success');
}

// Delete competency
function deleteCompetency() {
    const competencyId = document.getElementById('admin-edit-competency-id').textContent;
    
    if (confirm('Are you sure you want to delete this competency? This action cannot be undone.')) {
        // Find the category of this competency to update count later
        const row = document.querySelector(`[data-competency="${competencyId}"]`);
        const category = row?.closest('.category-content')?.previousElementSibling?.querySelector('[data-category]')?.dataset.category;
        
        delete competencyEditorData[competencyId];
        removeCompetencyFromDOM(competencyId);
        
        // Update category competency count
        if (category) {
            updateCategoryCompetencyCount(category);
        }
        
        localStorage.setItem('competencyEditorData', JSON.stringify(competencyEditorData));
        closeAdminModals();
        showNotification('Competency deleted successfully!', 'success');
    }
}

// Update competency in DOM
function updateCompetencyInDOM(competencyId, data) {
    const row = document.querySelector(`[data-competency="${competencyId}"]`);
    if (!row) return;
    
    // Update title
    const titleElement = row.querySelector('h4');
    if (titleElement) {
        const editBtn = titleElement.querySelector('.admin-edit-competency-btn');
        titleElement.innerHTML = `${data.title} `;
        if (editBtn) titleElement.appendChild(editBtn);
    }
    
    // Update excerpt
    const excerptElement = row.querySelector('.competency-excerpt');
    if (excerptElement) {
        excerptElement.textContent = data.excerpt;
    }
    
    // Update description
    const descriptionElement = row.querySelector('.competency-details p');
    if (descriptionElement) {
        descriptionElement.textContent = data.description;
    }
    
    // Update skills
    const skillsList = row.querySelector('.skills-list');
    if (skillsList) {
        skillsList.innerHTML = '';
        data.skills.forEach(skill => {
            const skillDiv = document.createElement('div');
            skillDiv.className = 'skill-item';
            skillDiv.innerHTML = `
                <span class="skill-name">${skill.name}</span>
                <span class="skill-rating rating-${skill.rating.toLowerCase()}" data-rating="${skill.rating}">
                    <i class="fas fa-${getRatingIcon(skill.rating)}"></i>
                    ${skill.rating}
                </span>
            `;
            skillsList.appendChild(skillDiv);
        });
    }
}

// Add new competency to DOM
function addCompetencyToDOM(area, competencyId, data) {
    console.log('Adding new competency to DOM:', area, competencyId, data);
    
    // Find the area element
    const areaElement = document.querySelector(`[data-area="${area}"]`)?.closest('.competency-area');
    if (!areaElement) {
        console.error('Area element not found for:', area);
        alert('New competency created! Please refresh the page to see the changes.');
        return;
    }
    
    // Find the table container
    let tableContainer = areaElement.querySelector('.competency-table-container');
    if (!tableContainer) {
        console.error('Table container not found');
        alert('New competency created! Please refresh the page to see the changes.');
        return;
    }
    
    // Check if we need to create the table structure (replacing empty message)
    const emptyMessage = tableContainer.querySelector('.empty-area-message');
    if (emptyMessage) {
        // Replace empty message with proper table structure
        tableContainer.innerHTML = `
            <table class="competency-table modern-table" id="${area}-table">
                <thead>
                    <tr>
                        <th class="competency-col">
                            <div class="th-content">
                                <i class="fas fa-clipboard-list"></i>
                                <span>Competency Description</span>
                            </div>
                        </th>
                        <th class="skills-col">
                            <div class="th-content">
                                <i class="fas fa-star"></i>
                                <span>Associated Skills</span>
                            </div>
                        </th>
                        <th class="evidence-col">
                            <div class="th-content">
                                <i class="fas fa-file-alt"></i>
                                <span>Evidence</span>
                            </div>
                        </th>
                        <th class="growth-actions-col">
                            <div class="th-content">
                                <i class="fas fa-arrow-up"></i>
                                <span>Growth Actions</span>
                            </div>
                        </th>
                        <th class="actions-col">
                            <div class="header-content">
                                <i class="fas fa-lightbulb"></i>
                                <span>Guidance</span>
                            </div>
                        </th>
                    </tr>
                </thead>
                <tbody>
                </tbody>
            </table>
        `;
    }
    
    // Find the table body and add the new competency row
    const tbody = tableContainer.querySelector('tbody');
    if (tbody) {
        // Create the competency row HTML
        const skillsHtml = data.skills.map(skill => 
            `<div class="skill-item">
                <span class="skill-name">${skill.name}</span>
                <span class="skill-rating ${skill.rating.toLowerCase()}">${skill.rating}</span>
            </div>`
        ).join('');
        
        const newRow = document.createElement('tr');
        newRow.className = 'competency-row';
        newRow.dataset.competency = competencyId;
        newRow.innerHTML = `
            <td class="competency-text">
                <div class="competency-summary">
                    <h4>
                        ${data.title}
                        <button class="admin-edit-competency-btn hidden" data-competency="${competencyId}" title="Edit competency">
                            <i class="fas fa-edit"></i>
                        </button>
                    </h4>
                    <p class="competency-description">${data.description}</p>
                </div>
            </td>
            <td class="skills-cell">
                <div class="skills-content" data-competency="${competencyId}">
                    ${skillsHtml}
                </div>
            </td>
            <td class="evidence-cell">
                <div class="evidence-content">
                    <div class="evidence-placeholder clickable-placeholder" data-competency="${competencyId}">
                        <i class="fas fa-plus"></i>
                        <span>Add Evidence</span>
                    </div>
                </div>
            </td>
            <td class="growth-actions-cell">
                <div class="growth-actions-content">
                    <div class="actions-placeholder clickable-placeholder" data-competency="${competencyId}">
                        <i class="fas fa-plus"></i>
                        <span>Add Growth Actions</span>
                    </div>
                </div>
            </td>
            <td class="actions-cell">
                <button class="guidance-btn" onclick="showGuidanceModal('${competencyId}')">
                    <i class="fas fa-lightbulb"></i>
                    Guidance
                </button>
            </td>
        `;
        
        tbody.appendChild(newRow);
        
        // Show admin buttons if user is admin
        const userRole = getCurrentUserRole();
        if (userRole === 'admin') {
            newRow.querySelector('.admin-edit-competency-btn')?.classList.remove('hidden');
        }
        
        console.log('Competency row added successfully');
    } else {
        console.error('Table body not found');
        alert('New competency created! Please refresh the page to see the changes.');
    }
}

// Remove competency from DOM
function removeCompetencyFromDOM(competencyId) {
    const row = document.querySelector(`[data-competency="${competencyId}"]`);
    if (row) {
        row.remove();
    }
}

// Get rating icon
function getRatingIcon(rating) {
    switch (rating.toLowerCase().replace(/\s+/g, '-')) {
        case 'learning': return 'seedling';
        case 'developing': return 'chart-line';
        case 'proficient': return 'star';
        case 'expert': return 'crown';
        case 'not-assessed': return 'question-circle';
        default: return 'circle';
    }
}

// Close admin modals
function closeAdminModals() {
    document.getElementById('admin-edit-competency-modal')?.classList.add('hidden');
    document.getElementById('admin-add-competency-modal')?.classList.add('hidden');
    document.getElementById('admin-edit-area-modal')?.classList.add('hidden');
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `admin-notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 8px;
        font-family: 'Montserrat', sans-serif;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Show edit area modal
function showEditAreaModal(areaId) {
    const modal = document.getElementById('admin-edit-area-modal');
    if (!modal) return;
    
    // Set area ID
    document.getElementById('admin-edit-area-id').textContent = areaId;
    
    // Get current area name
    const currentName = areaNames[areaId] || 'Unknown Area';
    document.getElementById('admin-area-title').value = currentName;
    
    // Show modal
    modal.classList.remove('hidden');
}

// Save area edits
function saveAreaEdits() {
    const areaId = document.getElementById('admin-edit-area-id').textContent;
    const newTitle = document.getElementById('admin-area-title').value.trim();
    
    if (!newTitle) {
        alert('Please enter an area title');
        return;
    }
    
    // Update the area name mapping
    areaNames[areaId] = newTitle;
    
    // Find and update the area title in the DOM
    const areaButton = document.querySelector(`[data-area="${areaId}"]`);
    if (areaButton) {
        const titleElement = areaButton.closest('.competency-area-title');
        if (titleElement) {
            // Find the text node and update it, preserving the icon and button
            const textNodes = Array.from(titleElement.childNodes).filter(node => node.nodeType === Node.TEXT_NODE);
            if (textNodes.length > 0) {
                textNodes[0].textContent = newTitle;
            } else {
                // If no text node, update the whole text content but preserve icon and button
                const icon = titleElement.querySelector('.area-icon');
                const button = titleElement.querySelector('.admin-edit-area-btn');
                titleElement.innerHTML = '';
                if (icon) titleElement.appendChild(icon);
                titleElement.appendChild(document.createTextNode(' ' + newTitle + ' '));
                if (button) titleElement.appendChild(button);
            }
        }
    }
    
    // Save to localStorage
    localStorage.setItem('areaNames', JSON.stringify(areaNames));
    
    // Close modal
    closeAdminModals();
    
    // Show success message
    console.log(`Area "${areaId}" updated to "${newTitle}"`);
}

// Load saved area data
function loadSavedAreaData() {
    const saved = localStorage.getItem('areaNames');
    if (saved) {
        try {
            const savedData = JSON.parse(saved);
            Object.assign(areaNames, savedData);
            
            // Update DOM with saved area names
            Object.keys(savedData).forEach(areaId => {
                const areaButton = document.querySelector(`[data-area="${areaId}"]`);
                if (areaButton) {
                    const titleElement = areaButton.closest('.competency-area-title');
                    if (titleElement) {
                        const icon = titleElement.querySelector('.area-icon');
                        const button = titleElement.querySelector('.admin-edit-area-btn');
                        titleElement.innerHTML = '';
                        if (icon) titleElement.appendChild(icon);
                        titleElement.appendChild(document.createTextNode(' ' + savedData[areaId] + ' '));
                        if (button) titleElement.appendChild(button);
                    }
                }
            });
            
            console.log('Loaded saved area data');
        } catch (error) {
            console.error('Error loading saved area data:', error);
        }
    }
}

// Load saved competency data on page load
function loadSavedCompetencyData() {
    const saved = localStorage.getItem('competencyEditorData');
    if (saved) {
        try {
            const savedData = JSON.parse(saved);
            Object.assign(competencyEditorData, savedData);
            
            // Update DOM with saved data
            Object.keys(savedData).forEach(competencyId => {
                updateCompetencyInDOM(competencyId, savedData[competencyId]);
            });
            
            console.log('Loaded saved competency data');
        } catch (error) {
            console.error('Error loading saved competency data:', error);
        }
    }
}

// User functionality for evidence, growth actions, and skills editing
function initializeClickablePlaceholders() {
    // Replace all evidence and growth action buttons with clickable placeholders
    const competencyRows = document.querySelectorAll('.competency-row');
    
    competencyRows.forEach(row => {
        const competencyId = row.dataset.competency;
        
        // Replace evidence placeholder
        const evidenceCell = row.querySelector('.evidence-cell .evidence-content');
        const evidenceData = getUserData('evidence', competencyId);
        
        if (!evidenceData || (!evidenceData.text && !evidenceData.link)) {
            evidenceCell.innerHTML = `
                <div class="clickable-placeholder" onclick="showUserEvidenceModal('${competencyId}')">
                    Click to add evidence...
                </div>
            `;
        }
        
        // Replace growth actions placeholder
        const growthCell = row.querySelector('.growth-actions-cell .growth-actions-content');
        const growthData = getUserData('growth', competencyId);
        
        if (!growthData || !growthData.action) {
            growthCell.innerHTML = `
                <div class="clickable-placeholder" onclick="showUserGrowthModal('${competencyId}')">
                    Click to add growth actions...
                </div>
            `;
        }
    });
}

function initializeUserFunctionality() {
    // Replace add buttons with clickable placeholders
    initializeClickablePlaceholders();
    
    // Evidence placeholder clicks
    document.addEventListener('click', function(e) {
        if (e.target.closest('.evidence-placeholder') || e.target.closest('.clickable-placeholder[onclick*="Evidence"]')) {
            e.preventDefault();
            const competencyRow = e.target.closest('.competency-row');
            const competencyId = competencyRow.dataset.competency;
            showUserEvidenceModal(competencyId);
        }
        
        if (e.target.closest('.actions-placeholder') || e.target.closest('.clickable-placeholder[onclick*="Growth"]')) {
            e.preventDefault();
            const competencyRow = e.target.closest('.competency-row');
            const competencyId = competencyRow.dataset.competency;
            showUserGrowthModal(competencyId);
        }
        
        // Skills cell click to edit
        if (e.target.closest('.skills-cell')) {
            const competencyRow = e.target.closest('.competency-row');
            const competencyId = competencyRow.dataset.competency;
            showUserSkillsModal(competencyId);
        }
    });
    
    // User modal save handlers
    console.log('Setting up save button handlers...');
    const saveEvidenceBtn = document.getElementById('user-save-evidence-btn');
    const saveGrowthBtn = document.getElementById('user-save-growth-btn');
    const saveSkillsBtn = document.getElementById('user-save-skills-btn');
    
    console.log('Save buttons found:', {
        evidence: !!saveEvidenceBtn,
        growth: !!saveGrowthBtn,
        skills: !!saveSkillsBtn
    });
    
    saveEvidenceBtn?.addEventListener('click', saveUserEvidence);
    saveGrowthBtn?.addEventListener('click', saveUserGrowthAction);
    if (saveSkillsBtn) {
        saveSkillsBtn.addEventListener('click', function() {
            saveUserSkills();
        });
    }
    
    // User modal clear handlers
    document.getElementById('user-clear-evidence-btn')?.addEventListener('click', clearUserEvidence);
}

// Show user evidence modal
function showUserEvidenceModal(competencyId) {
    const modal = document.getElementById('user-evidence-modal');
    if (!modal) return;
    
    // Get competency title
    const competencyRow = document.querySelector(`[data-competency="${competencyId}"]`);
    const title = competencyRow.querySelector('.competency-summary h4').textContent.trim();
    
    document.getElementById('user-evidence-competency-name').textContent = title;
    
    // Load existing evidence if any
    const existingEvidence = getUserData('evidence', competencyId);
    if (existingEvidence) {
        document.getElementById('user-evidence-text').value = existingEvidence.text || '';
        document.getElementById('user-evidence-link').value = existingEvidence.link || '';
        document.getElementById('user-evidence-link-title').value = existingEvidence.linkTitle || '';
    } else {
        document.getElementById('user-evidence-text').value = '';
        document.getElementById('user-evidence-link').value = '';
        document.getElementById('user-evidence-link-title').value = '';
    }
    
    modal.classList.remove('hidden');
    
    // Use setProperty with important to override CSS !important
    modal.style.setProperty('display', 'flex', 'important');
    modal.style.setProperty('position', 'fixed', 'important');
    modal.style.setProperty('top', '0', 'important');
    modal.style.setProperty('left', '0', 'important');
    modal.style.setProperty('width', '100%', 'important');
    modal.style.setProperty('height', '100%', 'important');
    modal.style.setProperty('z-index', '99999', 'important');
    modal.style.setProperty('background-color', 'rgba(0, 0, 0, 0.8)', 'important'); // Normal dark background
    modal.style.setProperty('opacity', '1', 'important');
    modal.style.setProperty('visibility', 'visible', 'important');
    
    modal.dataset.competencyId = competencyId;
}

// Show user growth actions modal
function showUserGrowthModal(competencyId) {
    const modal = document.getElementById('user-growth-actions-modal');
    if (!modal) return;
    
    // Get competency title
    const competencyRow = document.querySelector(`[data-competency="${competencyId}"]`);
    const title = competencyRow.querySelector('.competency-summary h4').textContent.trim();
    
    document.getElementById('user-growth-competency-name').textContent = title;
    
    // Load existing growth action if any
    const existingGrowth = getUserData('growth', competencyId);
    if (existingGrowth) {
        document.getElementById('user-growth-action').value = existingGrowth.action || '';
        document.getElementById('user-growth-progress').value = existingGrowth.progress || 'Not Started';
        document.getElementById('user-growth-notes').value = existingGrowth.notes || '';
    } else {
        document.getElementById('user-growth-action').value = '';
        document.getElementById('user-growth-progress').value = 'Not Started';
        document.getElementById('user-growth-notes').value = '';
    }
    
    modal.classList.remove('hidden');
    
    // Use setProperty with important to override CSS !important
    modal.style.setProperty('display', 'flex', 'important');
    modal.style.setProperty('position', 'fixed', 'important');
    modal.style.setProperty('top', '0', 'important');
    modal.style.setProperty('left', '0', 'important');
    modal.style.setProperty('width', '100%', 'important');
    modal.style.setProperty('height', '100%', 'important');
    modal.style.setProperty('z-index', '99999', 'important');
    modal.style.setProperty('background-color', 'rgba(0, 0, 0, 0.8)', 'important');
    modal.style.setProperty('opacity', '1', 'important');
    modal.style.setProperty('visibility', 'visible', 'important');
    
    modal.dataset.competencyId = competencyId;
}

// Show user skills modal
function showUserSkillsModal(competencyId) {
    const modal = document.getElementById('user-edit-skills-modal');
    if (!modal) return;
    
    // Get competency title and skills
    const competencyRow = document.querySelector(`[data-competency="${competencyId}"]`);
    const title = competencyRow.querySelector('.competency-summary h4').textContent.trim();
    const skillItems = competencyRow.querySelectorAll('.skill-item');
    
    document.getElementById('user-skills-competency-name').textContent = title;
    
    // Populate skills list
    const skillsContainer = document.getElementById('user-skills-list');
    skillsContainer.innerHTML = '';
    
    skillItems.forEach(skillItem => {
        const skillName = skillItem.querySelector('.skill-name').textContent;
        const currentRating = skillItem.querySelector('.skill-rating').dataset.rating;
        
        const skillDiv = document.createElement('div');
        skillDiv.className = 'user-skill-item';
        skillDiv.innerHTML = `
            <span class="user-skill-name">${skillName}</span>
            <select class="user-skill-rating-select" data-skill="${skillName}">
                <option value="Not Assessed" ${currentRating === 'Not Assessed' ? 'selected' : ''}>Not Assessed</option>
                <option value="Learning" ${currentRating === 'Learning' ? 'selected' : ''}>Learning</option>
                <option value="Developing" ${currentRating === 'Developing' ? 'selected' : ''}>Developing</option>
                <option value="Proficient" ${currentRating === 'Proficient' ? 'selected' : ''}>Proficient</option>
                <option value="Expert" ${currentRating === 'Expert' ? 'selected' : ''}>Expert</option>
            </select>
        `;
        skillsContainer.appendChild(skillDiv);
    });
    
    modal.classList.remove('hidden');
    
    // Use setProperty with important to override CSS !important
    modal.style.setProperty('display', 'flex', 'important');
    modal.style.setProperty('position', 'fixed', 'important');
    modal.style.setProperty('top', '0', 'important');
    modal.style.setProperty('left', '0', 'important');
    modal.style.setProperty('width', '100%', 'important');
    modal.style.setProperty('height', '100%', 'important');
    modal.style.setProperty('z-index', '99999', 'important');
    modal.style.setProperty('background-color', 'rgba(0, 0, 0, 0.8)', 'important');
    modal.style.setProperty('opacity', '1', 'important');
    modal.style.setProperty('visibility', 'visible', 'important');
    
    modal.dataset.competencyId = competencyId;
}

// Save user evidence
function saveUserEvidence() {
    const modal = document.getElementById('user-evidence-modal');
    const competencyId = modal.dataset.competencyId;
    
    const evidenceData = {
        text: document.getElementById('user-evidence-text').value.trim(),
        link: document.getElementById('user-evidence-link').value.trim(),
        linkTitle: document.getElementById('user-evidence-link-title').value.trim()
    };
    
    // If all fields are empty, remove the evidence entry
    if (!evidenceData.text && !evidenceData.link) {
        // Remove from localStorage
        removeUserData('evidence', competencyId);
        
        // Clear the evidence display
        clearEvidenceDisplay(competencyId);
    } else {
        // Save to localStorage
        saveUserData('evidence', competencyId, evidenceData);
        
        // Update UI
        updateEvidenceDisplay(competencyId, evidenceData);
    }
    
    // Close modal
    closeUserModals();
}

// Save user growth action
function saveUserGrowthAction() {
    const modal = document.getElementById('user-growth-actions-modal');
    const competencyId = modal.dataset.competencyId;
    
    const growthData = {
        action: document.getElementById('user-growth-action').value.trim(),
        progress: document.getElementById('user-growth-progress').value,
        notes: document.getElementById('user-growth-notes').value.trim()
    };
    
    // If action is empty, remove the growth action entry
    if (!growthData.action) {
        // Remove from localStorage
        removeUserData('growth', competencyId);
        
        // Clear the growth display
        clearGrowthDisplay(competencyId);
    } else {
        // Save to localStorage
        saveUserData('growth', competencyId, growthData);
        
        // Update UI
        updateGrowthDisplay(competencyId, growthData);
    }
    
    // Close modal
    closeUserModals();
}

// Save user skills
function saveUserSkills() {
    const modal = document.getElementById('user-edit-skills-modal');
    const competencyId = modal.dataset.competencyId;
    
    const skillsData = {};
    const skillSelects = modal.querySelectorAll('.user-skill-rating-select');
    
    skillSelects.forEach(select => {
        const skillName = select.dataset.skill;
        const rating = select.value;
        skillsData[skillName] = rating;
    });
    
    // Save to localStorage
    saveUserData('skills', competencyId, skillsData);
    
    // Update UI
    updateSkillsDisplay(competencyId, skillsData);
    
    // Close modal
    closeUserModals();
}

// Helper functions for user data management
function getUserData(type, competencyId) {
    const saved = localStorage.getItem(`userData_${type}`);
    if (saved) {
        try {
            const data = JSON.parse(saved);
            return data[competencyId];
        } catch (error) {
            console.error('Error loading user data:', error);
        }
    }
    return null;
}

function saveUserData(type, competencyId, data) {
    const storageKey = `userData_${type}`;
    let saved = {};
    
    try {
        const existing = localStorage.getItem(storageKey);
        if (existing) {
            saved = JSON.parse(existing);
        }
    } catch (error) {
        console.error('Error parsing existing user data:', error);
    }
    
    saved[competencyId] = data;
    localStorage.setItem(storageKey, JSON.stringify(saved));
}

function removeUserData(type, competencyId) {
    const storageKey = `userData_${type}`;
    let saved = {};
    
    try {
        const existing = localStorage.getItem(storageKey);
        if (existing) {
            saved = JSON.parse(existing);
        }
    } catch (error) {
        console.error('Error parsing existing user data:', error);
        return;
    }
    
    // Remove the specific competency entry
    delete saved[competencyId];
    localStorage.setItem(storageKey, JSON.stringify(saved));
}

function clearEvidenceDisplay(competencyId) {
    const competencyRow = document.querySelector(`[data-competency="${competencyId}"]`);
    const evidenceCell = competencyRow.querySelector('.evidence-cell .evidence-content');
    evidenceCell.innerHTML = `
        <div class="clickable-placeholder" onclick="showUserEvidenceModal('${competencyId}')">
            Click to add evidence...
        </div>
    `;
}

function clearGrowthDisplay(competencyId) {
    const competencyRow = document.querySelector(`[data-competency="${competencyId}"]`);
    const growthCell = competencyRow.querySelector('.growth-actions-cell .growth-actions-content');
    growthCell.innerHTML = `
        <div class="clickable-placeholder" onclick="showUserGrowthModal('${competencyId}')">
            Click to add growth actions...
        </div>
    `;
}

function updateEvidenceDisplay(competencyId, evidenceData) {
    const competencyRow = document.querySelector(`[data-competency="${competencyId}"]`);
    const evidenceCell = competencyRow.querySelector('.evidence-cell .evidence-content');
    
    if (evidenceData.text || evidenceData.link) {
        evidenceCell.innerHTML = `
            <div class="evidence-content-wrapper" onclick="showEditEvidenceModal('${competencyId}')" style="cursor: pointer;">
                ${evidenceData.text ? `<div class="evidence-text-content">${evidenceData.text}</div>` : ''}
                ${evidenceData.link ? `<a href="${evidenceData.link}" target="_blank" class="evidence-link-content" onclick="event.stopPropagation();">
                    <i class="fas fa-external-link-alt"></i>
                    ${evidenceData.linkTitle || 'View Evidence'}
                </a>` : ''}
            </div>
        `;
    }
}

function updateGrowthDisplay(competencyId, growthData) {
    const competencyRow = document.querySelector(`[data-competency="${competencyId}"]`);
    const growthCell = competencyRow.querySelector('.growth-actions-cell .growth-actions-content');
    
    growthCell.innerHTML = `
        <div class="growth-item" onclick="showEditGrowthModal('${competencyId}')" style="cursor: pointer;">
            <p class="growth-action">${growthData.action}</p>
            <span class="growth-progress progress-${growthData.progress.toLowerCase().replace(/\s+/g, '-')}">${growthData.progress}</span>
            ${growthData.notes ? `<p class="growth-notes">${growthData.notes}</p>` : ''}
            <button class="edit-btn" onclick="event.stopPropagation(); showEditGrowthModal('${competencyId}')">
                <i class="fas fa-edit"></i> Edit
            </button>
        </div>
    `;
}

function updateSkillsDisplay(competencyId, skillsData) {
    const competencyRow = document.querySelector(`[data-competency="${competencyId}"]`);
    const skillItems = competencyRow.querySelectorAll('.skill-item');
    
    skillItems.forEach(skillItem => {
        const skillName = skillItem.querySelector('.skill-name').textContent;
        const ratingElement = skillItem.querySelector('.skill-rating');
        
        if (skillsData[skillName]) {
            const newRating = skillsData[skillName];
            ratingElement.textContent = newRating;
            ratingElement.dataset.rating = newRating;
            ratingElement.className = `skill-rating rating-${newRating.toLowerCase().replace(/\s+/g, '-')}`;
        }
    });
}

function closeUserModals() {
    const modals = [
        document.getElementById('user-evidence-modal'),
        document.getElementById('user-growth-actions-modal'),
        document.getElementById('user-edit-skills-modal'),
        document.getElementById('guidance-modal')
    ];
    
    modals.forEach(modal => {
        if (modal) {
            modal.classList.add('hidden');
            // Remove the forced styles to allow CSS to take control
            modal.style.removeProperty('display');
            modal.style.removeProperty('position');
            modal.style.removeProperty('top');
            modal.style.removeProperty('left');
            modal.style.removeProperty('width');
            modal.style.removeProperty('height');
            modal.style.removeProperty('z-index');
            modal.style.removeProperty('background-color');
            modal.style.removeProperty('opacity');
            modal.style.removeProperty('visibility');
        }
    });
}

// PDF Export Functionality
function exportToPDF() {
    const exportBtn = document.getElementById('export-pdf-btn');
    const pathwayDropdown = document.getElementById('pathway-dropdown');
    const selectedValue = pathwayDropdown.value;
    
    if (!selectedValue) {
        alert('Please select a pathway first before exporting.');
        return;
    }
    
    // Show loading state
    exportBtn.classList.add('loading');
    exportBtn.innerHTML = '<i class="fas fa-spinner"></i> Generating PDF...';
    exportBtn.disabled = true;
    
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Get role name for title
        const roleNames = {
            'graduate-ba': 'Graduate Business Analyst',
            'junior-ba': 'Junior Business Analyst',
            'ba': 'Business Analyst',
            'senior-ba': 'Senior Business Analyst',
            'lead-ba': 'Lead Business Analyst',
            'principal-ba': 'Principal Business Analyst',
            'capability-lead': 'Capability Lead - Business Analysis'
        };
        
        const roleName = roleNames[selectedValue] || 'Business Analyst';
        const currentDate = new Date().toLocaleDateString();
        
        // PDF Header
        doc.setFontSize(20);
        doc.setTextColor(36, 0, 76); // Purple color
        doc.text('My Competency Framework', 20, 30);
        
        doc.setFontSize(16);
        doc.setTextColor(0, 0, 0);
        doc.text(roleName, 20, 45);
        
        doc.setFontSize(12);
        doc.setTextColor(100, 100, 100);
        doc.text(`Generated on: ${currentDate}`, 20, 55);
        
        let yPosition = 75;
        
        // Get competencies for current role
        const competencies = getAllCompetenciesForRole(selectedValue);
        
        if (competencies.length === 0) {
            doc.setFontSize(14);
            doc.setTextColor(100, 100, 100);
            doc.text('No competencies have been added yet.', 20, yPosition);
            doc.text('Start building your competency framework by adding competencies through the interface.', 20, yPosition + 15);
        } else {
            // Group competencies by category
            const groupedCompetencies = groupCompetenciesByCategory(competencies);
            
            Object.keys(groupedCompetencies).forEach(category => {
                // Category header
                doc.setFontSize(16);
                doc.setTextColor(36, 0, 76);
                doc.text(getCategoryDisplayName(category), 20, yPosition);
                yPosition += 15;
                
                // Group by area within category
                const areaGroups = groupCompetenciesByArea(groupedCompetencies[category]);
                
                Object.keys(areaGroups).forEach(area => {
                    // Area header
                    doc.setFontSize(14);
                    doc.setTextColor(106, 76, 147);
                    doc.text(getAreaName(area), 25, yPosition);
                    yPosition += 12;
                    
                    // Competencies in this area
                    areaGroups[area].forEach(competency => {
                        if (yPosition > 250) {
                            doc.addPage();
                            yPosition = 30;
                        }
                        
                        doc.setFontSize(12);
                        doc.setTextColor(0, 0, 0);
                        doc.text(`• ${competency.name}`, 30, yPosition);
                        yPosition += 8;
                        
                        if (competency.description) {
                            doc.setFontSize(10);
                            doc.setTextColor(80, 80, 80);
                            const descLines = doc.splitTextToSize(competency.description, 150);
                            descLines.forEach(line => {
                                doc.text(line, 35, yPosition);
                                yPosition += 6;
                            });
                            yPosition += 3;
                        }
                        
                        // Add skills if available
                        if (competency.skills && competency.skills.length > 0) {
                            doc.setFontSize(10);
                            doc.setTextColor(60, 60, 60);
                            doc.text('Skills:', 35, yPosition);
                            yPosition += 6;
                            
                            competency.skills.forEach(skill => {
                                doc.text(`  - ${skill.name} (${skill.rating})`, 40, yPosition);
                                yPosition += 5;
                            });
                            yPosition += 3;
                        }
                        
                        yPosition += 5;
                    });
                    
                    yPosition += 8;
                });
                
                yPosition += 10;
            });
        }
        
        // Save the PDF
        doc.save(`${roleName.replace(/\s+/g, '-')}-Competency-Framework-${currentDate.replace(/\//g, '-')}.pdf`);
        
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Error generating PDF. Please try again.');
    } finally {
        // Reset button state
        exportBtn.classList.remove('loading');
        exportBtn.innerHTML = '<i class="fas fa-file-pdf"></i> Export PDF';
        exportBtn.disabled = false;
    }
}

// Helper functions for PDF export
function getAllCompetenciesForRole(roleValue) {
    const competencies = [];
    const frameworks = {
        'graduate-ba': 'graduate-ba-framework',
        'junior-ba': 'junior-framework', 
        'ba': 'ba-framework',
        'senior-ba': 'senior-framework',
        'lead-ba': 'lead-framework',
        'principal-ba': 'principal-framework',
        'capability-lead': 'capability-framework'
    };
    
    const frameworkId = frameworks[roleValue];
    if (!frameworkId) return competencies;
    
    // Get all areas for this role level
    const areas = getAreasForRole(roleValue);
    areas.forEach(areaId => {
        const areaCompetencies = getCompetenciesFromStorage(areaId) || [];
        areaCompetencies.forEach(comp => {
            competencies.push({
                ...comp,
                area: areaId,
                category: getCategoryForArea(areaId)
            });
        });
    });
    
    return competencies;
}

function getAreasForRole(roleValue) {
    const baseSuffix = roleValue === 'graduate-ba' ? '' : `-${roleValue.replace('-ba', '').replace('ba', 'ba')}`;
    const suffix = baseSuffix === '-ba' ? '-ba' : baseSuffix;
    
    const baseAreas = ['req-backlog', 'stakeholder', 'teamwork', 'presenting', 'knowledge-sharing', 'planning', 'delivery', 'opportunities'];
    
    if (roleValue === 'graduate-ba') {
        return baseAreas;
    }
    
    return baseAreas.map(area => area + suffix);
}

function getCategoryForArea(areaId) {
    if (areaId.includes('req-backlog') || areaId.includes('stakeholder')) {
        return 'developing-skills';
    } else if (areaId.includes('teamwork') || areaId.includes('presenting') || areaId.includes('knowledge-sharing')) {
        return 'working-together';
    } else if (areaId.includes('planning') || areaId.includes('delivery') || areaId.includes('opportunities')) {
        return 'delivering-clients';
    }
    return 'other';
}

function getCategoryDisplayName(category) {
    const names = {
        'developing-skills': 'Developing Your Skills',
        'working-together': 'Working Together',
        'delivering-clients': 'Delivering for our Clients / Stakeholders'
    };
    return names[category] || category;
}

function groupCompetenciesByCategory(competencies) {
    const grouped = {};
    competencies.forEach(comp => {
        const category = comp.category || 'other';
        if (!grouped[category]) {
            grouped[category] = [];
        }
        grouped[category].push(comp);
    });
    return grouped;
}

function groupCompetenciesByArea(competencies) {
    const grouped = {};
    competencies.forEach(comp => {
        const area = comp.area || 'other';
        if (!grouped[area]) {
            grouped[area] = [];
        }
        grouped[area].push(comp);
    });
    return grouped;
}

// Load saved user data on page load
function loadSavedUserData() {
    ['evidence', 'growth', 'skills'].forEach(type => {
        const saved = localStorage.getItem(`userData_${type}`);
        if (saved) {
            try {
                const data = JSON.parse(saved);
                Object.keys(data).forEach(competencyId => {
                    switch(type) {
                        case 'evidence':
                            updateEvidenceDisplay(competencyId, data[competencyId]);
                            break;
                        case 'growth':
                            updateGrowthDisplay(competencyId, data[competencyId]);
                            break;
                        case 'skills':
                            updateSkillsDisplay(competencyId, data[competencyId]);
                            break;
                    }
                });
            } catch (error) {
                console.error(`Error loading saved ${type} data:`, error);
            }
        }
    });
}

// Clear user evidence function
function clearUserEvidence() {
    const modal = document.getElementById('user-evidence-modal');
    const competencyId = modal.dataset.competencyId;
    
    if (confirm('Are you sure you want to remove all evidence for this competency?')) {
        // Clear form fields
        document.getElementById('user-evidence-text').value = '';
        document.getElementById('user-evidence-link').value = '';
        document.getElementById('user-evidence-link-title').value = '';
        
        // Remove from localStorage
        removeUserData('evidence', competencyId);
        
        // Clear the evidence display
        clearEvidenceDisplay(competencyId);
        
        // Close modal
        closeUserModals();
    }
}

// Edit functions for existing evidence and growth actions
function showEditEvidenceModal(competencyId) {
    // The existing showUserEvidenceModal already handles loading existing data for editing
    showUserEvidenceModal(competencyId);
}

function showEditGrowthModal(competencyId) {
    // The existing showUserGrowthModal already handles loading existing data for editing
    showUserGrowthModal(competencyId);
}

// Area Toggle Functionality
function initializeAreaToggleFunctionality() {
    const areaHeaders = document.querySelectorAll('.area-header');
    
    areaHeaders.forEach(areaHeader => {
        const areaTitle = areaHeader.querySelector('.competency-area-title');
        let toggleButton = areaHeader.querySelector('.area-toggle-btn');
        
        // If toggle button doesn't exist, create it
        if (!toggleButton && areaTitle) {
            toggleButton = document.createElement('button');
            toggleButton.className = 'area-toggle-btn';
            toggleButton.setAttribute('aria-label', 'Toggle area visibility');
            toggleButton.innerHTML = '<i class="fas fa-chevron-down toggle-icon"></i>';
            
            // Insert the toggle button as the first child of the area title
            areaTitle.insertBefore(toggleButton, areaTitle.firstChild);
        }
        
        if (toggleButton) {
            // Remove any existing event listeners to avoid duplicates
            const newToggleButton = toggleButton.cloneNode(true);
            toggleButton.parentNode.replaceChild(newToggleButton, toggleButton);
            toggleButton = newToggleButton;
            
            toggleButton.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const competencyArea = areaHeader.closest('.competency-area');
                const tableContainer = competencyArea.querySelector('.competency-table-container');
                const toggleIcon = toggleButton.querySelector('.toggle-icon');
                
                // Toggle collapsed state
                const isCollapsed = tableContainer.classList.contains('collapsed');
                
                if (isCollapsed) {
                    // Expand
                    tableContainer.classList.remove('collapsed');
                    toggleButton.classList.remove('collapsed');
                    toggleIcon.style.transform = 'rotate(0deg)';
                    toggleButton.setAttribute('aria-expanded', 'true');
                } else {
                    // Collapse
                    tableContainer.classList.add('collapsed');
                    toggleButton.classList.add('collapsed');
                    toggleIcon.style.transform = 'rotate(-90deg)';
                    toggleButton.setAttribute('aria-expanded', 'false');
                }
            });
            
            // Set initial state
            toggleButton.setAttribute('aria-expanded', 'true');
        }
    });
}

// Framework Search Functionality
class FrameworkSearch {
    constructor() {
        // Get both search inputs and their containers
        this.graduateSearchInput = document.getElementById('framework-search');
        this.juniorSearchInput = document.getElementById('framework-search-junior');
        
        // Get search containers for each framework
        this.graduateSearchContainer = document.querySelector('#graduate-ba-framework .search-results-container');
        this.juniorSearchContainer = document.querySelector('#junior-ba-framework .search-results-container');
        
        // Get results lists
        this.graduateResultsList = document.querySelector('#graduate-ba-framework .search-results-list');
        this.juniorResultsList = document.querySelector('#junior-ba-framework .search-results-list');
        
        // Get results counts
        this.graduateResultsCount = document.querySelector('#graduate-ba-framework .results-count');
        this.juniorResultsCount = document.querySelector('#junior-ba-framework .results-count');
        
        // Get clear buttons
        this.graduateClearButton = document.querySelector('#graduate-ba-framework #clear-search');
        this.juniorClearButton = document.querySelector('#junior-ba-framework #clear-search');
        
        this.searchableElements = [];
        this.currentHighlights = [];
        
        this.init();
    }
    
    init() {
        this.buildSearchIndex();
        this.bindEvents();
    }
    
    buildSearchIndex() {
        // Clear existing index
        this.searchableElements = [];
        console.log('Building search index...');
        
        // Index all searchable content from both frameworks
        const frameworks = [
            { id: 'graduate-ba-framework', name: 'Graduate Business Analyst' },
            { id: 'junior-ba-framework', name: 'Junior Business Analyst' }
        ];
        
        frameworks.forEach(frameworkInfo => {
            const framework = document.getElementById(frameworkInfo.id);
            if (!framework) {
                console.log(`Framework not found: ${frameworkInfo.id}`);
                return;
            }
            
            console.log(`Indexing ${frameworkInfo.name} framework...`);
            
            // Index competency titles
            const competencyTitles = framework.querySelectorAll('.competency-summary h4');
            console.log(`Found ${competencyTitles.length} competency titles in ${frameworkInfo.name}`);
            
            competencyTitles.forEach(title => {
                const text = title.textContent.trim();
                const area = this.findParentArea(title);
                const category = this.findParentCategory(title);
                
                this.searchableElements.push({
                    type: 'competency',
                    text: text,
                    element: title,
                    framework: frameworkInfo.name,
                    path: `${frameworkInfo.name} > ${category} > ${area}`,
                    searchText: text.toLowerCase()
                });
            });
            
            // Index competency descriptions
            const descriptions = framework.querySelectorAll('.competency-details p');
            descriptions.forEach(desc => {
                const text = desc.textContent.trim();
                const competencyTitle = this.findCompetencyTitle(desc);
                const area = this.findParentArea(desc);
                const category = this.findParentCategory(desc);
                
                this.searchableElements.push({
                    type: 'description',
                    text: text,
                    element: desc,
                    framework: frameworkInfo.name,
                    path: `${frameworkInfo.name} > ${category} > ${area} > ${competencyTitle}`,
                    searchText: text.toLowerCase()
                });
            });
            
            // Index skills
            const skills = framework.querySelectorAll('.skill-name');
            skills.forEach(skill => {
                const text = skill.textContent.trim();
                const competencyTitle = this.findCompetencyTitle(skill);
                const area = this.findParentArea(skill);
                const category = this.findParentCategory(skill);
                
                this.searchableElements.push({
                    type: 'skill',
                    text: text,
                    element: skill,
                    framework: frameworkInfo.name,
                    path: `${frameworkInfo.name} > ${category} > ${area} > ${competencyTitle}`,
                    searchText: text.toLowerCase()
                });
            });
            
            // Index area titles
            const areaTitles = framework.querySelectorAll('.competency-area-title');
            areaTitles.forEach(title => {
                const text = title.textContent.trim();
                const category = this.findParentCategory(title);
                
                this.searchableElements.push({
                    type: 'area',
                    text: text,
                    element: title,
                    framework: frameworkInfo.name,
                    path: `${frameworkInfo.name} > ${category}`,
                    searchText: text.toLowerCase()
                });
            });
            
            // Index category titles
            const categoryTitles = framework.querySelectorAll('.category-title');
            categoryTitles.forEach(title => {
                const text = title.textContent.trim();
                
                this.searchableElements.push({
                    type: 'category',
                    text: text,
                    element: title,
                    framework: frameworkInfo.name,
                    path: frameworkInfo.name,
                    searchText: text.toLowerCase()
                });
            });
        });
        
        console.log(`Search index built with ${this.searchableElements.length} total elements`);
    }
    
    findParentArea(element) {
        const areaHeader = element.closest('.competency-area')?.querySelector('.competency-area-title');
        return areaHeader ? areaHeader.textContent.trim() : '';
    }
    
    findParentCategory(element) {
        const categoryHeader = element.closest('.competency-category')?.querySelector('.category-title');
        return categoryHeader ? categoryHeader.textContent.trim() : '';
    }
    
    findCompetencyTitle(element) {
        const competencyRow = element.closest('.competency-row');
        const title = competencyRow?.querySelector('.competency-summary h4');
        return title ? title.textContent.trim() : '';
    }
    
    bindEvents() {
        // Bind events for graduate search
        if (this.graduateSearchInput) {
            this.graduateSearchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value, 'graduate');
            });
            
            this.graduateSearchInput.addEventListener('focus', () => {
                if (this.graduateSearchInput.value.trim()) {
                    this.graduateSearchContainer?.classList.remove('hidden');
                }
            });
        }
        
        if (this.graduateClearButton) {
            this.graduateClearButton.addEventListener('click', () => {
                this.clearSearch('graduate');
            });
        }
        
        // Bind events for junior search
        if (this.juniorSearchInput) {
            this.juniorSearchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value, 'junior');
            });
            
            this.juniorSearchInput.addEventListener('focus', () => {
                if (this.juniorSearchInput.value.trim()) {
                    this.juniorSearchContainer?.classList.remove('hidden');
                }
            });
        }
        
        if (this.juniorClearButton) {
            this.juniorClearButton.addEventListener('click', () => {
                this.clearSearch('junior');
            });
        }
        
        // Close results when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.framework-search-container')) {
                this.graduateSearchContainer?.classList.add('hidden');
                this.juniorSearchContainer?.classList.add('hidden');
            }
        });
        
        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.clearSearch('graduate');
                this.clearSearch('junior');
            }
        });
    }
    
    handleSearch(query, frameworkType) {
        const trimmedQuery = query.trim();
        
        if (trimmedQuery.length === 0) {
            this.clearSearch(frameworkType);
            return;
        }
        
        if (trimmedQuery.length < 2) {
            this.getSearchContainer(frameworkType)?.classList.add('hidden');
            this.getClearButton(frameworkType)?.classList.add('hidden');
            return;
        }
        
        this.getClearButton(frameworkType)?.classList.remove('hidden');
        
        const results = this.performSearch(trimmedQuery, frameworkType);
        this.displayResults(results, trimmedQuery, frameworkType);
    }
    
    getSearchContainer(frameworkType) {
        return frameworkType === 'graduate' ? this.graduateSearchContainer : this.juniorSearchContainer;
    }
    
    getResultsList(frameworkType) {
        return frameworkType === 'graduate' ? this.graduateResultsList : this.juniorResultsList;
    }
    
    getResultsCount(frameworkType) {
        return frameworkType === 'graduate' ? this.graduateResultsCount : this.juniorResultsCount;
    }
    
    getClearButton(frameworkType) {
        return frameworkType === 'graduate' ? this.graduateClearButton : this.juniorClearButton;
    }
    
    performSearch(query, frameworkType) {
        const searchTerms = query.toLowerCase().split(/\s+/);
        const results = [];
        
        // Filter search elements by framework type
        const targetFramework = frameworkType === 'graduate' ? 'Graduate Business Analyst' : 'Junior Business Analyst';
        
        this.searchableElements.forEach(item => {
            // Only search within the current framework
            if (item.framework !== targetFramework) return;
            
            let score = 0;
            let matchPositions = [];
            
            // Check if all search terms are found
            const allTermsFound = searchTerms.every(term => {
                const index = item.searchText.indexOf(term);
                if (index !== -1) {
                    matchPositions.push({ term, index, length: term.length });
                    // Boost score for exact matches and position
                    score += term.length * (index === 0 ? 2 : 1);
                    return true;
                }
                return false;
            });
            
            if (allTermsFound) {
                results.push({
                    ...item,
                    score,
                    matchPositions
                });
            }
        });
        
        // Sort by score (higher is better) and then by type priority
        const typePriority = { competency: 4, area: 3, skill: 2, category: 1, description: 0 };
        return results.sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            return typePriority[b.type] - typePriority[a.type];
        });
    }
    
    displayResults(results, query, frameworkType) {
        const resultsList = this.getResultsList(frameworkType);
        const resultsCount = this.getResultsCount(frameworkType);
        const resultsContainer = this.getSearchContainer(frameworkType);
        
        if (!resultsList || !resultsContainer) return;
        
        resultsList.innerHTML = '';
        if (resultsCount) {
            resultsCount.textContent = `${results.length} result${results.length !== 1 ? 's' : ''} found`;
        }
        
        if (results.length === 0) {
            resultsList.innerHTML = '<div class="search-result-item"><div class="search-result-content"><div class="search-result-title">No results found</div></div></div>';
        } else {
            results.slice(0, 10).forEach(result => { // Limit to 10 results
                const resultItem = this.createResultItem(result, query, frameworkType);
                resultsList.appendChild(resultItem);
            });
        }
        
        resultsContainer.classList.remove('hidden');
    }
    
    createResultItem(result, query, frameworkType) {
        const item = document.createElement('div');
        item.className = 'search-result-item';
        
        const icon = this.getTypeIcon(result.type);
        const highlightedText = this.highlightMatches(result.text, query);
        
        item.innerHTML = `
            <div class="search-result-icon">
                <i class="${icon}"></i>
            </div>
            <div class="search-result-content">
                <div class="search-result-title">${highlightedText}</div>
                <div class="search-result-path">${result.path}</div>
            </div>
        `;
        
        item.addEventListener('click', () => {
            this.jumpToResult(result);
            this.getSearchContainer(frameworkType)?.classList.add('hidden');
        });
        
        return item;
    }
    
    getTypeIcon(type) {
        const icons = {
            competency: 'fas fa-clipboard-list',
            area: 'fas fa-folder',
            skill: 'fas fa-star',
            category: 'fas fa-layer-group',
            description: 'fas fa-file-text'
        };
        return icons[type] || 'fas fa-search';
    }
    
    highlightMatches(text, query) {
        const searchTerms = query.toLowerCase().split(/\s+/);
        let highlightedText = text;
        
        searchTerms.forEach(term => {
            const regex = new RegExp(`(${term})`, 'gi');
            highlightedText = highlightedText.replace(regex, '<span class="search-result-match">$1</span>');
        });
        
        return highlightedText;
    }
    
    jumpToResult(result) {
        // Clear any existing highlights
        this.clearHighlights();
        
        // Check if we need to switch frameworks
        const currentDropdown = document.getElementById('pathway-dropdown');
        const currentValue = currentDropdown.value;
        let requiredFramework = null;
        
        // Determine which framework this result belongs to
        if (result.framework === 'Graduate Business Analyst') {
            requiredFramework = 'graduate-ba';
        } else if (result.framework === 'Junior Business Analyst') {
            requiredFramework = 'junior-ba';
        }
        
        // Switch framework if needed
        if (requiredFramework && currentValue !== requiredFramework) {
            currentDropdown.value = requiredFramework;
            // Trigger the change event to switch frameworks
            currentDropdown.dispatchEvent(new Event('change'));
            
            // Wait for framework to load before proceeding
            setTimeout(() => {
                this.jumpToResultElement(result);
            }, 100);
        } else {
            this.jumpToResultElement(result);
        }
    }
    
    jumpToResultElement(result) {
        // Expand parent categories and areas if needed
        this.expandParents(result.element);
        
        // Scroll to element
        result.element.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
        
        // Highlight the element
        this.highlightElement(result.element);
        
        // Clear search
        setTimeout(() => {
            this.clearSearch(); // Clear both frameworks
        }, 500);
    }
    
    expandParents(element) {
        // Expand category if collapsed
        const category = element.closest('.competency-category');
        if (category) {
            const categoryToggle = category.querySelector('.category-toggle');
            const categoryContent = category.querySelector('.category-content');
            if (categoryContent && categoryContent.style.display === 'none') {
                categoryToggle?.click();
            }
        }
        
        // Expand area if collapsed
        const area = element.closest('.competency-area');
        if (area) {
            const areaToggle = area.querySelector('.area-toggle-btn');
            const areaContent = area.querySelector('.competency-table-container');
            if (areaContent && areaContent.style.display === 'none') {
                areaToggle?.click();
            }
        }
    }
    
    highlightElement(element) {
        element.classList.add('search-highlight');
        this.currentHighlights.push(element);
        
        // Remove highlight after 3 seconds
        setTimeout(() => {
            element.classList.remove('search-highlight');
        }, 3000);
    }
    
    clearHighlights() {
        this.currentHighlights.forEach(el => {
            el.classList.remove('search-highlight');
        });
        this.currentHighlights = [];
    }
    
    clearSearch(frameworkType) {
        if (frameworkType === 'graduate' || !frameworkType) {
            if (this.graduateSearchInput) this.graduateSearchInput.value = '';
            this.graduateClearButton?.classList.add('hidden');
            this.graduateSearchContainer?.classList.add('hidden');
        }
        
        if (frameworkType === 'junior' || !frameworkType) {
            if (this.juniorSearchInput) this.juniorSearchInput.value = '';
            this.juniorClearButton?.classList.add('hidden');
            this.juniorSearchContainer?.classList.add('hidden');
        }
        
        this.clearHighlights();
    }
}

// Function to populate missing junior competencies
function populateJuniorCompetencies() {
    console.log('Populating junior competencies...');
    
    // Mapping of competencies to their correct area titles
    const competencyToAreaTitle = {
        'traceability-junior': 'Requirements, Backlog Management and Traceability',
        'analysis-junior': 'Analysis, Options & Feasibility',
        'impact-assessment-junior': 'Analysis, Options & Feasibility',
        'options-feasibility-junior': 'Analysis, Options & Feasibility',
        'technical-concepts-junior': 'Technical Acumen',
        'clear-documentation-junior': 'Technical Acumen',
        'self-learning-junior': 'Self-Learning',
        'learning-from-others-junior': 'Learning From Others',
        'teamwork-junior': 'Teamwork',
        'presenting-multimodal-junior': 'Presenting Information (Multi-Modal)',
        'knowledge-sharing-junior': 'Knowledge Sharing',
        'planning-junior': 'Planning',
        'delivery-junior': 'Delivery',
        'opportunities-junior': 'Opportunities'
    };
    
    // Add competencies that are missing from the HTML
    Object.keys(competencyToAreaTitle).forEach(competencyId => {
        // Check if competency already exists in the DOM
        const existingRow = document.querySelector(`[data-competency="${competencyId}"]`);
        if (!existingRow && competencyEditorData[competencyId]) {
            const data = competencyEditorData[competencyId];
            const areaTitle = competencyToAreaTitle[competencyId];
            addCompetencyToAreaByTitle(competencyId, data, areaTitle);
        }
    });
    
    // Rebuild search index after adding junior competencies
    console.log('Rebuilding search index after populating junior competencies...');
    setTimeout(() => {
        if (window.frameworkSearch) {
            window.frameworkSearch.buildSearchIndex();
            console.log('Search index rebuilt for junior framework');
        }
    }, 100);
}

// Function to add competency to area by searching for area title
function addCompetencyToAreaByTitle(competencyId, data, areaTitle) {
    // Find the junior framework
    const juniorFramework = document.getElementById('junior-ba-framework');
    if (!juniorFramework) return;
    
    // Look for area by title text
    const areaTitles = juniorFramework.querySelectorAll('.competency-area-title');
    let targetArea = null;
    
    areaTitles.forEach(titleElement => {
        const titleText = titleElement.textContent.trim();
        if (titleText.includes(areaTitle) || areaTitle.includes(titleText)) {
            targetArea = titleElement.closest('.competency-area');
        }
    });
    
    if (!targetArea) {
        console.warn(`Could not find area with title: ${areaTitle}, adding to first available table`);
        // Fallback to first available table
        const firstTable = juniorFramework.querySelector('.modern-table tbody');
        if (firstTable) {
            addRowToTable(firstTable, competencyId, data);
        }
        return;
    }
    
    // Look for existing table in this area
    let targetTable = targetArea.querySelector('.modern-table tbody');
    
    // If no table exists, create one
    if (!targetTable) {
        targetTable = createTableForArea(targetArea);
    }
    
    if (targetTable) {
        addRowToTable(targetTable, competencyId, data);
        console.log(`Added competency: ${competencyId} - ${data.title} to area: ${areaTitle}`);
    }
}

// Function to create a table for an area that doesn't have one
function createTableForArea(areaElement) {
    const tableContainer = areaElement.querySelector('.competency-table-container');
    if (!tableContainer) return null;
    
    // Remove any existing empty message
    const emptyMessage = tableContainer.querySelector('.empty-area-message');
    if (emptyMessage) {
        emptyMessage.remove();
    }
    
    // Create table structure
    const tableHTML = `
        <table class="competency-table modern-table">
            <thead>
                <tr>
                    <th class="competency-col">
                        <div class="th-content">
                            <i class="fas fa-clipboard-list"></i>
                            <span>Competency Description</span>
                        </div>
                    </th>
                    <th class="skills-col">
                        <div class="th-content">
                            <i class="fas fa-star"></i>
                            <span>Skills</span>
                        </div>
                    </th>
                    <th class="evidence-col">
                        <div class="th-content">
                            <i class="fas fa-file-alt"></i>
                            <span>Evidence</span>
                        </div>
                    </th>
                    <th class="growth-actions-col">
                        <div class="th-content">
                            <i class="fas fa-arrow-up"></i>
                            <span>Growth Actions</span>
                        </div>
                    </th>
                    <th class="actions-col">
                        <div class="th-content">
                            <i class="fas fa-cog"></i>
                            <span>Actions</span>
                        </div>
                    </th>
                </tr>
            </thead>
            <tbody>
            </tbody>
        </table>
    `;
    
    tableContainer.innerHTML = tableHTML;
    return tableContainer.querySelector('tbody');
}

// Function to add a row to a specific table
function addRowToTable(tableBody, competencyId, data) {
    const row = document.createElement('tr');
    row.className = 'competency-row';
    row.setAttribute('data-competency', competencyId);
    
    row.innerHTML = `
        <td class="competency-text">
            <div class="competency-content">
                <div class="competency-summary">
                    <h4>${data.title}
                        <button class="admin-edit-competency-btn hidden" data-competency="${competencyId}" title="Edit competency">
                            <i class="fas fa-edit"></i>
                        </button>
                    </h4>
                </div>
                <div class="competency-details expanded">
                    <p>${data.description}</p>
                </div>
            </div>
        </td>
        <td class="skills-cell">
            <div class="skills-list">
                ${data.skills.map(skill => `
                    <div class="skill-item">
                        <span class="skill-name">${skill.name}</span>
                        <span class="skill-rating ${skill.rating.toLowerCase()}">${skill.rating}</span>
                    </div>
                `).join('')}
            </div>
        </td>
        <td class="evidence-cell">
            <div class="content-cell">
                <i class="fas fa-plus-circle"></i>
                Add Evidence
            </div>
        </td>
        <td class="growth-actions-cell">
            <div class="content-cell">
                <i class="fas fa-plus-circle"></i>
                Add Growth Actions
            </div>
        </td>
        <td class="actions-cell">
            <div class="actions-container">
                <button class="btn-icon view-guidance-btn" title="View guidance" data-competency="${competencyId}">
                    <i class="fas fa-info-circle"></i>
                </button>
                <button class="btn-icon admin-edit-competency-btn hidden" title="Edit competency" data-competency="${competencyId}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon admin-delete-competency-btn hidden" title="Delete competency" data-competency="${competencyId}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </td>
    `;
    
    tableBody.appendChild(row);
}

// Function to add a competency to a specific area in the junior framework
function addCompetencyToSpecificArea(competencyId, data, areaId) {
    // Find the junior framework
    const juniorFramework = document.getElementById('junior-ba-framework');
    if (!juniorFramework) return;
    
    // First try to find the table with specific ID
    let areaTable = juniorFramework.querySelector(`#${areaId}-table tbody`);
    
    // If that doesn't work, try to find the area by data-area attribute and get its table
    if (!areaTable) {
        const areaButton = juniorFramework.querySelector(`[data-area="${areaId}"]`);
        if (areaButton) {
            const areaContainer = areaButton.closest('.competency-area');
            if (areaContainer) {
                areaTable = areaContainer.querySelector('.modern-table tbody');
            }
        }
    }
    
    // If still not found, just add to the first table in the junior framework
    if (!areaTable) {
        console.warn(`Could not find specific table for area: ${areaId}, adding to first available table`);
        areaTable = juniorFramework.querySelector('.modern-table tbody');
    }
    
    if (!areaTable) {
        console.error(`No tables found in junior framework`);
        return;
    }
    
    const row = document.createElement('tr');
    row.className = 'competency-row';
    row.setAttribute('data-competency', competencyId);
    
    row.innerHTML = `
        <td class="competency-text">
            <div class="competency-content">
                <div class="competency-summary">
                    <h4>${data.title}
                        <button class="admin-edit-competency-btn hidden" data-competency="${competencyId}" title="Edit competency">
                            <i class="fas fa-edit"></i>
                        </button>
                    </h4>
                </div>
                <div class="competency-details expanded">
                    <p>${data.description}</p>
                </div>
            </div>
        </td>
        <td class="skills-cell">
            <div class="skills-list">
                ${data.skills.map(skill => `
                    <div class="skill-item">
                        <span class="skill-name">${skill.name}</span>
                        <span class="skill-rating ${skill.rating.toLowerCase()}">${skill.rating}</span>
                    </div>
                `).join('')}
            </div>
        </td>
        <td class="evidence-cell">
            <div class="content-cell">
                <i class="fas fa-plus-circle"></i>
                Add Evidence
            </div>
        </td>
        <td class="growth-actions-cell">
            <div class="content-cell">
                <i class="fas fa-plus-circle"></i>
                Add Growth Actions
            </div>
        </td>
        <td class="actions-cell">
            <div class="actions-container">
                <button class="btn-icon view-guidance-btn" title="View guidance" data-competency="${competencyId}">
                    <i class="fas fa-info-circle"></i>
                </button>
                <button class="btn-icon admin-edit-competency-btn hidden" title="Edit competency" data-competency="${competencyId}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon admin-delete-competency-btn hidden" title="Delete competency" data-competency="${competencyId}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </td>
    `;
    
    areaTable.appendChild(row);
    console.log(`Added competency: ${competencyId} - ${data.title} to area: ${areaId}`);
}

// Initialize search when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.frameworkSearch = new FrameworkSearch();
})