// Application State
let currentUser = null;
let currentSection = 'dashboard';
let complaints = [];
let users = [];
let departments = [];
let map = null;

// Mock Data from JSON
const mockData = {
  complaints: [
    {
      id: "CMP001",
      title: "Large pothole on MG Road",
      description: "Deep pothole causing traffic issues and vehicle damage. Urgent repair needed.",
      category: "Roads",
      status: "In Progress",
      priority: "High",
      location: "MG Road, Bangalore",
      lat: 12.9716,
      lng: 77.5946,
      reportedBy: "Rahul Sharma",
      reportedDate: "2025-01-02",
      upvotes: 23,
      department: "Public Works Department",
      images: ["pothole1.jpg"],
      comments: [
        { id: 1, author: "Priya K", text: "This is really dangerous, especially during night time", date: "2025-01-03" },
        { id: 2, author: "Officer Singh", text: "Repair team has been dispatched. Work will begin tomorrow.", date: "2025-01-04" }
      ]
    },
    {
      id: "CMP002",
      title: "Garbage not collected for 3 days",
      description: "Overflowing garbage bins in residential area causing health hazard and bad smell.",
      category: "Sanitation",
      status: "Pending",
      priority: "Medium",
      location: "Koramangala, Bangalore",
      lat: 12.9352,
      lng: 77.6245,
      reportedBy: "Priya Reddy",
      reportedDate: "2025-01-03",
      upvotes: 15,
      department: "Sanitation Department",
      images: ["garbage1.jpg"],
      comments: [
        { id: 3, author: "Amit Kumar", text: "Same issue in our area too", date: "2025-01-03" }
      ]
    },
    {
      id: "CMP003",
      title: "Street light not working",
      description: "Street light pole number 45 not functioning for past week, causing safety concerns.",
      category: "Electricity",
      status: "Resolved",
      priority: "Low",
      location: "Brigade Road, Bangalore",
      lat: 12.9716,
      lng: 77.6083,
      reportedBy: "Amit Kumar",
      reportedDate: "2024-12-28",
      upvotes: 8,
      department: "Electricity Board",
      images: ["streetlight1.jpg"],
      comments: [
        { id: 4, author: "Electric Dept", text: "Light has been repaired and is now working properly", date: "2025-01-02" }
      ]
    },
    {
      id: "CMP004",
      title: "Water leakage from main pipe",
      description: "Continuous water leakage causing road damage and water wastage.",
      category: "Water",
      status: "In Progress",
      priority: "High",
      location: "Whitefield, Bangalore",
      lat: 12.9698,
      lng: 77.7500,
      reportedBy: "Sneha Patel",
      reportedDate: "2025-01-01",
      upvotes: 31,
      department: "Water Board",
      images: ["waterleak1.jpg"],
      comments: [
        { id: 5, author: "Water Board", text: "Repair work is in progress. Should be completed by this weekend.", date: "2025-01-04" }
      ]
    },
    {
      id: "CMP005",
      title: "Broken sidewalk tiles",
      description: "Multiple tiles are broken making it difficult for pedestrians to walk safely.",
      category: "Roads",
      status: "Pending",
      priority: "Medium",
      location: "Indiranagar, Bangalore",
      lat: 12.9719,
      lng: 77.6412,
      reportedBy: "Karthik Rao",
      reportedDate: "2025-01-04",
      upvotes: 12,
      department: "Public Works Department",
      images: [],
      comments: []
    }
  ],
  users: [
    { id: "USR001", name: "Rahul Sharma", email: "rahul@example.com", role: "citizen", complaints: 5, upvotes: 45 },
    { id: "USR002", name: "Officer Singh", email: "singh@pwd.gov.in", role: "authority", department: "Public Works", resolved: 23 },
    { id: "USR003", name: "Admin User", email: "admin@civic.gov.in", role: "admin", permissions: ["all"] },
    { id: "USR004", name: "Priya Reddy", email: "priya@example.com", role: "citizen", complaints: 3, upvotes: 28 },
    { id: "USR005", name: "Sanitation Officer", email: "sanitation@gov.in", role: "authority", department: "Sanitation", resolved: 18 }
  ],
  departments: [
    { id: "DEPT001", name: "Public Works Department", description: "Roads, bridges, and infrastructure", contactEmail: "pwd@gov.in", activeComplaints: 45 },
    { id: "DEPT002", name: "Sanitation Department", description: "Garbage collection and cleanliness", contactEmail: "sanitation@gov.in", activeComplaints: 32 },
    { id: "DEPT003", name: "Electricity Board", description: "Street lights and power supply", contactEmail: "electricity@gov.in", activeComplaints: 18 },
    { id: "DEPT004", name: "Water Board", description: "Water supply and drainage", contactEmail: "water@gov.in", activeComplaints: 27 }
  ],
  analytics: {
    totalComplaints: 1247,
    resolvedComplaints: 892,
    pendingComplaints: 245,
    inProgressComplaints: 110,
    avgResolutionTime: 5.2,
    topCategories: [
      { name: "Roads", count: 345 },
      { name: "Sanitation", count: 289 },
      { name: "Water", count: 234 },
      { name: "Electricity", count: 198 },
      { name: "Parks", count: 181 }
    ]
  }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupEventListeners();
});

function initializeApp() {
  complaints = [...mockData.complaints];
  users = [...mockData.users];
  departments = [...mockData.departments];
  
  // Check if user is logged in (simulate with sessionStorage)
  const savedUser = sessionStorage.getItem('currentUser');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    showMainApp();
  } else {
    showLandingPage();
  }
}

function setupEventListeners() {
  // Navigation buttons
  document.getElementById('loginBtn').addEventListener('click', () => showLoginModal());
  document.getElementById('registerBtn').addEventListener('click', () => showRegisterModal());
  document.getElementById('logoutBtn').addEventListener('click', logout);
  
  // Auth form
  document.getElementById('authForm').addEventListener('submit', handleAuth);
  
  // Report form
  document.getElementById('reportForm').addEventListener('submit', handleReportSubmission);
  
  // Image preview
  document.getElementById('issueImages').addEventListener('change', handleImagePreview);
  
  // Add user form
  document.getElementById('addUserForm').addEventListener('submit', handleAddUser);
}

// Authentication Functions
function showLoginModal() {
  document.getElementById('authModalTitle').textContent = 'Login';
  document.getElementById('authSubmitBtn').textContent = 'Login';
  document.getElementById('authSwitchText').textContent = "Don't have an account?";
  document.getElementById('authSwitchLink').textContent = 'Register';
  document.getElementById('registerFields').classList.add('hidden');
  showModal('authModal');
}

function showRegisterModal() {
  document.getElementById('authModalTitle').textContent = 'Register';
  document.getElementById('authSubmitBtn').textContent = 'Register';
  document.getElementById('authSwitchText').textContent = "Already have an account?";
  document.getElementById('authSwitchLink').textContent = 'Login';
  document.getElementById('registerFields').classList.remove('hidden');
  showModal('authModal');
}

function toggleAuthMode() {
  const isLogin = document.getElementById('authModalTitle').textContent === 'Login';
  if (isLogin) {
    showRegisterModal();
  } else {
    showLoginModal();
  }
}

function handleAuth(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const email = document.getElementById('authEmail').value;
  const password = document.getElementById('authPassword').value;
  
  const isLogin = document.getElementById('authModalTitle').textContent === 'Login';
  
  if (isLogin) {
    // Mock login validation
    let user = users.find(u => u.email === email);
    if (!user && email === 'demo@citizen.com') {
      user = { id: 'USR_DEMO', name: 'Demo Citizen', email, role: 'citizen' };
    } else if (!user && email === 'demo@authority.com') {
      user = { id: 'USR_AUTH', name: 'Demo Authority', email, role: 'authority', department: 'Public Works' };
    } else if (!user && email === 'demo@admin.com') {
      user = { id: 'USR_ADMIN', name: 'Demo Admin', email, role: 'admin' };
    }
    
    if (user) {
      currentUser = user;
      sessionStorage.setItem('currentUser', JSON.stringify(user));
      hideModal('authModal');
      showMainApp();
      showMessage('Login successful!', 'success');
    } else {
      showMessage('Invalid credentials. Try demo@citizen.com, demo@authority.com, or demo@admin.com', 'error');
    }
  } else {
    // Mock registration
    const name = document.getElementById('authName').value;
    const role = document.getElementById('authRole').value;
    
    const newUser = {
      id: 'USR_' + Date.now(),
      name,
      email,
      role,
      complaints: 0,
      upvotes: 0
    };
    
    users.push(newUser);
    currentUser = newUser;
    sessionStorage.setItem('currentUser', JSON.stringify(newUser));
    hideModal('authModal');
    showMainApp();
    showMessage('Registration successful!', 'success');
  }
  
  document.getElementById('authForm').reset();
}

function logout() {
  currentUser = null;
  sessionStorage.removeItem('currentUser');
  showLandingPage();
  showMessage('Logged out successfully', 'success');
}

// UI Management Functions
function showLandingPage() {
  document.getElementById('landingPage').classList.remove('hidden');
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('loginBtn').classList.remove('hidden');
  document.getElementById('registerBtn').classList.remove('hidden');
  document.getElementById('userMenu').classList.add('hidden');
}

function showMainApp() {
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  document.getElementById('loginBtn').classList.add('hidden');
  document.getElementById('registerBtn').classList.add('hidden');
  document.getElementById('userMenu').classList.remove('hidden');
  document.getElementById('userName').textContent = currentUser.name;
  
  // Set user role for CSS visibility
  document.body.setAttribute('data-user-role', currentUser.role);
  
  // Show appropriate dashboard
  showSection('dashboard');
}

function showSection(sectionName) {
  // Hide all sections
  document.querySelectorAll('.content-section').forEach(section => {
    section.classList.add('hidden');
  });
  
  // Remove active class from all nav items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Show selected section
  document.getElementById(sectionName).classList.remove('hidden');
  
  // Add active class to corresponding nav item
  const activeNavItem = document.querySelector(`[onclick="showSection('${sectionName}')"]`);
  if (activeNavItem) {
    activeNavItem.classList.add('active');
  }
  
  currentSection = sectionName;
  
  // Load section-specific content
  switch (sectionName) {
    case 'dashboard':
      loadDashboard();
      break;
    case 'myComplaints':
      loadMyComplaints();
      break;
    case 'communityIssues':
      loadCommunityIssues();
      break;
    case 'assignedComplaints':
      loadAssignedComplaints();
      break;
    case 'userManagement':
      loadUserManagement();
      break;
    case 'departmentManagement':
      loadDepartmentManagement();
      break;
    case 'mapView':
      loadMapView();
      break;
    case 'analytics':
      loadAnalytics();
      break;
  }
}

// Dashboard Functions
function loadDashboard() {
  let dashboardHTML = '';
  
  if (currentUser.role === 'citizen') {
    dashboardHTML = generateCitizenDashboard();
  } else if (currentUser.role === 'authority') {
    dashboardHTML = generateAuthorityDashboard();
  } else if (currentUser.role === 'admin') {
    dashboardHTML = generateAdminDashboard();
  }
  
  document.getElementById('dashboardContent').innerHTML = dashboardHTML;
}

function generateCitizenDashboard() {
  const userComplaints = complaints.filter(c => c.reportedBy === currentUser.name);
  const recentComplaints = complaints.slice(0, 3);
  
  return `
    <div class="dashboard-stats">
      <div class="stat-card">
        <div class="stat-number">${userComplaints.length}</div>
        <div class="stat-label">My Reports</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${userComplaints.filter(c => c.status === 'Resolved').length}</div>
        <div class="stat-label">Resolved</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${userComplaints.filter(c => c.status === 'Pending').length}</div>
        <div class="stat-label">Pending</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${currentUser.upvotes || 0}</div>
        <div class="stat-label">Total Upvotes</div>
      </div>
    </div>
    
    <div class="recent-activity">
      <h3>Recent Community Issues</h3>
      <div class="activity-list">
        ${recentComplaints.map(complaint => `
          <div class="activity-item" onclick="showIssueDetail('${complaint.id}')">
            <div class="activity-icon">📍</div>
            <div class="activity-text">
              <strong>${complaint.title}</strong> - ${complaint.location}
              <br><small>${complaint.category} • ${complaint.status} • ${complaint.upvotes} upvotes</small>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function generateAuthorityDashboard() {
  const assignedComplaints = complaints.filter(c => 
    c.department === currentUser.department || c.department.includes(currentUser.department)
  );
  const pendingCount = assignedComplaints.filter(c => c.status === 'Pending').length;
  const inProgressCount = assignedComplaints.filter(c => c.status === 'In Progress').length;
  
  return `
    <div class="dashboard-stats">
      <div class="stat-card">
        <div class="stat-number">${assignedComplaints.length}</div>
        <div class="stat-label">Total Assigned</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${pendingCount}</div>
        <div class="stat-label">Pending Review</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${inProgressCount}</div>
        <div class="stat-label">In Progress</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${currentUser.resolved || 0}</div>
        <div class="stat-label">Resolved</div>
      </div>
    </div>
    
    <div class="recent-activity">
      <h3>Priority Issues</h3>
      <div class="activity-list">
        ${assignedComplaints.filter(c => c.priority === 'High' || c.priority === 'Critical').slice(0, 3).map(complaint => `
          <div class="activity-item" onclick="showIssueDetail('${complaint.id}')">
            <div class="activity-icon">⚠️</div>
            <div class="activity-text">
              <strong>${complaint.title}</strong> - ${complaint.location}
              <br><small>${complaint.priority} Priority • ${complaint.upvotes} upvotes</small>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function generateAdminDashboard() {
  const { analytics } = mockData;
  
  return `
    <div class="dashboard-stats">
      <div class="stat-card">
        <div class="stat-number">${analytics.totalComplaints}</div>
        <div class="stat-label">Total Complaints</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${analytics.resolvedComplaints}</div>
        <div class="stat-label">Resolved</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${analytics.pendingComplaints}</div>
        <div class="stat-label">Pending</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${analytics.avgResolutionTime} days</div>
        <div class="stat-label">Avg Resolution</div>
      </div>
    </div>
    
    <div class="recent-activity">
      <h3>System Overview</h3>
      <div class="activity-list">
        <div class="activity-item">
          <div class="activity-icon">👥</div>
          <div class="activity-text">
            <strong>${users.length}</strong> Total Users
            <br><small>${users.filter(u => u.role === 'citizen').length} Citizens • ${users.filter(u => u.role === 'authority').length} Authorities</small>
          </div>
        </div>
        <div class="activity-item">
          <div class="activity-icon">🏢</div>
          <div class="activity-text">
            <strong>${departments.length}</strong> Active Departments
            <br><small>Managing various civic services</small>
          </div>
        </div>
        <div class="activity-item">
          <div class="activity-icon">📈</div>
          <div class="activity-text">
            <strong>Resolution Rate: ${Math.round((analytics.resolvedComplaints / analytics.totalComplaints) * 100)}%</strong>
            <br><small>Improving community satisfaction</small>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Issue Reporting Functions
function handleImagePreview(e) {
  const files = e.target.files;
  const preview = document.getElementById('imagePreview');
  preview.innerHTML = '';
  
  Array.from(files).forEach(file => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.style.width = '80px';
      img.style.height = '80px';
      img.style.objectFit = 'cover';
      img.style.borderRadius = 'var(--radius-base)';
      img.style.border = '1px solid var(--color-border)';
      preview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}

function handleReportSubmission(e) {
  e.preventDefault();
  
  const formData = {
    id: 'CMP' + String(complaints.length + 1).padStart(3, '0'),
    title: document.getElementById('issueTitle').value,
    description: document.getElementById('issueDescription').value,
    category: document.getElementById('issueCategory').value,
    priority: document.getElementById('issuePriority').value,
    location: document.getElementById('issueLocation').value,
    status: 'Pending',
    reportedBy: currentUser.name,
    reportedDate: new Date().toISOString().split('T')[0],
    upvotes: 0,
    department: getDepartmentByCategory(document.getElementById('issueCategory').value),
    images: [],
    comments: [],
    lat: 12.9716 + (Math.random() - 0.5) * 0.1,
    lng: 77.5946 + (Math.random() - 0.5) * 0.1
  };
  
  complaints.unshift(formData);
  document.getElementById('reportForm').reset();
  document.getElementById('imagePreview').innerHTML = '';
  
  showMessage('Issue reported successfully!', 'success');
  showSection('myComplaints');
}

function getDepartmentByCategory(category) {
  const categoryDeptMap = {
    'Roads': 'Public Works Department',
    'Sanitation': 'Sanitation Department',
    'Electricity': 'Electricity Board',
    'Water': 'Water Board',
    'Parks': 'Public Works Department',
    'Traffic': 'Traffic Police',
    'Environment': 'Environment Department',
    'Others': 'General Administration'
  };
  return categoryDeptMap[category] || 'General Administration';
}

// Complaints Display Functions
function loadMyComplaints() {
  const userComplaints = complaints.filter(c => c.reportedBy === currentUser.name);
  displayComplaints(userComplaints, 'myComplaintsList');
}

function loadCommunityIssues() {
  displayComplaints(complaints, 'communityIssuesList');
}

function loadAssignedComplaints() {
  const assignedComplaints = complaints.filter(c => 
    c.department === currentUser.department || c.department.includes(currentUser.department)
  );
  displayComplaints(assignedComplaints, 'assignedComplaintsList', true);
}

function displayComplaints(complaintsToShow, containerId, showActions = false) {
  const container = document.getElementById(containerId);
  
  if (complaintsToShow.length === 0) {
    container.innerHTML = '<div class="loading">No issues found</div>';
    return;
  }
  
  container.innerHTML = complaintsToShow.map(complaint => `
    <div class="complaint-card" onclick="showIssueDetail('${complaint.id}')">
      <div class="complaint-header">
        <h3 class="complaint-title">${complaint.title}</h3>
        <div class="status status--${complaint.status.toLowerCase().replace(' ', '-')}">${complaint.status}</div>
      </div>
      <div class="complaint-meta">
        <span class="complaint-badge complaint-badge--category">${complaint.category}</span>
        <span class="complaint-badge complaint-badge--priority-${complaint.priority.toLowerCase()}">${complaint.priority}</span>
        <span>📍 ${complaint.location}</span>
        <span>📅 ${complaint.reportedDate}</span>
      </div>
      <p class="complaint-description">${complaint.description}</p>
      <div class="complaint-footer">
        <span>Reported by: ${complaint.reportedBy}</span>
        <div class="complaint-upvotes" onclick="event.stopPropagation(); upvoteComplaint('${complaint.id}')">
          👍 ${complaint.upvotes}
        </div>
      </div>
      ${showActions ? `
        <div class="complaint-actions" onclick="event.stopPropagation();">
          <select onchange="updateComplaintStatus('${complaint.id}', this.value)">
            <option value="">Update Status</option>
            <option value="In Progress" ${complaint.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
            <option value="Resolved" ${complaint.status === 'Resolved' ? 'selected' : ''}>Resolved</option>
          </select>
        </div>
      ` : ''}
    </div>
  `).join('');
}

function filterCommunityIssues() {
  const categoryFilter = document.getElementById('communityFilter').value;
  const statusFilter = document.getElementById('statusFilter').value;
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  
  let filteredComplaints = complaints.filter(complaint => {
    const matchesCategory = categoryFilter === 'all' || complaint.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || complaint.status === statusFilter;
    const matchesSearch = complaint.title.toLowerCase().includes(searchTerm) || 
                         complaint.description.toLowerCase().includes(searchTerm) ||
                         complaint.location.toLowerCase().includes(searchTerm);
    
    return matchesCategory && matchesStatus && matchesSearch;
  });
  
  displayComplaints(filteredComplaints, 'communityIssuesList');
}

function upvoteComplaint(complaintId) {
  const complaint = complaints.find(c => c.id === complaintId);
  if (complaint) {
    complaint.upvotes += 1;
    // Refresh current section
    if (currentSection === 'communityIssues') {
      filterCommunityIssues();
    } else if (currentSection === 'myComplaints') {
      loadMyComplaints();
    } else if (currentSection === 'assignedComplaints') {
      loadAssignedComplaints();
    }
    showMessage('Upvoted successfully!', 'success');
  }
}

function updateComplaintStatus(complaintId, newStatus) {
  if (!newStatus) return;
  
  const complaint = complaints.find(c => c.id === complaintId);
  if (complaint) {
    complaint.status = newStatus;
    loadAssignedComplaints();
    showMessage(`Status updated to ${newStatus}`, 'success');
  }
}

// Issue Detail Modal
function showIssueDetail(complaintId) {
  const complaint = complaints.find(c => c.id === complaintId);
  if (!complaint) return;
  
  const canManage = currentUser.role === 'authority' && 
    (complaint.department === currentUser.department || complaint.department.includes(currentUser.department));
  
  const modalContent = `
    <div class="issue-detail">
      <div class="issue-detail-header">
        <h2>${complaint.title}</h2>
        <div class="issue-detail-meta">
          <span class="status status--${complaint.status.toLowerCase().replace(' ', '-')}">${complaint.status}</span>
          <span class="complaint-badge complaint-badge--category">${complaint.category}</span>
          <span class="complaint-badge complaint-badge--priority-${complaint.priority.toLowerCase()}">${complaint.priority}</span>
        </div>
        <p><strong>📍 Location:</strong> ${complaint.location}</p>
        <p><strong>🏢 Department:</strong> ${complaint.department}</p>
        <p><strong>👤 Reported by:</strong> ${complaint.reportedBy} on ${complaint.reportedDate}</p>
      </div>
      
      <div class="issue-detail-body">
        <h4>Description</h4>
        <p>${complaint.description}</p>
        
        ${complaint.images.length > 0 ? `
          <h4>Images</h4>
          <div class="issue-images">
            ${complaint.images.map(img => `<img src="https://via.placeholder.com/200x150?text=Issue+Image" alt="Issue image">`).join('')}
          </div>
        ` : ''}
        
        <div class="issue-actions">
          <button class="btn btn--outline" onclick="upvoteComplaint('${complaint.id}'); updateIssueModal('${complaint.id}')">
            👍 Upvote (${complaint.upvotes})
          </button>
          ${canManage ? `
            <select id="statusUpdate" class="form-control" style="display: inline-block; width: auto;">
              <option value="">Update Status</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            <button class="btn btn--primary" onclick="updateStatusFromModal('${complaint.id}')">Update</button>
          ` : ''}
        </div>
        
        ${canManage ? `
          <div class="status-update-form">
            <h4>Add Update</h4>
            <textarea id="updateComment" class="form-control" placeholder="Add a comment about the progress..."></textarea>
            <button class="btn btn--primary" onclick="addStatusComment('${complaint.id}')">Add Comment</button>
          </div>
        ` : ''}
      </div>
      
      <div class="comments-section">
        <h4>Comments & Updates</h4>
        <div class="comments-list">
          ${complaint.comments.map(comment => `
            <div class="comment">
              <div class="comment-header">
                <span class="comment-author">${comment.author}</span>
                <span class="comment-date">${comment.date}</span>
              </div>
              <div class="comment-text">${comment.text}</div>
            </div>
          `).join('')}
        </div>
        
        <div class="comment-form">
          <textarea id="newComment" class="form-control" placeholder="Add a comment..."></textarea>
          <button class="btn btn--primary" onclick="addComment('${complaint.id}')">Post Comment</button>
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('issueModalContent').innerHTML = modalContent;
  showModal('issueModal');
}

function updateIssueModal(complaintId) {
  hideModal('issueModal');
  setTimeout(() => showIssueDetail(complaintId), 100);
}

function updateStatusFromModal(complaintId) {
  const newStatus = document.getElementById('statusUpdate').value;
  if (newStatus) {
    updateComplaintStatus(complaintId, newStatus);
    updateIssueModal(complaintId);
  }
}

function addStatusComment(complaintId) {
  const comment = document.getElementById('updateComment').value;
  if (comment.trim()) {
    addComment(complaintId, comment);
    document.getElementById('updateComment').value = '';
  }
}

function addComment(complaintId, customText = null) {
  const complaint = complaints.find(c => c.id === complaintId);
  const commentText = customText || document.getElementById('newComment').value;
  
  if (complaint && commentText.trim()) {
    complaint.comments.push({
      id: complaint.comments.length + 1,
      author: currentUser.name,
      text: commentText,
      date: new Date().toISOString().split('T')[0]
    });
    
    if (!customText) {
      document.getElementById('newComment').value = '';
    }
    updateIssueModal(complaintId);
    showMessage('Comment added successfully!', 'success');
  }
}

// Map Functions
function loadMapView() {
  setTimeout(() => {
    initializeMap();
  }, 100);
}

function initializeMap() {
  if (map) {
    map.remove();
  }
  
  map = L.map('map').setView([12.9716, 77.5946], 11);
  
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);
  
  complaints.forEach(complaint => {
    if (complaint.lat && complaint.lng) {
      let markerColor = '#f39c12'; // pending
      if (complaint.status === 'In Progress') markerColor = '#3498db';
      if (complaint.status === 'Resolved') markerColor = '#27ae60';
      
      const marker = L.circleMarker([complaint.lat, complaint.lng], {
        color: markerColor,
        fillColor: markerColor,
        fillOpacity: 0.7,
        radius: 8
      }).addTo(map);
      
      marker.bindPopup(`
        <div style="min-width: 200px;">
          <h4 style="margin: 0 0 8px 0;">${complaint.title}</h4>
          <p style="margin: 4px 0;"><strong>Category:</strong> ${complaint.category}</p>
          <p style="margin: 4px 0;"><strong>Status:</strong> ${complaint.status}</p>
          <p style="margin: 4px 0;"><strong>Priority:</strong> ${complaint.priority}</p>
          <p style="margin: 8px 0 0 0;">${complaint.description.substring(0, 100)}...</p>
          <button onclick="showIssueDetail('${complaint.id}')" class="btn btn--sm btn--primary" style="margin-top: 8px;">View Details</button>
        </div>
      `);
    }
  });
}

// User Management
function loadUserManagement() {
  const tableHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Reports</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${users.map(user => `
          <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><span class="status status--info">${user.role}</span></td>
            <td>${user.complaints || 0}</td>
            <td>
              <button class="btn btn--sm btn--outline" onclick="editUser('${user.id}')">Edit</button>
              <button class="btn btn--sm btn--outline" onclick="deleteUser('${user.id}')">Delete</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  
  document.getElementById('usersTable').innerHTML = tableHTML;
}

function handleAddUser(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const newUser = {
    id: 'USR_' + Date.now(),
    name: formData.get('name') || e.target.querySelector('input[type="text"]').value,
    email: formData.get('email') || e.target.querySelector('input[type="email"]').value,
    role: formData.get('role') || e.target.querySelector('select').value,
    complaints: 0,
    upvotes: 0
  };
  
  users.push(newUser);
  hideModal('addUserModal');
  loadUserManagement();
  showMessage('User added successfully!', 'success');
  e.target.reset();
}

function deleteUser(userId) {
  if (confirm('Are you sure you want to delete this user?')) {
    const index = users.findIndex(u => u.id === userId);
    if (index > -1) {
      users.splice(index, 1);
      loadUserManagement();
      showMessage('User deleted successfully!', 'success');
    }
  }
}

// Department Management
function loadDepartmentManagement() {
  const departmentsHTML = departments.map(dept => `
    <div class="department-card">
      <h4>${dept.name}</h4>
      <p>${dept.description}</p>
      <div class="department-stats">
        <div>
          <strong>Active Issues:</strong> ${dept.activeComplaints}
        </div>
        <div>
          <strong>Contact:</strong> ${dept.contactEmail}
        </div>
      </div>
    </div>
  `).join('');
  
  document.getElementById('departmentsGrid').innerHTML = departmentsHTML;
}

// Analytics
function loadAnalytics() {
  setTimeout(() => {
    createCharts();
  }, 100);
}

function createCharts() {
  // Category Chart
  const categoryCtx = document.getElementById('categoryChart').getContext('2d');
  new Chart(categoryCtx, {
    type: 'doughnut',
    data: {
      labels: mockData.analytics.topCategories.map(c => c.name),
      datasets: [{
        data: mockData.analytics.topCategories.map(c => c.count),
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
  
  // Trend Chart
  const trendCtx = document.getElementById('trendChart').getContext('2d');
  new Chart(trendCtx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Resolved',
        data: [65, 78, 90, 81, 95, 102],
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        tension: 0.4
      }, {
        label: 'Reported',
        data: [85, 95, 110, 98, 115, 125],
        borderColor: '#FFC185',
        backgroundColor: 'rgba(255, 193, 133, 0.1)',
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
  
  // Status Chart
  const statusCtx = document.getElementById('statusChart').getContext('2d');
  new Chart(statusCtx, {
    type: 'bar',
    data: {
      labels: ['Pending', 'In Progress', 'Resolved'],
      datasets: [{
        data: [mockData.analytics.pendingComplaints, mockData.analytics.inProgressComplaints, mockData.analytics.resolvedComplaints],
        backgroundColor: ['#FFC185', '#B4413C', '#1FB8CD']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
  
  // Department Chart
  const deptCtx = document.getElementById('departmentChart').getContext('2d');
  new Chart(deptCtx, {
    type: 'horizontalBar',
    data: {
      labels: departments.map(d => d.name.replace(' Department', '').replace(' Board', '')),
      datasets: [{
        data: departments.map(d => d.activeComplaints),
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: { beginAtZero: true }
      }
    }
  });
}

// Modal Functions
function showModal(modalId) {
  document.getElementById(modalId).classList.remove('hidden');
}

function hideModal(modalId) {
  document.getElementById(modalId).classList.add('hidden');
}

// Message Functions
function showMessage(text, type = 'success') {
  const messageContainer = document.getElementById('messageContainer');
  const messageId = 'msg_' + Date.now();
  
  const messageHTML = `
    <div id="${messageId}" class="message message--${type}">
      <div class="message-text">${text}</div>
      <button class="message-close" onclick="hideMessage('${messageId}')">&times;</button>
    </div>
  `;
  
  messageContainer.insertAdjacentHTML('afterbegin', messageHTML);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    hideMessage(messageId);
  }, 5000);
}

function hideMessage(messageId) {
  const message = document.getElementById(messageId);
  if (message) {
    message.remove();
  }
}

// Utility Functions
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-IN');
}

function getStatusIcon(status) {
  const icons = {
    'Pending': '⏳',
    'In Progress': '🔄',
    'Resolved': '✅',
    'Closed': '🔒'
  };
  return icons[status] || '📝';
}