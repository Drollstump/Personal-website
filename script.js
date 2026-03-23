const universities = {
    'Computer Science': {
        Asia: [
            { name: 'National University of Singapore', rank: 1, ielts: 7.0, sat: 1450, deposit: '$500', fee: '$100', link: 'https://nus.edu.sg' },
            { name: 'Tsinghua University', rank: 2, ielts: 6.5, sat: 1400, deposit: '$300', fee: '$80', link: 'https://tsinghua.edu.cn' },
            { name: 'Nanyang Technological University', rank: 3, ielts: 6.5, sat: 1420, deposit: '$450', fee: '$90', link: 'https://ntu.edu.sg' }
        ],
        Europe: [
            { name: 'ETH Zurich', rank: 1, ielts: 7.0, sat: 1480, deposit: '$600', fee: '$120', link: 'https://ethz.ch' },
            { name: 'University of Cambridge', rank: 2, ielts: 7.5, sat: 1500, deposit: '$800', fee: '$150', link: 'https://cam.ac.uk' }
        ],
        US: [
            { name: 'MIT', rank: 1, ielts: 7.5, sat: 1550, deposit: '$1000', fee: '$85', link: 'https://mit.edu' },
            { name: 'Stanford University', rank: 2, ielts: 7.5, sat: 1540, deposit: '$1000', fee: '$90', link: 'https://stanford.edu' }
        ]
    },
    'Business': {
        Asia: [
            { name: 'INSEAD Singapore', rank: 1, ielts: 7.0, sat: 1400, deposit: '$600', fee: '$150', link: 'https://insead.edu' },
            { name: 'National University of Singapore', rank: 2, ielts: 7.0, sat: 1420, deposit: '$500', fee: '$120', link: 'https://nus.edu.sg' }
        ],
        Europe: [
            { name: 'London Business School', rank: 1, ielts: 7.5, sat: 1480, deposit: '$800', fee: '$180', link: 'https://london.edu' },
            { name: 'INSEAD France', rank: 2, ielts: 7.0, sat: 1450, deposit: '$700', fee: '$170', link: 'https://insead.edu' }
        ],
        US: [
            { name: 'Harvard Business School', rank: 1, ielts: 7.5, sat: 1550, deposit: '$1100', fee: '$250', link: 'https://hbs.edu' },
            { name: 'Stanford Graduate School of Business', rank: 2, ielts: 7.5, sat: 1540, deposit: '$1100', fee: '$240', link: 'https://gsb.stanford.edu' }
        ]
    },
    'Architecture': {
        Asia: [
            { name: 'National University of Singapore', rank: 1, ielts: 7.0, sat: 1400, deposit: '$500', fee: '$100', link: 'https://nus.edu.sg' },
            { name: 'University of Hong Kong', rank: 2, ielts: 6.5, sat: 1380, deposit: '$550', fee: '$110', link: 'https://hku.hk' }
        ],
        Europe: [
            { name: 'ETH Zurich', rank: 1, ielts: 7.0, sat: 1450, deposit: '$600', fee: '$120', link: 'https://ethz.ch' },
            { name: 'UCL Bartlett', rank: 2, ielts: 7.0, sat: 1440, deposit: '$700', fee: '$135', link: 'https://ucl.ac.uk' }
        ],
        US: [
            { name: 'MIT', rank: 1, ielts: 7.5, sat: 1540, deposit: '$1000', fee: '$85', link: 'https://mit.edu' },
            { name: 'Harvard GSD', rank: 2, ielts: 7.5, sat: 1530, deposit: '$1050', fee: '$90', link: 'https://gsd.harvard.edu' }
        ]
    }
};

const news = {
    'Computer Science': [
        { title: 'Google Announces New AI Framework for Developers', date: '2025-10-18', source: 'TechCrunch', link: 'https://techcrunch.com' },
        { title: 'Quantum Computing Breakthrough at Stanford', date: '2025-10-17', source: 'MIT Tech Review', link: 'https://www.technologyreview.com' }
    ],
    'Business': [
        { title: 'Top Startup Funding Trends in Q4 2025', date: '2025-10-19', source: 'Forbes', link: 'https://www.forbes.com' },
        { title: 'New Leadership Strategies for Remote Teams', date: '2025-10-16', source: 'Harvard Business Review', link: 'https://hbr.org' }
    ],
    'Architecture': [
        { title: 'Sustainable Architecture: Building the Future', date: '2025-10-18', source: 'ArchDaily', link: 'https://www.archdaily.com' },
        { title: 'Biomimicry in Modern Design Projects', date: '2025-10-16', source: 'Dezeen', link: 'https://www.dezeen.com' }
    ]
};

const competitions = {
    'Computer Science': [
        { name: 'Google Code Jam 2025', deadline: 'Nov 30, 2025', prize: '$15,000', link: 'https://codingcompetitions.withgoogle.com/codejam' },
        { name: 'Microsoft Imagine Cup', deadline: 'Dec 15, 2025', prize: '$100,000', link: 'https://imaginecup.microsoft.com' }
    ],
    'Business': [
        { name: 'Hult Prize Competition', deadline: 'Nov 25, 2025', prize: '$1,000,000', link: 'https://www.hultprize.org' },
        { name: 'Harvard Business Plan Contest', deadline: 'Dec 5, 2025', prize: '$50,000', link: 'https://www.hbs.edu/business-plan-contest' }
    ],
    'Architecture': [
        { name: 'RIBA Student Design Competition', deadline: 'Dec 1, 2025', prize: '£5,000', link: 'https://www.architecture.com' },
        { name: 'eVolo Skyscraper Competition', deadline: 'Jan 20, 2026', prize: '$5,000', link: 'https://www.evolo.us' }
    ]
};

// ========== STATE ==========
let users = [];
let currentUser = null;
let isSignUp = false;
let currentRegion = 'Asia';
let currentTheme = 'light';

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎓 UniApply загружен успешно!');
    
    // Load data from localStorage
    loadFromLocalStorage();
    
    // Event Listeners для Auth
    document.getElementById('authForm').addEventListener('submit', handleAuth);
    document.getElementById('toggleAuthMode').addEventListener('click', toggleAuthMode);
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('themeToggleMain').addEventListener('click', toggleTheme);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            switchPage(page);
        });
    });
    
    // Region tabs
    document.querySelectorAll('.region-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const region = this.getAttribute('data-region');
            switchRegion(region);
        });
    });
    
    // Academic form
    document.getElementById('academicForm').addEventListener('submit', saveAcademicInfo);
    
    // Application form
    document.getElementById('applicationForm').addEventListener('submit', saveApplication);
    
    // Modal
    document.querySelector('.close').addEventListener('click', closeModal);
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('applicationModal');
        if (event.target === modal) {
            closeModal();
        }
    });
});

// ========== LOCAL STORAGE ==========
function saveToLocalStorage() {
    const data = {
        users: users,
        currentUser: currentUser,
        currentTheme: currentTheme
    };
    localStorage.setItem('universityAppData', JSON.stringify(data));
}

function loadFromLocalStorage() {
    const savedData = localStorage.getItem('universityAppData');
    if (savedData) {
        const data = JSON.parse(savedData);
        users = data.users || [];
        currentUser = data.currentUser;
        currentTheme = data.currentTheme || 'light';
        
        // Apply theme
        document.body.className = currentTheme;
        
        // If user is logged in, show main app
        if (currentUser) {
            showMainApp();
        }
    }
}

// ========== AUTH FUNCTIONS ==========
function handleAuth(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    let faculties = [];
    
    if (isSignUp) {
        // Get selected faculties
        const facultyCheckboxes = document.querySelectorAll('input[name="faculty"]:checked');
        if (facultyCheckboxes.length === 0) {
            alert('❌ Please select at least one faculty!');
            return;
        }
        
        facultyCheckboxes.forEach(checkbox => {
            faculties.push(checkbox.value);
        });
        
        // Регистрация
        if (users.find(user => user.email === email)) {
            alert('❌ Пользователь с таким email уже существует!');
            return;
        }
        
        users.push({ email, password, faculties, academicInfo: {} });
        saveToLocalStorage();
        alert('✅ Регистрация успешна! Теперь войдите.');
        toggleAuthMode();
        return;
    } else {
        // Вход
        const user = users.find(u => u.email === email && u.password === password);
        
        if (!user) {
            alert('❌ Неверный email или пароль! Попробуйте зарегистрироваться.');
            return;
        }
        
        faculties = user.faculties;
    }
    
    currentUser = { email, faculties, applications: [] };
    saveToLocalStorage();
    showMainApp();
}

function toggleAuthMode() {
    isSignUp = !isSignUp;
    
    const authTitle = document.getElementById('authTitle');
    const toggleText = document.getElementById('toggleText');
    const authButton = document.querySelector('.auth-button');
    const facultyGroup = document.getElementById('facultyGroup');
    const toggleBtn = document.getElementById('toggleAuthMode');
    
    if (isSignUp) {
        authTitle.textContent = 'Sign Up';
        toggleText.textContent = 'Already have an account?';
        authButton.textContent = 'Create Account';
        facultyGroup.style.display = 'block';
        toggleBtn.textContent = 'Sign In';
    } else {
        authTitle.textContent = 'Sign In';
        toggleText.textContent = "Don't have an account?";
        authButton.textContent = 'Sign In';
        facultyGroup.style.display = 'none';
        toggleBtn.textContent = 'Sign Up';
    }
}

function toggleTheme() {
    const body = document.body;
    
    if (currentTheme === 'light') {
        body.classList.remove('light');
        body.classList.add('dark');
        currentTheme = 'dark';
    } else {
        body.classList.remove('dark');
        body.classList.add('light');
        currentTheme = 'light';
    }
    
    saveToLocalStorage();
}

function handleLogout() {
    currentUser = null;
    document.getElementById('authScreen').style.display = 'flex';
    document.getElementById('mainApp').style.display = 'none';
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    saveToLocalStorage();
}

function showMainApp() {
    document.getElementById('authScreen').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
    
    loadUniversities();
    loadApplications();
    loadNews();
    loadCompetitions();
    loadProfile();
}

// ========== NAVIGATION ==========
function switchPage(pageName) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-page') === pageName) {
            btn.classList.add('active');
        }
    });
    
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageName + 'Page').classList.add('active');
}

function switchRegion(region) {
    currentRegion = region;
    
    document.querySelectorAll('.region-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-region') === region) {
            tab.classList.add('active');
        }
    });
    
    loadUniversities();
}

// ========== LOAD CONTENT ==========
function loadUniversities() {
    const container = document.getElementById('universityList');
    container.innerHTML = '';
    
    // Get all universities for user's faculties
    const allUniversities = [];
    currentUser.faculties.forEach(faculty => {
        if (universities[faculty] && universities[faculty][currentRegion]) {
            universities[faculty][currentRegion].forEach(uni => {
                // Check if university already exists (avoid duplicates)
                if (!allUniversities.find(u => u.name === uni.name)) {
                    allUniversities.push(uni);
                }
            });
        }
    });
    
    // Sort by rank
    allUniversities.sort((a, b) => a.rank - b.rank);
    
    allUniversities.forEach(uni => {
        const isApplied = currentUser.applications?.some(app => app.universityName === uni.name);
        
        const card = document.createElement('div');
        card.className = 'university-card';
        card.innerHTML = `
            <div class="university-rank">Rank #${uni.rank}</div>
            <h3 class="university-name">${uni.name}</h3>
            <div class="university-requirements">
                <div class="requirement-item">
                    <span class="requirement-label">IELTS:</span>
                    <span class="requirement-value">${uni.ielts}</span>
                </div>
                <div class="requirement-item">
                    <span class="requirement-label">SAT:</span>
                    <span class="requirement-value">${uni.sat}</span>
                </div>
                <div class="requirement-item">
                    <span class="requirement-label">Deposit:</span>
                    <span class="requirement-value">${uni.deposit}</span>
                </div>
                <div class="requirement-item">
                    <span class="requirement-label">Application Fee:</span>
                    <span class="requirement-value">${uni.fee}</span>
                </div>
            </div>
            <div class="university-actions">
                <a href="${uni.link}" target="_blank" class="university-link">
                    Visit Website →
                </a>
                <button class="apply-button" onclick="openApplicationModal('${uni.name}', '${uni.link}')" ${isApplied ? 'disabled style="opacity: 0.5;"' : ''}>
                    ${isApplied ? '✓ Applied' : 'Apply Now'}
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

function loadApplications() {
    const container = document.getElementById('applicationsList');
    container.innerHTML = '';
    
    if (!currentUser.applications || currentUser.applications.length === 0) {
        container.innerHTML = '<p>No applications yet. Start by applying to universities!</p>';
        return;
    }
    
    currentUser.applications.forEach((app, index) => {
        const card = document.createElement('div');
        card.className = 'application-card';
        card.innerHTML = `
            <div class="application-header">
                <h3 class="application-university">${app.universityName}</h3>
                <span class="application-status status-${app.status.toLowerCase().replace(' ', '-')}">${app.status}</span>
            </div>
            <div class="application-details">
                <div class="application-detail">
                    <span class="detail-label">Application Date</span>
                    <span class="detail-value">${app.date}</span>
                </div>
                <div class="application-detail">
                    <span class="detail-label">Last Updated</span>
                    <span class="detail-value">${app.lastUpdated}</span>
                </div>
                <div class="application-detail">
                    <span class="detail-label">University Link</span>
                    <a href="${app.link}" target="_blank" class="detail-value">Visit Website</a>
                </div>
            </div>
            ${app.notes ? `<div class="application-notes"><strong>Notes:</strong> ${app.notes}</div>` : ''}
            <div class="application-actions">
                <button class="edit-button" onclick="editApplication(${index})">Edit</button>
                <button class="delete-button" onclick="deleteApplication(${index})">Delete</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function loadNews() {
    const container = document.getElementById('newsList');
    container.innerHTML = '';
    
    // Get all news for user's faculties
    const allNews = [];
    currentUser.faculties.forEach(faculty => {
        if (news[faculty]) {
            news[faculty].forEach(item => {
                allNews.push({...item, faculty});
            });
        }
    });
    
    // Sort by date
    allNews.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    allNews.forEach(item => {
        const card = document.createElement('div');
        card.className = 'news-card';
        card.innerHTML = `
            <div class="news-faculty-tag">${item.faculty}</div>
            <h3 class="news-title">
                <a href="${item.link}" target="_blank" style="color: inherit; text-decoration: none;">
                    ${item.title}
                </a>
            </h3>
            <div class="news-meta">
                <span>📅 ${item.date}</span>
                <span>📰 ${item.source}</span>
            </div>
            <a href="${item.link}" target="_blank" class="news-link" style="display: inline-block; margin-top: 10px; color: #667eea; text-decoration: none; font-weight: 600;">
                Read Full Article →
            </a>
        `;
        container.appendChild(card);
    });
}

function loadCompetitions() {
    const container = document.getElementById('competitionsList');
    container.innerHTML = '';
    
    // Get all competitions for user's faculties
    const allCompetitions = [];
    currentUser.faculties.forEach(faculty => {
        if (competitions[faculty]) {
            competitions[faculty].forEach(comp => {
                allCompetitions.push({...comp, faculty});
            });
        }
    });
    
    allCompetitions.forEach(comp => {
        const card = document.createElement('div');
        card.className = 'competition-card';
        card.innerHTML = `
            <div class="competition-faculty-tag">${comp.faculty}</div>
            <h3 class="competition-name">${comp.name}</h3>
            <div class="competition-info">
                <div class="competition-detail">
                    <span><strong>Deadline:</strong></span>
                    <span>${comp.deadline}</span>
                </div>
                <div class="competition-detail">
                    <span><strong>Prize:</strong></span>
                    <span class="competition-prize">${comp.prize}</span>
                </div>
            </div>
            <a href="${comp.link}" target="_blank" class="competition-link">
                Register Now →
            </a>
        `;
        container.appendChild(card);
    });
}

function loadProfile() {
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('profileFaculties').textContent = currentUser.faculties.join(', ');
    
    // Load academic info if exists
    const userData = users.find(u => u.email === currentUser.email);
    if (userData && userData.academicInfo) {
        document.getElementById('ieltsScore').value = userData.academicInfo.ielts || '';
        document.getElementById('satScore').value = userData.academicInfo.sat || '';
        document.getElementById('motivationalLetter').value = userData.academicInfo.motivationalLetter || '';
        document.getElementById('certificates').value = userData.academicInfo.certificates || '';
    }
}

// ========== APPLICATION MANAGEMENT ==========
function openApplicationModal(universityName, universityLink) {
    document.getElementById('modalUniversityName').textContent = universityName;
    document.getElementById('applyUniversityName').value = universityName;
    document.getElementById('applyUniversityLink').value = universityLink;
    document.getElementById('applicationDate').value = new Date().toISOString().split('T')[0];
    
    document.getElementById('applicationModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('applicationModal').style.display = 'none';
}

function saveApplication(e) {
    e.preventDefault();
    
    const universityName = document.getElementById('applyUniversityName').value;
    const universityLink = document.getElementById('applyUniversityLink').value;
    const status = document.getElementById('applicationStatus').value;
    const date = document.getElementById('applicationDate').value;
    const notes = document.getElementById('applicationNotes').value;
    
    if (!currentUser.applications) {
        currentUser.applications = [];
    }
    
    // Check if application already exists
    const existingIndex = currentUser.applications.findIndex(app => app.universityName === universityName);
    
    const application = {
        universityName,
        link: universityLink,
        status,
        date,
        lastUpdated: new Date().toISOString().split('T')[0],
        notes
    };
    
    if (existingIndex !== -1) {
        // Update existing application
        currentUser.applications[existingIndex] = application;
    } else {
        // Add new application
        currentUser.applications.push(application);
    }
    
    // Update user in users array
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    if (userIndex !== -1) {
        users[userIndex] = {...users[userIndex], applications: currentUser.applications};
    }
    
    saveToLocalStorage();
    closeModal();
    loadApplications();
    loadUniversities(); // Refresh to update apply buttons
    
    alert('✅ Application saved successfully!');
}

function editApplication(index) {
    const app = currentUser.applications[index];
    openApplicationModal(app.universityName, app.link);
    
    // Fill form with existing data
    document.getElementById('applicationStatus').value = app.status;
    document.getElementById('applicationDate').value = app.date;
    document.getElementById('applicationNotes').value = app.notes || '';
}

function deleteApplication(index) {
    if (confirm('Are you sure you want to delete this application?')) {
        currentUser.applications.splice(index, 1);
        
        // Update user in users array
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        if (userIndex !== -1) {
            users[userIndex].applications = currentUser.applications;
        }
        
        saveToLocalStorage();
        loadApplications();
        loadUniversities(); // Refresh to update apply buttons
    }
}

// ========== ACADEMIC INFO ==========
function saveAcademicInfo(e) {
    e.preventDefault();
    
    const academicInfo = {
        ielts: document.getElementById('ieltsScore').value,
        sat: document.getElementById('satScore').value,
        motivationalLetter: document.getElementById('motivationalLetter').value,
        certificates: document.getElementById('certificates').value
    };
    
    // Update current user
    currentUser.academicInfo = academicInfo;
    
    // Update user in users array
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    if (userIndex !== -1) {
        users[userIndex].academicInfo = academicInfo;
    }
    
    saveToLocalStorage();
    alert('✅ Academic information saved successfully!');
}

// Add this CSS for faculty tags
const style = document.createElement('style');
style.textContent = `
    .news-faculty-tag, .competition-faculty-tag {
        display: inline-block;
        padding: 3px 8px;
        background: #667eea;
        color: white;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 600;
        margin-bottom: 10px;
    }
    
    .application-notes {
        margin: 15px 0;
        padding: 10px;
        background: rgba(102, 126, 234, 0.1);
        border-radius: 8px;
        font-size: 14px;
    }
`;
document.head.appendChild(style);